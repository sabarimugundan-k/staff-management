import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Grid,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  Chip,
  Skeleton,
} from '@mui/material';
import {
  People,
  TrendingUp,
  CheckCircle,
  Delete,
  Build,
  AttachMoney,
  PendingActions,
  Gavel,
  Add,
  BarChart,
  Assessment,
  Payment,
} from '@mui/icons-material';
import {
  BarChart as RechartsBarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from 'recharts';
import { useSnackbar } from 'notistack';
import DashboardCard from '../../components/DashboardCard';
import leadService from '../../services/leadService';
import oscmService from '../../services/oscmService';
import refurbService from '../../services/refurbService';
import accountsService from '../../services/accountsService';
import complianceService from '../../services/complianceService';

const PIE_COLORS = ['#0d9488', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6', '#10b981'];

const recentActivities = [
  { id: 1, action: 'New user registered', user: 'John Doe', module: 'HR', time: '2 min ago', status: 'info' },
  { id: 2, action: 'Payment approved - INV-2024-089', user: 'Sarah Smith', module: 'Accounts', time: '15 min ago', status: 'success' },
  { id: 3, action: 'Lead converted to contract', user: 'Mike Johnson', module: 'BD', time: '1 hr ago', status: 'success' },
  { id: 4, action: 'Batch B-045 segregated', user: 'Alex Brown', module: 'OSCM', time: '2 hrs ago', status: 'info' },
  { id: 5, action: 'Compliance task overdue', user: 'Emma Wilson', module: 'Compliance', time: '3 hrs ago', status: 'error' },
  { id: 6, action: 'KPI scores calculated', user: 'System', module: 'HR', time: '5 hrs ago', status: 'info' },
  { id: 7, action: 'Device refurbished - D-1023', user: 'Tom Clark', module: 'Refurb', time: '6 hrs ago', status: 'success' },
  { id: 8, action: 'Waste intake recorded - 450kg', user: 'Lisa Wang', module: 'OSCM', time: '8 hrs ago', status: 'info' },
  { id: 9, action: 'Invoice generated - INV-2024-090', user: 'Sarah Smith', module: 'Accounts', time: '10 hrs ago', status: 'info' },
  { id: 10, action: 'New compliance report filed', user: 'Emma Wilson', module: 'Compliance', time: '1 day ago', status: 'warning' },
];

const SkeletonGrid = () => (
  <Grid container spacing={3}>
    {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
      <Grid item xs={12} sm={6} md={3} key={i}>
        <Paper sx={{ p: 3 }}>
          <Skeleton variant="text" width="60%" />
          <Skeleton variant="text" width="40%" height={40} />
        </Paper>
      </Grid>
    ))}
  </Grid>
);

