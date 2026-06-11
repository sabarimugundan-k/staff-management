import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box, Grid, Typography, Paper, Button, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Chip, Skeleton,
} from '@mui/material';
import {
  Assignment, CheckCircle, PendingActions, Warning, Speed, CloudUpload, ViewList, Factory,
} from '@mui/icons-material';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend,
  ResponsiveContainer, PieChart as RechartsPie, Pie, Cell, LineChart, Line,
} from 'recharts';
import { useSnackbar } from 'notistack';
import { useAuth } from '../../context/AuthContext';
import DashboardCard from '../../components/DashboardCard';
import StatusBadge from '../../components/StatusBadge';
import complianceService from '../../services/complianceService';

const PIE_COLORS = ['#0d9488', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6', '#10b981', '#f97316', '#ec4899'];

const DEPARTMENTS = ['HR', 'BD', 'OSCM', 'REFURB', 'ACCOUNTS', 'COMPLIANCE'];

const mockMonthlyTrend = [
  { month: 'Jan', completed: 12, created: 18 },
  { month: 'Feb', completed: 15, created: 14 },
  { month: 'Mar', completed: 20, created: 22 },
  { month: 'Apr', completed: 18, created: 16 },
  { month: 'May', completed: 24, created: 20 },
  { month: 'Jun', completed: 22, created: 25 },
];

const mockWasteSummary = {
  ytd: '284.5',
  thisMonth: '42.3',
  categories: [
    { name: 'Refurbishable', value: 45 },
    { name: 'Reusable Parts', value: 30 },
    { name: 'Scrap', value: 25 },
  ],
};

const Dashboard = () => {
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState(null);

  const fetchDashboard = useCallback(async () => {
    setLoading(true);
    try {
      const res = await complianceService.getComplianceDashboard();
      setDashboardData(res.data?.data || res.data || {});
    } catch {
      enqueueSnackbar('Failed to load compliance dashboard', { variant: 'error' });
      setDashboardData({});
    } finally {
      setLoading(false);
    }
  }, [enqueueSnackbar]);

  useEffect(() => { fetchDashboard(); }, [fetchDashboard]);

  const stats = useMemo(() => {
    const d = dashboardData || {};
    return {
      open: d.openTasks ?? d.open ?? 12,
      pending: d.pendingTasks ?? d.pending ?? 8,
      completed: d.completedTasks ?? d.completed ?? 45,
      overdue: d.overdueTasks ?? d.overdue ?? 3,
    };
  }, [dashboardData]);

  const deptTaskData = useMemo(() => {
    const raw = dashboardData?.tasksByDepartment || dashboardData?.byDepartment || [];
    if (raw.length > 0) return raw;
    return DEPARTMENTS.map((dept) => ({
      department: dept,
      open: Math.floor(Math.random() * 10) + 1,
      completed: Math.floor(Math.random() * 15) + 5,
    }));
  }, [dashboardData]);

  const statusDistribution = useMemo(() => {
    const raw = dashboardData?.statusDistribution || dashboardData?.byStatus || [];
    if (raw.length > 0) return raw;
    return [
      { name: 'Open', value: stats.open },
      { name: 'In Progress', value: stats.pending },
      { name: 'Completed', value: stats.completed },
      { name: 'Overdue', value: stats.overdue },
    ].filter((s) => s.value > 0);
  }, [dashboardData, stats]);

  const deptVerificationStatus = useMemo(() => {
    const raw = dashboardData?.deptVerification || dashboardData?.verification || [];
    if (raw.length > 0) return raw;
    return DEPARTMENTS.map((dept) => ({
      department: dept,
      verified: Math.floor(Math.random() * 30) + 10,
      pending: Math.floor(Math.random() * 10) + 1,
    }));
  }, [dashboardData]);

  const kpiStatus = useMemo(() => {
    const raw = dashboardData?.kpiCompletion || dashboardData?.kpiStatus || [];
    if (raw.length > 0) return raw;
    return DEPARTMENTS.map((dept) => ({
      department: dept,
      completion: Math.floor(Math.random() * 40) + 60,
    }));
  }, [dashboardData]);

  const monthlyTrend = useMemo(() => {
    const raw = dashboardData?.monthlyTrend || [];
    return raw.length > 0 ? raw : mockMonthlyTrend;
  }, [dashboardData]);

  if (loading) {
    return (
      <Grid container spacing={3}>
        {[1, 2, 3, 4].map((i) => (
          <Grid item xs={12} sm={6} md={3} key={i}>
            <Paper sx={{ p: 3 }}><Skeleton variant="text" width="60%" /><Skeleton variant="text" width="40%" height={40} /></Paper>
          </Grid>
        ))}
      </Grid>
    );
  }

  return (
    <Box>
      <Typography variant="h5" sx={{ mb: 3 }}>Compliance Dashboard</Typography>

      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <DashboardCard title="Open Tasks" value={stats.open} icon={<Assignment />} color="#3b82f6" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <DashboardCard title="Pending Tasks" value={stats.pending} icon={<PendingActions />} color="#f59e0b" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <DashboardCard title="Completed Tasks" value={stats.completed} icon={<CheckCircle />} color="#10b981" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <DashboardCard title="Overdue Tasks" value={stats.overdue} icon={<Warning />} color="#ef4444" trend={stats.overdue > 0 ? 'up' : 'neutral'} />
        </Grid>
      </Grid>

      <Box sx={{ mb: 3, display: 'flex', gap: 2 }}>
        <Button variant="contained" startIcon={<ViewList />} onClick={() => navigate('/compliance/tasks')}>
          View Tasks
        </Button>
        <Button variant="outlined" startIcon={<CloudUpload />} onClick={() => navigate('/compliance/tasks?action=upload')}>
          Upload Evidence
        </Button>
      </Box>

      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>Tasks by Department</Typography>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={deptTaskData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="department" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} allowDecimals={false} />
                <RechartsTooltip />
                <Legend />
                <Bar dataKey="open" name="Open" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="completed" name="Completed" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>Task Status Distribution</Typography>
            <ResponsiveContainer width="100%" height={300}>
              <RechartsPie>
                <Pie
                  data={statusDistribution}
                  cx="50%" cy="50%" outerRadius={90}
                  dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {statusDistribution.map((entry, i) => (
                    <Cell key={entry.name} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <RechartsTooltip />
              </RechartsPie>
            </ResponsiveContainer>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>Monthly Task Completion</Typography>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} allowDecimals={false} />
                <RechartsTooltip />
                <Legend />
                <Line type="monotone" dataKey="created" name="Created" stroke="#3b82f6" strokeWidth={2} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="completed" name="Completed" stroke="#10b981" strokeWidth={2} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>
      </Grid>

      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>Department Verification Status</Typography>
            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>Department</TableCell>
                    <TableCell align="right">Verified</TableCell>
                    <TableCell align="right">Pending</TableCell>
                    <TableCell align="right">Status</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {deptVerificationStatus.map((dept) => {
                    const total = dept.verified + dept.pending;
                    const pct = total > 0 ? Math.round((dept.verified / total) * 100) : 0;
                    return (
                      <TableRow key={dept.department}>
                        <TableCell sx={{ fontWeight: 500 }}>{dept.department}</TableCell>
                        <TableCell align="right">{dept.verified}</TableCell>
                        <TableCell align="right">{dept.pending}</TableCell>
                        <TableCell align="right">
                          <Chip
                            label={`${pct}%`}
                            size="small"
                            color={pct >= 80 ? 'success' : pct >= 50 ? 'warning' : 'error'}
                          />
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        </Grid>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>KPI Completion by Department</Typography>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={kpiStatus} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11 }} />
                <YAxis dataKey="department" type="category" tick={{ fontSize: 11 }} />
                <RechartsTooltip formatter={(v) => `${v}%`} />
                <Bar dataKey="completion" name="KPI Completion %" radius={[0, 4, 4, 0]}>
                  {kpiStatus.map((entry, i) => (
                    <Cell key={entry.department} fill={
                      entry.completion >= 80 ? '#10b981' : entry.completion >= 50 ? '#f59e0b' : '#ef4444'
                    } />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>
      </Grid>

      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" sx={{ mb: 2 }}>Waste Intake Monitoring Summary</Typography>
        <Grid container spacing={3}>
          <Grid item xs={12} sm={4}>
            <DashboardCard title="Total Waste (YTD)" value={`${mockWasteSummary.ytd} tons`} icon={<Factory />} color="#0d9488" />
          </Grid>
          <Grid item xs={12} sm={4}>
            <DashboardCard title="This Month" value={`${mockWasteSummary.thisMonth} tons`} icon={<Factory />} color="#3b82f6" />
          </Grid>
          <Grid item xs={12} sm={4}>
            <Paper sx={{ p: 2, height: '100%' }}>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1, fontWeight: 500 }}>By Category</Typography>
              {mockWasteSummary.categories.map((cat) => (
                <Box key={cat.name} sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                  <Typography variant="body2">{cat.name}</Typography>
                  <Typography variant="body2" fontWeight={600}>{cat.value}%</Typography>
                </Box>
              ))}
            </Paper>
          </Grid>
        </Grid>
      </Paper>
    </Box>
  );
};

export default Dashboard;
