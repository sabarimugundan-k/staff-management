import React, { useState, useEffect, useCallback } from 'react';
import {
  Box, Grid, Typography, Paper, Button, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Skeleton,
} from '@mui/material';
import { MoveToInbox, FactCheck } from '@mui/icons-material';
import { useSnackbar } from 'notistack';
import { useAuth } from '../../context/AuthContext';
import StatusBadge from '../../components/StatusBadge';
import oscmService from '../../services/oscmService';
import { formatDate } from '../../utils/helpers';

const Receiving = () => {
  const { enqueueSnackbar } = useSnackbar();
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [batches, setBatches] = useState([]);

  const fetchBatches = useCallback(async () => {
    setLoading(true);
    try {
      const res = await oscmService.getBatches({
        status: 'In Transit,Ready to Receive,Material Received',
        limit: 100,
      });
      const data = res.data?.data?.batches || res.data?.batches || res.data?.data || [];
      setBatches(Array.isArray(data) ? data : []);
    } catch {
      enqueueSnackbar('Failed to load incoming materials', { variant: 'error' });
    } finally {
      setLoading(false);
    }
  }, [enqueueSnackbar]);

  useEffect(() => { fetchBatches(); }, [fetchBatches]);

  const handleReceive = async (batch) => {
    try {
      await oscmService.updateBatchStatus(batch._id || batch.id, 'Material Received');
      enqueueSnackbar('Material received successfully', { variant: 'success' });
      fetchBatches();
    } catch {
      enqueueSnackbar('Failed to receive material', { variant: 'error' });
    }
  };

  const handleInspect = async (batch) => {
    try {
      await oscmService.updateBatchStatus(batch._id || batch.id, 'Inspecting');
      enqueueSnackbar('Batch moved to inspection', { variant: 'success' });
      fetchBatches();
    } catch {
      enqueueSnackbar('Failed to move to inspection', { variant: 'error' });
    }
  };

  if (loading) {
    return (
      <Grid container spacing={3}>
        {[1, 2].map((i) => (
          <Grid item xs={12} key={i}>
            <Paper sx={{ p: 3 }}><Skeleton variant="text" /><Skeleton variant="text" width="80%" /></Paper>
          </Grid>
        ))}
      </Grid>
    );
  }

  return (
    <Box>
      <Typography variant="h5" sx={{ mb: 3 }}>Material Receiving</Typography>
      <Paper sx={{ p: 3 }}>
        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>Batch ID</TableCell>
                <TableCell>Customer</TableCell>
                <TableCell align="right">Weight (kg)</TableCell>
                <TableCell>Collection Date</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="center">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {batches.length === 0 ? (
                <TableRow><TableCell colSpan={6} align="center">No materials pending receipt</TableCell></TableRow>
              ) : batches.map((batch) => (
                <TableRow key={batch._id || batch.id} hover>
                  <TableCell sx={{ fontFamily: 'monospace', fontSize: '0.8125rem' }}>
                    {(batch._id || batch.id || '').slice(-8).toUpperCase()}
                  </TableCell>
                  <TableCell>{batch.customerName || batch.customer?.name || batch.customer || '-'}</TableCell>
                  <TableCell align="right">{batch.weight || batch.totalWeight || 0}</TableCell>
                  <TableCell>{formatDate(batch.collectionDate)}</TableCell>
                  <TableCell><StatusBadge status={batch.status} /></TableCell>
                  <TableCell align="center">
                    <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center' }}>
                      {(batch.status === 'In Transit' || batch.status === 'Ready to Receive') && (
                        <Button size="small" variant="contained" startIcon={<MoveToInbox />} onClick={() => handleReceive(batch)}>
                          Receive
                        </Button>
                      )}
                      {batch.status === 'Material Received' && (
                        <Button size="small" variant="outlined" startIcon={<FactCheck />} onClick={() => handleInspect(batch)}>
                          Inspect
                        </Button>
                      )}
                    </Box>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Box>
  );
};

export default Receiving;