const SADashboard = () => {
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({});

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const [leadRes, oscmRes, refurbRes, accountsRes, complianceRes] = await Promise.allSettled([
        leadService.getLeadStats(),
        oscmService.getOscmDashboard(),
        refurbService.getRefurbDashboard(),
        accountsService.getRevenueSummary(),
        complianceService.getComplianceDashboard(),
      ]);

      const leadStats = leadRes.value?.data?.data || leadRes.value?.data || {};
      const oscmStats = oscmRes.value?.data?.data || oscmRes.value?.data || {};
      const refurbStats = refurbRes.value?.data?.data || refurbRes.value?.data || {};
      const accountsStats = accountsRes.value?.data?.data || accountsRes.value?.data || {};
      const complianceStats = complianceRes.value?.data?.data || complianceRes.value?.data || {};

      setStats({
        totalLeads: leadStats.totalLeads || leadStats.total || 0,
        activeLeads: leadStats.activeLeads || leadStats.active || 0,
        closedDeals: leadStats.closedDeals || leadStats.closed || 0,
        totalWasteIntake: oscmStats.totalWasteIntake || oscmStats.totalIntake || oscmStats.total || 0,
        totalRefurbished: refurbStats.totalRefurbished || refurbStats.totalDevices || refurbStats.total || 0,
        revenue: accountsStats.totalRevenue || accountsStats.revenue || 0,
        pendingApprovals: accountsStats.pendingApprovals || accountsStats.pending || 0,
        complianceStatus: complianceStats.complianceRate || complianceStats.rate || 0,
        monthlyRevenue: accountsStats.monthlyRevenue || generateMockMonthlyRevenue(),
        leadSources: leadStats.leadSources || generateMockLeadSources(),
        wasteTrend: oscmStats.wasteTrend || generateMockWasteTrend(),
      });
    } catch (err) {
      enqueueSnackbar('Failed to load dashboard data', { variant: 'error' });
      setStats({
        totalLeads: 0, activeLeads: 0, closedDeals: 0, totalWasteIntake: 0, totalRefurbished: 0, revenue: 0,
        pendingApprovals: 0, complianceStatus: 0,
        monthlyRevenue: generateMockMonthlyRevenue(),
        leadSources: generateMockLeadSources(),
        wasteTrend: generateMockWasteTrend(),
      });
    } finally {
      setLoading(false);
    }
  }, [enqueueSnackbar]);

  useEffect(() => { fetchData(); }, [fetchData]);

  if (loading) return <SkeletonGrid />;

  const quickActions = [
    { label: 'Create User', icon: <Add />, color: '#0d9488', path: '/admin/users' },
    { label: 'Assign KPI', icon: <BarChart />, color: '#3b82f6', path: '/admin/kpis' },
    { label: 'View Reports', icon: <Assessment />, color: '#8b5cf6', path: '/reports' },
    { label: 'Approve Payments', icon: <Payment />, color: '#f59e0b', path: '/admin/accounts' },
  ];

  return (
    <Box>
      <Typography variant="h5" sx={{ mb: 3 }}>Super Admin Dashboard</Typography>

      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <DashboardCard title="Total Leads" value={stats.totalLeads} icon={<People />} color="#0d9488" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <DashboardCard title="Active Leads" value={stats.activeLeads} icon={<TrendingUp />} color="#3b82f6" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <DashboardCard title="Closed Deals" value={stats.closedDeals} icon={<CheckCircle />} color="#10b981" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <DashboardCard title="Total Waste Intake" value={`${stats.totalWasteIntake} kg`} icon={<Delete />} color="#f59e0b" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <DashboardCard title="Refurbished Assets" value={stats.totalRefurbished} icon={<Build />} color="#8b5cf6" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <DashboardCard title="Revenue" value={`$${(stats.revenue || 0).toLocaleString()}`} icon={<AttachMoney />} color="#10b981" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <DashboardCard title="Pending Approvals" value={stats.pendingApprovals} icon={<PendingActions />} color="#ef4444" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <DashboardCard title="Compliance Rate" value={`${stats.complianceStatus}%`} icon={<Gavel />} color="#3b82f6" />
        </Grid>
      </Grid>

      <Box sx={{ mb: 3 }}>
        <Typography variant="h6" sx={{ mb: 2 }}>Quick Actions</Typography>
        <Grid container spacing={2}>
          {quickActions.map((action) => (
            <Grid item key={action.label}>
              <Button
                variant="outlined"
                startIcon={action.icon}
                onClick={() => navigate(action.path)}
                sx={{
                  borderColor: action.color,
                  color: action.color,
                  '&:hover': { borderColor: action.color, backgroundColor: `${action.color}10` },
                }}
              >
                {action.label}
              </Button>
            </Grid>
          ))}
        </Grid>
      </Box>

      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>Monthly Revenue Trend</Typography>
            <ResponsiveContainer width="100%" height={300}>
              <RechartsBarChart data={stats.monthlyRevenue}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Legend />
                <Bar dataKey="revenue" name="Revenue" fill="#0d9488" radius={[4, 4, 0, 0]} />
                <Bar dataKey="expenses" name="Expenses" fill="#ef4444" radius={[4, 4, 0, 0]} />
              </RechartsBarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <Paper sx={{ p: 3, height: '100%' }}>
            <Typography variant="h6" sx={{ mb: 2 }}>Lead Sources</Typography>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={stats.leadSources}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={90}
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {stats.leadSources.map((entry, index) => (
                    <Cell key={entry.name} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>
      </Grid>

      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>Waste Intake Trend (Last 30 Days)</Typography>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={stats.wasteTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="day" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="intake" name="Waste (kg)" stroke="#0d9488" strokeWidth={2} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>Recent Activities</Typography>
            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>Action</TableCell>
                    <TableCell>User</TableCell>
                    <TableCell>Module</TableCell>
                    <TableCell>Time</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {recentActivities.map((activity) => (
                    <TableRow key={activity.id}>
                      <TableCell sx={{ maxWidth: 200, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {activity.action}
                      </TableCell>
                      <TableCell>{activity.user}</TableCell>
                      <TableCell>
                        <Chip
                          label={activity.module}
                          size="small"
                          variant="outlined"
                          sx={{ fontWeight: 500 }}
                        />
                      </TableCell>
                      <TableCell>
                        <Typography variant="caption" color="text.secondary">{activity.time}</Typography>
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
};

const generateMockMonthlyRevenue = () => {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return months.slice(-6).map((month) => ({
    month,
    revenue: Math.floor(Math.random() * 150000 + 50000),
    expenses: Math.floor(Math.random() * 80000 + 30000),
  }));
};

const generateMockLeadSources = () => [
  { name: 'Website', value: 45 },
  { name: 'Referral', value: 25 },
  { name: 'Social Media', value: 15 },
  { name: 'Direct', value: 10 },
  { name: 'Other', value: 5 },
];

const generateMockWasteTrend = () =>
  Array.from({ length: 30 }, (_, i) => ({
    day: `D${i + 1}`,
    intake: Math.floor(Math.random() * 500 + 100),
  }));

export default SADashboard;
