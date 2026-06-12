import React, { useState, useEffect, useCallback } from 'react';
import {
  Box, Typography, Button, Paper, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Chip, CircularProgress, Grid,
} from '@mui/material';
import { Refresh, AttachMoney } from '@mui/icons-material';
import { useSnackbar } from 'notistack';
import accountsService from '../../services/accountsService';
import StatusBadge from '../../components/StatusBadge';
import DashboardCard from '../../components/DashboardCard';

const SuperAdminAccounts = () => {
  const { enqueueSnackbar } = useSnackbar();
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [summary, setSummary] = useState(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const [paymentsRes, summaryRes] = await Promise.allSettled([
        accountsService.getPayments({ limit: 20 }),
        accountsService.getRevenueSummary(),
      ]);
      const paymentsData = paymentsRes.value?.data?.data?.payments || paymentsRes.value?.data?.data || [];
      setPayments(Array.isArray(paymentsData) ? paymentsData : []);
      setSummary(summaryRes.value?.data?.data || summaryRes.value?.data || null);
    } catch (err) {
      enqueueSnackbar('Failed to load accounts data', { variant: 'error' });
    } finally {
      setLoading(false);
    }
  }, [enqueueSnackbar]);

  useEffect(() => { fetchData(); }, [fetchData]);

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h5">Accounts Management</Typography>
        <Button variant="outlined" startIcon={<Refresh />} onClick={() => fetchData()}>Refresh</Button>
      </Box>

      {summary && (
        <Grid container spacing={3} sx={{ mb: 3 }}>
          <Grid item xs={12} sm={6} md={3}>
            <DashboardCard title="Total Revenue" value={`$${(summary.totalRevenue || 0).toLocaleString()}`} icon={<AttachMoney />} color="#10b981" />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <DashboardCard title="Pending Payments" value={summary.pendingCount || 0} icon={<AttachMoney />} color="#f59e0b" />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <DashboardCard title="Approved Payments" value={summary.approvedCount || 0} icon={<AttachMoney />} color="#3b82f6" />
          </Grid>
        </Grid>
      )}

      <Paper>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Description</TableCell>
                <TableCell>Amount</TableCell>
                <TableCell>Method</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Date</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={5} align="center" sx={{ py: 4 }}><CircularProgress /></TableCell>
                </TableRow>
              ) : payments.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} align="center"><Typography color="text.secondary">No payments found</Typography></TableCell>
                </TableRow>
              ) : payments.map((p) => (
                <TableRow key={p._id || p.id}>
                  <TableCell>{p.description || p.invoiceNo || '-'}</TableCell>
                  <TableCell>${(p.amount || 0).toLocaleString()}</TableCell>
                  <TableCell>{p.method || p.paymentMethod || '-'}</TableCell>
                  <TableCell><StatusBadge status={p.status} /></TableCell>
                  <TableCell>{p.createdAt ? new Date(p.createdAt).toLocaleDateString() : '-'}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Box>
  );
};

export default SuperAdminAccounts;
