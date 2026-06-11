import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box, Grid, Typography, Paper, Button, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Skeleton,
} from '@mui/material';
import {
  Payments, CheckCircle, TrendingUp, TrendingDown, AccountBalance,
  Receipt, Description, Add,
} from '@mui/icons-material';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend,
  ResponsiveContainer, PieChart as RechartsPie, Pie, Cell, LineChart, Line,
} from 'recharts';
import { useSnackbar } from 'notistack';
import { useAuth } from '../../context/AuthContext';
import DashboardCard from '../../components/DashboardCard';
import StatusBadge from '../../components/StatusBadge';
import accountsService from '../../services/accountsService';
import { formatCurrency, formatDate } from '../../utils/helpers';

const PIE_COLORS = ['#0d9488', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6', '#10b981'];

const mockMonthlyData = [
  { month: 'Jan', revenue: 45000, expenses: 32000 },
  { month: 'Feb', revenue: 52000, expenses: 28000 },
  { month: 'Mar', revenue: 48000, expenses: 35000 },
  { month: 'Apr', revenue: 61000, expenses: 31000 },
  { month: 'May', revenue: 55000, expenses: 29000 },
  { month: 'Jun', revenue: 58000, expenses: 34000 },
];

const mockRevenueByCustomer = [
  { name: 'EcoTech Solutions', value: 85000 },
  { name: 'GreenCycle Inc', value: 62000 },
  { name: 'ReNew Materials', value: 45000 },
  { name: 'WasteLess Corp', value: 38000 },
  { name: 'Circular Economy Ltd', value: 25000 },
];

const Dashboard = () => {
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [payments, setPayments] = useState([]);
  const [revenueSummary, setRevenueSummary] = useState(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const [paymentsRes, revenueRes] = await Promise.allSettled([
        accountsService.getPayments({ limit: 100 }),
        accountsService.getRevenueSummary(),
      ]);

      const paymentsData = paymentsRes.value?.data?.data?.payments || paymentsRes.value?.data?.payments || paymentsRes.value?.data?.data || [];
      setPayments(Array.isArray(paymentsData) ? paymentsData : []);

      setRevenueSummary(revenueRes.value?.data?.data || revenueRes.value?.data || {});
    } catch {
      enqueueSnackbar('Failed to load dashboard data', { variant: 'error' });
    } finally {
      setLoading(false);
    }
  }, [enqueueSnackbar]);

  useEffect(() => { fetchData(); }, [fetchData]);

  const stats = useMemo(() => {
    const p = payments;
    const pending = p.filter((pm) => pm.status === 'pending' || pm.approvalStatus === 'pending').length;
    const approved = p.filter((pm) => pm.status === 'approved' || pm.approvalStatus === 'approved').length;
    const totalRev = revenueSummary?.totalRevenue ?? p.reduce((s, pm) => s + (pm.netAmount || pm.net_amount || 0), 0);
    const totalExp = revenueSummary?.totalExpenses ?? p.reduce((s, pm) => s + (pm.processingCost || pm.processing_cost || 0), 0);
    const netProfit = totalRev - totalExp;
    return { pending, approved, totalRev, totalExp, netProfit };
  }, [payments, revenueSummary]);

  const monthlyData = useMemo(() => {
    const raw = revenueSummary?.monthlyData || revenueSummary?.monthly || [];
    return raw.length > 0 ? raw : mockMonthlyData;
  }, [revenueSummary]);

  const revenueByCustomer = useMemo(() => {
    const raw = revenueSummary?.revenueByCustomer || revenueSummary?.byCustomer || [];
    return raw.length > 0 ? raw : mockRevenueByCustomer;
  }, [revenueSummary]);

  const recentPayments = useMemo(() => {
    return payments.slice(-5).reverse();
  }, [payments]);

  if (loading) {
    return (
      <Grid container spacing={3}>
        {[1, 2, 3, 4, 5].map((i) => (
          <Grid item xs={12} sm={6} md={4} key={i}>
            <Paper sx={{ p: 3 }}><Skeleton variant="text" width="60%" /><Skeleton variant="text" width="40%" height={40} /></Paper>
          </Grid>
        ))}
      </Grid>
    );
  }

  return (
    <Box>
      <Typography variant="h5" sx={{ mb: 3 }}>Accounts Dashboard</Typography>

      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <DashboardCard title="Pending Payments" value={stats.pending} icon={<Payments />} color="#f59e0b" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <DashboardCard title="Approved Payments" value={stats.approved} icon={<CheckCircle />} color="#10b981" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <DashboardCard title="Total Revenue" value={formatCurrency(stats.totalRev)} icon={<TrendingUp />} color="#0d9488" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <DashboardCard title="Total Expenses" value={formatCurrency(stats.totalExp)} icon={<TrendingDown />} color="#ef4444" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <DashboardCard
            title="Net Profit"
            value={formatCurrency(stats.netProfit)}
            icon={<AccountBalance />}
            color={stats.netProfit >= 0 ? '#10b981' : '#ef4444'}
            trend={stats.netProfit >= 0 ? 'up' : 'down'}
          />
        </Grid>
      </Grid>

      <Box sx={{ mb: 3, display: 'flex', gap: 2, flexWrap: 'wrap' }}>
        <Button variant="contained" startIcon={<Add />} onClick={() => navigate('/accounts/payments?action=new')}>
          New Payment
        </Button>
        <Button variant="outlined" startIcon={<Receipt />} onClick={() => navigate('/accounts/invoices?tab=0')}>
          Generate Invoice
        </Button>
        <Button variant="outlined" startIcon={<Description />} onClick={() => navigate('/accounts/reports')}>
          View Reports
        </Button>
      </Box>

      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>Monthly Revenue vs Expenses</Typography>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <RechartsTooltip formatter={(v) => formatCurrency(v)} />
                <Legend />
                <Bar dataKey="revenue" name="Revenue" fill="#0d9488" radius={[4, 4, 0, 0]} />
                <Bar dataKey="expenses" name="Expenses" fill="#ef4444" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>Revenue by Customer</Typography>
            <ResponsiveContainer width="100%" height={300}>
              <RechartsPie>
                <Pie
                  data={revenueByCustomer}
                  cx="50%" cy="50%" outerRadius={90}
                  dataKey="value" label={({ name, percent }) => `${(percent * 100).toFixed(0)}%`}
                >
                  {revenueByCustomer.map((entry, i) => (
                    <Cell key={entry.name} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <RechartsTooltip formatter={(v) => formatCurrency(v)} />
              </RechartsPie>
            </ResponsiveContainer>
          </Paper>
        </Grid>
      </Grid>

      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" sx={{ mb: 2 }}>Recent Transactions</Typography>
        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>Payment ID</TableCell>
                <TableCell>Contract</TableCell>
                <TableCell align="right">Net Amount</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Date</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {recentPayments.length === 0 ? (
                <TableRow><TableCell colSpan={5} align="center">No recent transactions</TableCell></TableRow>
              ) : recentPayments.map((pm) => (
                <TableRow key={pm._id || pm.id}>
                  <TableCell sx={{ fontFamily: 'monospace', fontSize: '0.8125rem' }}>
                    {(pm._id || pm.id || '').slice(-8).toUpperCase()}
                  </TableCell>
                  <TableCell>{pm.contract || pm.contractId || '-'}</TableCell>
                  <TableCell align="right" sx={{ fontWeight: 500 }}>
                    {formatCurrency(pm.netAmount || pm.net_amount || 0)}
                  </TableCell>
                  <TableCell><StatusBadge status={pm.status || pm.approvalStatus} /></TableCell>
                  <TableCell>{formatDate(pm.createdAt || pm.date)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Box>
  );
};

export default Dashboard;
