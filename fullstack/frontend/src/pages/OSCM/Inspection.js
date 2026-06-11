import React, { useState, useEffect, useCallback } from 'react';
import {
  Box, Grid, Typography, Paper, Button, TextField, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Accordion, AccordionSummary, AccordionDetails,
  Skeleton, Dialog, DialogTitle, DialogContent, DialogActions, MenuItem,
} from '@mui/material';
import { ExpandMore, FactCheck, Science } from '@mui/icons-material';
import { useSnackbar } from 'notistack';
import { useAuth } from '../../context/AuthContext';
import StatusBadge from '../../components/StatusBadge';
import oscmService from '../../services/oscmService';
import { formatDate } from '../../utils/helpers';

const SEGREGATION_MATERIALS = ['Copper', 'Aluminium', 'Plastic', 'Wires', 'PCB Boards', 'Steel', 'Other'];

const Inspection = () => {
  const { enqueueSnackbar } = useSnackbar();
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [batches, setBatches] = useState([]);
  const [inspectionOpen, setInspectionOpen] = useState(false);
  const [classifyOpen, setClassifyOpen] = useState(false);
  const [selectedBatch, setSelectedBatch] = useState(null);
  const [inspectionNotes, setInspectionNotes] = useState('');
  const [inspectorName, setInspectorName] = useState(user?.name || '');
  const [refurbishablePct, setRefurbishablePct] = useState(0);
  const [reusablePct, setReusablePct] = useState(0);
  const [scrapPct, setScrapPct] = useState(0);
  const [segregation, setSegregation] = useState(
    SEGREGATION_MATERIALS.reduce((acc, m) => ({ ...acc, [m]: '' }), {})
  );

  const fetchBatches = useCallback(async () => {
    setLoading(true);
    try {
      const res = await oscmService.getBatches({
        status: 'Material Received,Inspecting,Inspected,Segregated',
        limit: 100,
      });
      const data = res.data?.data?.batches || res.data?.batches || res.data?.data || [];
      setBatches(Array.isArray(data) ? data : []);
    } catch {
      enqueueSnackbar('Failed to load batches', { variant: 'error' });
    } finally {
      setLoading(false);
    }
  }, [enqueueSnackbar]);

  useEffect(() => { fetchBatches(); }, [fetchBatches]);

  const openInspection = (batch) => {
    setSelectedBatch(batch);
    setInspectionNotes('');
    setInspectorName(user?.name || '');
    setInspectionOpen(true);
  };

  const openClassification = (batch) => {
    setSelectedBatch(batch);
    setRefurbishablePct(0);
    setReusablePct(0);
    setScrapPct(0);
    setSegregation(SEGREGATION_MATERIALS.reduce((acc, m) => ({ ...acc, [m]: '' }), {}));
    setClassifyOpen(true);
  };

  const handleSaveInspection = async () => {
    if (!inspectionNotes.trim()) {
      enqueueSnackbar('Please enter inspection notes', { variant: 'warning' });
      return;
    }
    try {
      await oscmService.updateBatchStatus(selectedBatch._id || selectedBatch.id, 'Inspected');
      enqueueSnackbar('Inspection recorded successfully', { variant: 'success' });
      setInspectionOpen(false);
      fetchBatches();
    } catch {
      enqueueSnackbar('Failed to save inspection', { variant: 'error' });
    }
  };

  const handleSaveClassification = async () => {
    const total = Number(refurbishablePct) + Number(reusablePct) + Number(scrapPct);
    if (total !== 100) {
      enqueueSnackbar('Classification percentages must total 100%', { variant: 'warning' });
      return;
    }
    const weights = {};
    let hasWeight = false;
    SEGREGATION_MATERIALS.forEach((m) => {
      if (segregation[m]) {
        weights[m.toLowerCase().replace(/\s+/g, '_')] = Number(segregation[m]);
        hasWeight = true;
      }
    });
    if (!hasWeight) {
      enqueueSnackbar('Enter at least one segregation weight', { variant: 'warning' });
      return;
    }
    try {
      await oscmService.segregateBatch(selectedBatch._id || selectedBatch.id, {
        classification: {
          refurbishable: Number(refurbishablePct),
          reusableParts: Number(reusablePct),
          scrap: Number(scrapPct),
        },
        segregation: weights,
      });
      enqueueSnackbar('Batch classified successfully', { variant: 'success' });
      setClassifyOpen(false);
      fetchBatches();
    } catch {
      enqueueSnackbar('Failed to classify batch', { variant: 'error' });
    }
  };

  if (loading) {
    return (
      <Grid container spacing={3}>
        {[1, 2].map((i) => (
          <Grid item xs={12} key={i}><Paper sx={{ p: 3 }}><Skeleton variant="text" /><Skeleton variant="text" width="80%" /></Paper></Grid>
        ))}
      </Grid>
    );
  }

  return (
    <Box>
      <Typography variant="h5" sx={{ mb: 3 }}>Inspection & Classification</Typography>

      <Accordion defaultExpanded sx={{ mb: 2 }}>
        <AccordionSummary expandIcon={<ExpandMore />}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <FactCheck color="primary" />
            <Typography variant="h6">Inspection</Typography>
          </Box>
        </AccordionSummary>
        <AccordionDetails>
          <Paper sx={{ p: 0 }} variant="outlined">
            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>Batch ID</TableCell>
                    <TableCell>Customer</TableCell>
                    <TableCell align="right">Weight (kg)</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell>Received</TableCell>
                    <TableCell align="center">Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {batches.filter((b) => b.status === 'Material Received' || b.status === 'Inspecting').length === 0 ? (
                    <TableRow><TableCell colSpan={6} align="center">No batches awaiting inspection</TableCell></TableRow>
                  ) : batches.filter((b) => b.status === 'Material Received' || b.status === 'Inspecting').map((batch) => (
                    <TableRow key={batch._id || batch.id} hover>
                      <TableCell sx={{ fontFamily: 'monospace', fontSize: '0.8125rem' }}>
                        {(batch._id || batch.id || '').slice(-8).toUpperCase()}
                      </TableCell>
                      <TableCell>{batch.customerName || batch.customer?.name || batch.customer || '-'}</TableCell>
                      <TableCell align="right">{batch.weight || batch.totalWeight || 0}</TableCell>
                      <TableCell><StatusBadge status={batch.status} /></TableCell>
                      <TableCell>{formatDate(batch.receivedDate)}</TableCell>
                      <TableCell align="center">
                        <Button size="small" variant="contained" onClick={() => openInspection(batch)}>
                          Record Inspection
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        </AccordionDetails>
      </Accordion>

      <Accordion defaultExpanded>
        <AccordionSummary expandIcon={<ExpandMore />}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Science color="secondary" />
            <Typography variant="h6">Classification</Typography>
          </Box>
        </AccordionSummary>
        <AccordionDetails>
          <Paper sx={{ p: 0 }} variant="outlined">
            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>Batch ID</TableCell>
                    <TableCell>Customer</TableCell>
                    <TableCell align="right">Weight (kg)</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell align="center">Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {batches.filter((b) => b.status === 'Inspected' || b.status === 'Segregated').length === 0 ? (
                    <TableRow><TableCell colSpan={5} align="center">No batches awaiting classification</TableCell></TableRow>
                  ) : batches.filter((b) => b.status === 'Inspected' || b.status === 'Segregated').map((batch) => (
                    <TableRow key={batch._id || batch.id} hover>
                      <TableCell sx={{ fontFamily: 'monospace', fontSize: '0.8125rem' }}>
                        {(batch._id || batch.id || '').slice(-8).toUpperCase()}
                      </TableCell>
                      <TableCell>{batch.customerName || batch.customer?.name || batch.customer || '-'}</TableCell>
                      <TableCell align="right">{batch.weight || batch.totalWeight || 0}</TableCell>
                      <TableCell><StatusBadge status={batch.status} /></TableCell>
                      <TableCell align="center">
                        <Button size="small" variant="contained" onClick={() => openClassification(batch)}>
                          Classify
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        </AccordionDetails>
      </Accordion>

      <Dialog open={inspectionOpen} onClose={() => setInspectionOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Record Inspection</DialogTitle>
        <DialogContent dividers>
          {selectedBatch && (
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <Typography variant="caption" color="text.secondary">Batch</Typography>
                <Typography variant="body2">{(selectedBatch._id || selectedBatch.id || '').slice(-8).toUpperCase()}</Typography>
              </Grid>
              <Grid item xs={12}>
                <TextField label="Inspector Name" value={inspectorName} onChange={(e) => setInspectorName(e.target.value)} fullWidth size="small" />
              </Grid>
              <Grid item xs={12}>
                <TextField label="Inspection Notes" value={inspectionNotes} onChange={(e) => setInspectionNotes(e.target.value)} multiline rows={4} fullWidth size="small" placeholder="Describe inspection results, observations..." />
              </Grid>
            </Grid>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setInspectionOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleSaveInspection}>Save Inspection</Button>
        </DialogActions>
      </Dialog>

      <Dialog open={classifyOpen} onClose={() => setClassifyOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>Classify Batch</DialogTitle>
        <DialogContent dividers>
          {selectedBatch && (
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <Typography variant="caption" color="text.secondary">Batch</Typography>
                <Typography variant="body2">{(selectedBatch._id || selectedBatch.id || '').slice(-8).toUpperCase()}</Typography>
              </Grid>
              <Grid item xs={12}>
                <Typography variant="subtitle2" sx={{ mb: 1 }}>Classification Percentages</Typography>
                <Grid container spacing={2}>
                  <Grid item xs={4}>
                    <TextField label="Refurbishable %" type="number" value={refurbishablePct} onChange={(e) => setRefurbishablePct(e.target.value)} fullWidth size="small" inputProps={{ min: 0, max: 100 }} />
                  </Grid>
                  <Grid item xs={4}>
                    <TextField label="Reusable Parts %" type="number" value={reusablePct} onChange={(e) => setReusablePct(e.target.value)} fullWidth size="small" inputProps={{ min: 0, max: 100 }} />
                  </Grid>
                  <Grid item xs={4}>
                    <TextField label="Scrap %" type="number" value={scrapPct} onChange={(e) => setScrapPct(e.target.value)} fullWidth size="small" inputProps={{ min: 0, max: 100 }} />
                  </Grid>
                </Grid>
              </Grid>
              <Grid item xs={12}>
                <Typography variant="subtitle2" sx={{ mb: 1 }}>Segregation Weights (kg)</Typography>
                <Grid container spacing={2}>
                  {SEGREGATION_MATERIALS.map((mat) => (
                    <Grid item xs={6} sm={3} key={mat}>
                      <TextField label={mat} type="number" value={segregation[mat]} onChange={(e) => setSegregation({ ...segregation, [mat]: e.target.value })} fullWidth size="small" inputProps={{ min: 0 }} />
                    </Grid>
                  ))}
                </Grid>
              </Grid>
            </Grid>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setClassifyOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleSaveClassification}>Save Classification</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Inspection;
