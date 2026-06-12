import React, { useState, useEffect, useCallback } from 'react';
import {
  Box, Typography, Button, Paper, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Chip, CircularProgress, Grid,
} from '@mui/material';
import { Refresh, Devices } from '@mui/icons-material';
import { useSnackbar } from 'notistack';
import refurbService from '../../services/refurbService';
import StatusBadge from '../../components/StatusBadge';
import DashboardCard from '../../components/DashboardCard';

const SuperAdminRefurb = () => {
  const { enqueueSnackbar } = useSnackbar();
  const [devices, setDevices] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await refurbService.getDevices({ limit: 20 });
      const data = res.data?.data?.devices || res.data?.data || [];
      setDevices(Array.isArray(data) ? data : []);
    } catch (err) {
      enqueueSnackbar('Failed to load refurbishment data', { variant: 'error' });
    } finally {
      setLoading(false);
    }
  }, [enqueueSnackbar]);

  useEffect(() => { fetchData(); }, [fetchData]);

  const statusCounts = devices.reduce((acc, d) => {
    acc[d.status] = (acc[d.status] || 0) + 1;
    return acc;
  }, {});

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h5">Refurbishment Management</Typography>
        <Button variant="outlined" startIcon={<Refresh />} onClick={() => fetchData()}>Refresh</Button>
      </Box>

      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <DashboardCard title="Total Devices" value={devices.length} icon={<Devices />} color="#10b981" />
        </Grid>
        {Object.entries(statusCounts).map(([status, count]) => (
          <Grid item xs={12} sm={6} md={3} key={status}>
            <DashboardCard title={status.charAt(0).toUpperCase() + status.slice(1)} value={count} icon={<Devices />} />
          </Grid>
        ))}
      </Grid>

      <Paper>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Device Name</TableCell>
                <TableCell>Category</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Condition</TableCell>
                <TableCell>Date</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={5} align="center" sx={{ py: 4 }}><CircularProgress /></TableCell>
                </TableRow>
              ) : devices.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} align="center"><Typography color="text.secondary">No devices found</Typography></TableCell>
                </TableRow>
              ) : devices.map((d) => (
                <TableRow key={d._id || d.id}>
                  <TableCell sx={{ fontWeight: 500 }}>{d.name || d.deviceName || d.model || '-'}</TableCell>
                  <TableCell>{d.category || d.type || '-'}</TableCell>
                  <TableCell><StatusBadge status={d.status} /></TableCell>
                  <TableCell>{d.condition || '-'}</TableCell>
                  <TableCell>{d.createdAt ? new Date(d.createdAt).toLocaleDateString() : '-'}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Box>
  );
};

export default SuperAdminRefurb;
