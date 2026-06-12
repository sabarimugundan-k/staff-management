import React, { useState, useEffect, useCallback } from 'react';
import {
  Box, Typography, Button, Paper, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Chip, CircularProgress, Grid,
} from '@mui/material';
import { Refresh, Inventory } from '@mui/icons-material';
import { useSnackbar } from 'notistack';
import oscmService from '../../services/oscmService';
import StatusBadge from '../../components/StatusBadge';
import DashboardCard from '../../components/DashboardCard';

const SuperAdminOscm = () => {
  const { enqueueSnackbar } = useSnackbar();
  const [batches, setBatches] = useState([]);
  const [inventory, setInventory] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const [batchesRes, invRes] = await Promise.allSettled([
        oscmService.getBatches({ limit: 20 }),
        oscmService.getInventory(),
      ]);
      const batchesData = batchesRes.value?.data?.data?.batches || batchesRes.value?.data?.data || [];
      setBatches(Array.isArray(batchesData) ? batchesData : []);
      const invData = invRes.value?.data?.data?.inventory || invRes.value?.data?.data || [];
      setInventory(Array.isArray(invData) ? invData : []);
    } catch (err) {
      enqueueSnackbar('Failed to load OSCM data', { variant: 'error' });
    } finally {
      setLoading(false);
    }
  }, [enqueueSnackbar]);

  useEffect(() => { fetchData(); }, [fetchData]);

  const totalInventory = inventory.reduce((sum, item) => sum + (item.quantity || 0), 0);

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h5">OSCM Management</Typography>
        <Button variant="outlined" startIcon={<Refresh />} onClick={() => fetchData()}>Refresh</Button>
      </Box>

      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <DashboardCard title="Total Batches" value={batches.length} icon={<Inventory />} color="#0d9488" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <DashboardCard title="Inventory Items" value={inventory.length} icon={<Inventory />} color="#3b82f6" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <DashboardCard title="Total Quantity" value={totalInventory.toLocaleString()} icon={<Inventory />} color="#8b5cf6" />
        </Grid>
      </Grid>

      <Paper sx={{ mb: 3, p: 2 }}>
        <Typography variant="h6" sx={{ mb: 2 }}>Recent Batches</Typography>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Batch ID</TableCell>
                <TableCell>Type</TableCell>
                <TableCell>Weight</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Date</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={5} align="center" sx={{ py: 4 }}><CircularProgress /></TableCell>
                </TableRow>
              ) : batches.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} align="center"><Typography color="text.secondary">No batches found</Typography></TableCell>
                </TableRow>
              ) : batches.map((b) => (
                <TableRow key={b._id || b.id}>
                  <TableCell sx={{ fontWeight: 500 }}>{b.batchId || b.batchNo || b._id?.slice(-6) || '-'}</TableCell>
                  <TableCell>{b.type || b.wasteType || '-'}</TableCell>
                  <TableCell>{b.weight ? `${b.weight} kg` : '-'}</TableCell>
                  <TableCell><StatusBadge status={b.status} /></TableCell>
                  <TableCell>{b.createdAt ? new Date(b.createdAt).toLocaleDateString() : '-'}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Box>
  );
};

export default SuperAdminOscm;
