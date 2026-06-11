import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  Box, Grid, Typography, Paper, Button, TextField, MenuItem, Dialog, DialogTitle,
  DialogContent, DialogActions, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Skeleton, IconButton, Tooltip,
} from '@mui/material';
import { Visibility, ArrowForward, FilterList } from '@mui/icons-material';
import { useSnackbar } from 'notistack';
import { useAuth } from '../../context/AuthContext';
import StatusBadge from '../../components/StatusBadge';
import oscmService from '../../services/oscmService';
import { formatDate } from '../../utils/helpers';

const STATUS_FLOW = ['Contract Closed', 'Collection Scheduled', 'In Transit', 'Material Received'];

const CollectionTracking = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { enqueueSnackbar } = useSnackbar();
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [batches, setBatches] = useState([]);
  const [filterStatus, setFilterStatus] = useState(searchParams.get('status') || '');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [detailOpen, setDetailOpen] = useState(false);
  const [selectedBatch, setSelectedBatch] = useState(null);

  const fetchBatches = useCallback(async () => {
    setLoading(true);
    try {
      const params = { limit: 100 };
      if (filterStatus) params.status = filterStatus;
      const res = await oscmService.getBatches(params);
      const data = res.data?.data?.batches || res.data?.batches || res.data?.data || [];
      setBatches(Array.isArray(data) ? data : []);
    } catch {
      enqueueSnackbar('Failed to load batches', { variant: 'error' });
    } finally {
      setLoading(false);
    }
  }, [enqueueSnackbar, filterStatus]);

  useEffect(() => { fetchBatches(); }, [fetchBatches]);

  const filteredBatches = useMemo(() => {
    let list = batches;
    if (dateFrom) {
      const from = new Date(dateFrom);
      list = list.filter((b) => new Date(b.collectionDate || b.createdAt) >= from);
    }
    if (dateTo) {
      const to = new Date(dateTo);
      to.setHours(23, 59, 59, 999);
      list = list.filter((b) => new Date(b.collectionDate || b.createdAt) <= to);
    }
    return list;
  }, [batches, dateFrom, dateTo]);

  const canAdvance = (status) => {
    const idx = STATUS_FLOW.indexOf(status);
    return idx >= 0 && idx < STATUS_FLOW.length - 1;
  };

  const handleAdvance = async (batch) => {
    const currentIdx = STATUS_FLOW.indexOf(batch.status);
    const nextStatus = STATUS_FLOW[currentIdx + 1];
    try {
      await oscmService.updateBatchStatus(batch._id || batch.id, nextStatus);
      enqueueSnackbar(`Batch advanced to ${nextStatus}`, { variant: 'success' });
      fetchBatches();
    } catch {
      enqueueSnackbar('Failed to advance batch status', { variant: 'error' });
    }
  };

  const handleViewDetail = (batch) => {
    setSelectedBatch(batch);
    setDetailOpen(true);
  };

  if (loading) {
    return (
      <Grid container spacing={3}>
        {[1, 2, 3].map((i) => (
          <Grid item xs={12} key={i}>
            <Paper sx={{ p: 3 }}><Skeleton variant="text" /><Skeleton variant="text" width="80%" /></Paper>
          </Grid>
        ))}
      </Grid>
    );
  }

  return (
    <Box>
      <Typography variant="h5" sx={{ mb: 3 }}>Collection Tracking</Typography>

      <Paper sx={{ p: 2, mb: 3 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} sm={3}>
            <TextField select label="Status" value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} fullWidth size="small">
              <MenuItem value="">All Statuses</MenuItem>
              {STATUS_FLOW.map((s) => (
                <MenuItem key={s} value={s}>{s}</MenuItem>
              ))}
              <MenuItem value="Material Received">Material Received</MenuItem>
            </TextField>
          </Grid>
          <Grid item xs={12} sm={3}>
            <TextField label="Date From" type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} fullWidth size="small" InputLabelProps={{ shrink: true }} />
          </Grid>
          <Grid item xs={12} sm={3}>
            <TextField label="Date To" type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} fullWidth size="small" InputLabelProps={{ shrink: true }} />
          </Grid>
          <Grid item xs={12} sm={3}>
            <Button variant="outlined" startIcon={<FilterList />} onClick={fetchBatches} fullWidth>Refresh</Button>
          </Grid>
        </Grid>
      </Paper>

      <Paper sx={{ p: 3 }}>
        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>Batch ID</TableCell>
                <TableCell>Contract</TableCell>
                <TableCell>Customer</TableCell>
                <TableCell align="right">Weight (kg)</TableCell>
                <TableCell>Collection Date</TableCell>
                <TableCell>Received Date</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="center">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredBatches.length === 0 ? (
                <TableRow><TableCell colSpan={8} align="center">No batches found</TableCell></TableRow>
              ) : filteredBatches.map((batch) => (
                <TableRow key={batch._id || batch.id} hover>
                  <TableCell sx={{ fontFamily: 'monospace', fontSize: '0.8125rem' }}>
                    {(batch._id || batch.id || '').slice(-8).toUpperCase()}
                  </TableCell>
                  <TableCell>{batch.contractId || batch.contract || '-'}</TableCell>
                  <TableCell>{batch.customerName || batch.customer?.name || batch.customer || '-'}</TableCell>
                  <TableCell align="right">{batch.weight || batch.totalWeight || 0}</TableCell>
                  <TableCell>{formatDate(batch.collectionDate)}</TableCell>
                  <TableCell>{formatDate(batch.receivedDate)}</TableCell>
                  <TableCell><StatusBadge status={batch.status} /></TableCell>
                  <TableCell align="center">
                    <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center' }}>
                      <Tooltip title="View Details">
                        <IconButton size="small" onClick={() => handleViewDetail(batch)}><Visibility fontSize="small" /></IconButton>
                      </Tooltip>
                      {canAdvance(batch.status) && (
                        <Tooltip title={`Advance to ${STATUS_FLOW[STATUS_FLOW.indexOf(batch.status) + 1]}`}>
                          <IconButton size="small" color="primary" onClick={() => handleAdvance(batch)}><ArrowForward fontSize="small" /></IconButton>
                        </Tooltip>
                      )}
                    </Box>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      <Dialog open={detailOpen} onClose={() => setDetailOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Batch Detail</DialogTitle>
        <DialogContent dividers>
          {selectedBatch && (
            <Grid container spacing={2}>
              <Grid item xs={6}><Typography variant="caption" color="text.secondary">Batch ID</Typography><Typography variant="body2">{(selectedBatch._id || selectedBatch.id || '').slice(-8).toUpperCase()}</Typography></Grid>
              <Grid item xs={6}><Typography variant="caption" color="text.secondary">Status</Typography><Box sx={{ mt: 0.5 }}><StatusBadge status={selectedBatch.status} /></Box></Grid>
              <Grid item xs={6}><Typography variant="caption" color="text.secondary">Customer</Typography><Typography variant="body2">{selectedBatch.customerName || selectedBatch.customer?.name || selectedBatch.customer || '-'}</Typography></Grid>
              <Grid item xs={6}><Typography variant="caption" color="text.secondary">Contract</Typography><Typography variant="body2">{selectedBatch.contractId || selectedBatch.contract || '-'}</Typography></Grid>
              <Grid item xs={6}><Typography variant="caption" color="text.secondary">Weight (kg)</Typography><Typography variant="body2">{selectedBatch.weight || selectedBatch.totalWeight || 0}</Typography></Grid>
              <Grid item xs={6}><Typography variant="caption" color="text.secondary">Collection Date</Typography><Typography variant="body2">{formatDate(selectedBatch.collectionDate)}</Typography></Grid>
              <Grid item xs={6}><Typography variant="caption" color="text.secondary">Received Date</Typography><Typography variant="body2">{formatDate(selectedBatch.receivedDate)}</Typography></Grid>
              <Grid item xs={6}><Typography variant="caption" color="text.secondary">Source</Typography><Typography variant="body2">{selectedBatch.source || '-'}</Typography></Grid>
            </Grid>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDetailOpen(false)}>Close</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default CollectionTracking;
