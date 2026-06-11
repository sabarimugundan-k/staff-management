import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  Box, Typography, Grid, Paper, Tabs, Tab, Button, Table, TableBody,
  TableCell, TableContainer, TableHead, TableRow, Skeleton,
} from '@mui/material';
import {
  TrendingUp, TrendingDown, AccountBalance, Download, Description,
  Assessment,
} from '@mui/icons-material';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend,
  ResponsiveContainer, PieChart as RechartsPie, Pie, Cell, LineChart, Line,
  ComposedChart,
} from 'recharts';
import { useSnackbar } from 'notistack';
import DashboardCard from '../../components/DashboardCard';
import accountsService from '../../services/accountsService';
import { formatCurrency, exportToPdf, exportToExcel } from '../../utils/helpers';

const PIE_COLORS = ['#0d9488', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6', '#10b981'];

const mockRevenueData = [
  { month: 'Jan', revenue: 45000 },
  { month: 'Feb', revenue: 52000 },
  { month: 'Mar', revenue: 48000 },
  { month: 'Apr', revenue: 61000 },
  { month: 'May', revenue: 55000 },
  { month: 'Jun', revenue: 58000 },
];

const mockRevenueByCustomer = [
  { name: 'EcoTech Solutions', value: 85000 },
  { name: 'GreenCycle Inc', value: 62000 },
  { name: 'ReNew Materials', value: 45000 },
  { name: 'WasteLess Corp', value: 38000 },
  { name: 'Circular Economy Ltd', value: 25000 },
];

const mockExpenseData = [
  { month: 'Jan', expenses: 32000 },
  { month: 'Feb', expenses: 28000 },
  { month: 'Mar', expenses: 35000 },
  { month: 'Apr', expenses: 31000 },
  { month: 'May', expenses: 29000 },
  { month: 'Jun', expenses: 34000 },
];

const mockExpenseBreakdown = [
  { name: 'Processing', value: 45 },
  { name: 'Transport', value: 20 },
  { name: 'Labor', value: 18 },
  { name: 'Utilities', value: 10 },
  { name: 'Other', value: 7 },
];

const mockPnLData = [
  { month: 'Jan', revenue: 45000, expenses: 32000, grossProfit: 13000, netProfit: 11000 },
  { month: 'Feb', revenue: 52000, expenses: 28000, grossProfit: 24000, netProfit: 21000 },
  { month: 'Mar', revenue: 48000, expenses: 35000, grossProfit: 13000, netProfit: 10000 },
  { month: 'Apr', revenue: 61000, expenses: 31000, grossProfit: 30000, netProfit: 27000 },
  { month: 'May', revenue: 55000, expenses: 29000, grossProfit: 26000, netProfit: 23000 },
  { month: 'Jun', revenue: 58000, expenses: 34000, grossProfit: 24000, netProfit: 21000 },
];

const Reports = () => {
  const { enqueueSnackbar } = useSnackbar();
  const [tab, setTab] = useState(0);
  const [loading, setLoading] = useState(true);
  const [revenueSummary, setRevenueSummary] = useState(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await accountsService.getRevenueSummary();
      setRevenueSummary(res.data?.data || res.data || {});
    } catch {
      enqueueSnackbar('Failed to load report data', { variant: 'error' });
      setRevenueSummary({});
    } finally {
      setLoading(false);
    }
  }, [enqueueSnackbar]);

  useEffect(() => { fetchData(); }, [fetchData]);

  const handleTabChange = (e, v) => setTab(v);

  const monthlyRevenue = useMemo(() => {
    const raw = revenueSummary?.monthlyData || revenueSummary?.monthly || revenueSummary?.revenueMonthly || [];
    if (raw.length > 0 && raw[0].revenue !== undefined) return raw;
    if (raw.length > 0 && raw[0].amount !== undefined) return raw.map((r) => ({ month: r.month, revenue: r.amount }));
    return mockRevenueData;
  }, [revenueSummary]);

  const monthlyExpenses = useMemo(() => {
    const raw = revenueSummary?.expenseMonthly || revenueSummary?.monthlyExpenses || [];
    if (raw.length > 0) return raw;
    return mockExpenseData;
  }, [revenueSummary]);

  const revenueByCustomer = useMemo(() => {
    const raw = revenueSummary?.revenueByCustomer || revenueSummary?.byCustomer || [];
    return raw.length > 0 ? raw : mockRevenueByCustomer;
  }, [revenueSummary]);

  const pnlData = useMemo(() => {
    const raw = revenueSummary?.pnlMonthly || revenueSummary?.monthlyPnL || [];
    if (raw.length > 0) return raw;
    if (monthlyRevenue.length > 0 && monthlyExpenses.length > 0) {
      return monthlyRevenue.map((r, i) => ({
        month: r.month,
        revenue: r.revenue,
        expenses: monthlyExpenses[i]?.expenses || 0,
        grossProfit: r.revenue - (monthlyExpenses[i]?.expenses || 0),
        netProfit: r.revenue - (monthlyExpenses[i]?.expenses || 0),
      }));
    }
    return mockPnLData;
  }, [revenueSummary, monthlyRevenue, monthlyExpenses]);

  const revenueStats = useMemo(() => {
    const revs = monthlyRevenue.map((r) => r.revenue);
    const total = revs.reduce((a, b) => a + b, 0);
    const avg = revs.length > 0 ? total / revs.length : 0;
    const best = Math.max(...revs, 0);
    const bestMonth = monthlyRevenue.find((r) => r.revenue === best)?.month || '-';
    return { total, avg, best, bestMonth };
  }, [monthlyRevenue]);

  const expenseStats = useMemo(() => {
    const exps = monthlyExpenses.map((r) => r.expenses);
    const total = exps.reduce((a, b) => a + b, 0);
    const processingCosts = revenueSummary?.totalProcessingCosts || revenueSummary?.processingCosts || total * 0.45;
    return { total, processingCosts };
  }, [monthlyExpenses, revenueSummary]);

  const pnlStats = useMemo(() => {
    const totalRev = pnlData.reduce((s, r) => s + (r.revenue || 0), 0);
    const totalExp = pnlData.reduce((s, r) => s + (r.expenses || 0), 0);
    const grossProfit = pnlData.reduce((s, r) => s + (r.grossProfit || r.revenue - r.expenses || 0), 0);
    const netProfit = totalRev - totalExp;
    const margin = totalRev > 0 ? ((netProfit / totalRev) * 100) : 0;
    return { totalRev, totalExp, grossProfit, netProfit, margin };
  }, [pnlData]);

  const handleExportPdf = () => {
    exportToPdf('report-content', `financial-report-${new Date().toISOString().split('T')[0]}.pdf`);
  };

  const handleExportExcel = () => {
    const data = pnlData.map((r) => ({
      Month: r.month,
      Revenue: r.revenue,
      Expenses: r.expenses,
      'Gross Profit': r.grossProfit || r.revenue - r.expenses,
      'Net Profit': r.netProfit || r.revenue - r.expenses,
    }));
    exportToExcel(data, `financial-report-${new Date().toISOString().split('T')[0]}.xlsx`);
  };

  if (loading) {
    return (
      <Grid container spacing={3}>
        {[1, 2, 3].map((i) => (
          <Grid item xs={12} sm={4} key={i}>
            <Paper sx={{ p: 3 }}><Skeleton variant="text" width="60%" /><Skeleton variant="text" width="40%" height={40} /></Paper>
          </Grid>
        ))}
      </Grid>
    );
  }

  const renderRevenueTab = () => (
    <Box>
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={4}>
          <DashboardCard title="Total Revenue" value={formatCurrency(revenueStats.total)} icon={<TrendingUp />} color="#0d9488" />
        </Grid>
        <Grid item xs={12} sm={4}>
          <DashboardCard title="Avg Monthly" value={formatCurrency(revenueStats.avg)} icon={<Assessment />} color="#3b82f6" />
        </Grid>
        <Grid item xs={12} sm={4}>
          <DashboardCard title={`Best Month (${revenueStats.bestMonth})`} value={formatCurrency(revenueStats.best)} icon={<TrendingUp />} color="#10b981" />
        </Grid>
      </Grid>
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>Monthly Revenue</Typography>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyRevenue}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <RechartsTooltip formatter={(v) => formatCurrency(v)} />
                <Bar dataKey="revenue" name="Revenue" fill="#0d9488" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>Revenue by Customer</Typography>
            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>Customer</TableCell>
                    <TableCell align="right">Revenue</TableCell>
                    <TableCell align="right">%</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {revenueByCustomer.map((c) => {
                    const total = revenueByCustomer.reduce((s, x) => s + x.value, 0);
                    const pct = total > 0 ? ((c.value / total) * 100).toFixed(1) : 0;
                    return (
                      <TableRow key={c.name}>
                        <TableCell>{c.name}</TableCell>
                        <TableCell align="right">{formatCurrency(c.value)}</TableCell>
                        <TableCell align="right">{pct}%</TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );

  const renderExpensesTab = () => (
    <Box>
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6}>
          <DashboardCard title="Total Expenses" value={formatCurrency(expenseStats.total)} icon={<TrendingDown />} color="#ef4444" />
        </Grid>
        <Grid item xs={12} sm={6}>
          <DashboardCard title="Processing Costs" value={formatCurrency(expenseStats.processingCosts)} icon={<AccountBalance />} color="#f59e0b" />
        </Grid>
      </Grid>
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>Monthly Expenses</Typography>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyExpenses}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <RechartsTooltip formatter={(v) => formatCurrency(v)} />
                <Bar dataKey="expenses" name="Expenses" fill="#ef4444" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>Expense Breakdown</Typography>
            <ResponsiveContainer width="100%" height={300}>
              <RechartsPie>
                <Pie
                  data={mockExpenseBreakdown}
                  cx="50%" cy="50%" outerRadius={90}
                  dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {mockExpenseBreakdown.map((entry, i) => (
                    <Cell key={entry.name} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <RechartsTooltip />
              </RechartsPie>
            </ResponsiveContainer>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );

  const renderPnLTab = () => (
    <Box>
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={4}>
          <DashboardCard title="Gross Profit" value={formatCurrency(pnlStats.grossProfit)} icon={<TrendingUp />} color="#0d9488" />
        </Grid>
        <Grid item xs={12} sm={4}>
          <DashboardCard title="Net Profit" value={formatCurrency(pnlStats.netProfit)} icon={<AccountBalance />} color={pnlStats.netProfit >= 0 ? '#10b981' : '#ef4444'} />
        </Grid>
        <Grid item xs={12} sm={4}>
          <DashboardCard title="Margin %" value={`${pnlStats.margin.toFixed(1)}%`} icon={<Assessment />} color={pnlStats.margin >= 15 ? '#10b981' : '#f59e0b'} />
        </Grid>
      </Grid>
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>Revenue vs Expenses</Typography>
            <ResponsiveContainer width="100%" height={300}>
              <ComposedChart data={pnlData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <RechartsTooltip formatter={(v) => formatCurrency(v)} />
                <Legend />
                <Bar dataKey="revenue" name="Revenue" fill="#0d9488" radius={[4, 4, 0, 0]} />
                <Bar dataKey="expenses" name="Expenses" fill="#ef4444" radius={[4, 4, 0, 0]} />
                <Line type="monotone" dataKey="netProfit" name="Net Profit" stroke="#10b981" strokeWidth={2} dot={{ r: 3 }} />
              </ComposedChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>Monthly P&L Breakdown</Typography>
            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>Month</TableCell>
                    <TableCell align="right">Revenue</TableCell>
                    <TableCell align="right">Expenses</TableCell>
                    <TableCell align="right">Net Profit</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {pnlData.map((row) => (
                    <TableRow key={row.month}>
                      <TableCell sx={{ fontWeight: 500 }}>{row.month}</TableCell>
                      <TableCell align="right">{formatCurrency(row.revenue)}</TableCell>
                      <TableCell align="right">{formatCurrency(row.expenses)}</TableCell>
                      <TableCell
                        align="right"
                        sx={{ fontWeight: 600, color: (row.netProfit || row.revenue - row.expenses) >= 0 ? '#10b981' : '#ef4444' }}
                      >
                        {formatCurrency(row.netProfit || row.revenue - row.expenses)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );

  return (
    <Box id="report-content">
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h5">Financial Reports</Typography>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button variant="outlined" startIcon={<Download />} onClick={handleExportPdf}>
            Export PDF
          </Button>
          <Button variant="outlined" startIcon={<Description />} onClick={handleExportExcel}>
            Export Excel
          </Button>
        </Box>
      </Box>

      <Paper sx={{ mb: 3 }}>
        <Tabs value={tab} onChange={handleTabChange} sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tab label="Revenue" icon={<TrendingUp />} iconPosition="start" />
          <Tab label="Expenses" icon={<TrendingDown />} iconPosition="start" />
          <Tab label="Profit & Loss" icon={<Assessment />} iconPosition="start" />
        </Tabs>
      </Paper>

      {tab === 0 && renderRevenueTab()}
      {tab === 1 && renderExpensesTab()}
      {tab === 2 && renderPnLTab()}
    </Box>
  );
};

export default Reports;
