import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box, Grid, Typography, Paper, Button, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Skeleton, Chip,
} from '@mui/material';
import {
  People, TrendingUp, Star, Warning, BarChart, PieChart, School, Assessment,
} from '@mui/icons-material';
import {
  BarChart as RechartsBar, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart as RechartsPie, Pie, Cell,
} from 'recharts';
import { useSnackbar } from 'notistack';
import DashboardCard from '../../components/DashboardCard';
import StatusBadge from '../../components/StatusBadge';
import userService from '../../services/userService';
import kpiService from '../../services/kpiService';

const PIE_COLORS = ['#0d9488', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6', '#10b981'];

const HRDashboard = () => {
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState([]);
  const [kpiData, setKpiData] = useState(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const [userRes, kpiRes] = await Promise.allSettled([
        userService.getUsers(),
        kpiService.getKpiDashboard(),
      ]);
      const usersData = userRes.value?.data?.data || userRes.value?.data?.users || userRes.value?.data || [];
      setUsers(Array.isArray(usersData) ? usersData : []);
      const kpiDash = kpiRes.value?.data?.data || kpiRes.value?.data || {};
      setKpiData(kpiDash);
    } catch {
      enqueueSnackbar('Failed to load HR dashboard', { variant: 'error' });
    } finally {
      setLoading(false);
    }
  }, [enqueueSnackbar]);

  useEffect(() => { fetchData(); }, [fetchData]);

  const stats = useMemo(() => {
    const totalEmployees = users.length;
    const scores = users.map((u) => u.performanceScore || u.kpiScore || 0);
    const avgScore = scores.length > 0 ? (scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(1) : 0;
    const sorted = [...users].sort((a, b) => (b.performanceScore || 0) - (a.performanceScore || 0));
    const topPerformers = sorted.filter((u) => (u.performanceScore || 0) >= 80).length;
    const lowPerformers = sorted.filter((u) => (u.performanceScore || 0) < 50).length;
    return { totalEmployees, avgScore: Number(avgScore), topPerformers, lowPerformers };
  }, [users]);

  const deptPerformance = useMemo(() => {
    const deptMap = {};
    users.forEach((u) => {
      const dept = u.department || u.departmentCode || 'Unknown';
      if (!deptMap[dept]) deptMap[dept] = { total: 0, count: 0 };
      deptMap[dept].total += u.performanceScore || u.kpiScore || 0;
      deptMap[dept].count += 1;
    });
    return Object.entries(deptMap).map(([name, data]) => ({
      name,
      score: data.count > 0 ? (data.total / data.count).toFixed(1) : 0,
    }));
  }, [users]);

  const performanceDist = useMemo(() => {
    const ranges = [
      { name: 'Excellent (80-100)', min: 80, max: 100 },
      { name: 'Good (60-79)', min: 60, max: 79 },
      { name: 'Average (40-59)', min: 40, max: 59 },
      { name: 'Below Avg (0-39)', min: 0, max: 39 },
    ];
    return ranges.map((r) => ({
      name: r.name,
      value: users.filter((u) => {
        const score = u.performanceScore || u.kpiScore || 0;
        return score >= r.min && score <= r.max;
      }).length,
    }));
  }, [users]);

  const recentEmployees = useMemo(() => users.slice(-5).reverse(), [users]);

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
      <Typography variant="h5" sx={{ mb: 3 }}>HR Dashboard</Typography>

      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <DashboardCard title="Total Employees" value={stats.totalEmployees} icon={<People />} color="#0d9488" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <DashboardCard title="Avg KPI Achievement" value={`${stats.avgScore}%`} icon={<TrendingUp />} color="#3b82f6" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <DashboardCard title="Top Performers" value={stats.topPerformers} icon={<Star />} color="#10b981" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <DashboardCard title="Low Performers" value={stats.lowPerformers} icon={<Warning />} color="#ef4444" />
        </Grid>
      </Grid>

      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>Department Performance</Typography>
            <ResponsiveContainer width="100%" height={300}>
              <RechartsBar data={deptPerformance.length > 0 ? deptPerformance : [{ name: 'No data', score: 0 }]}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} domain={[0, 100]} />
                <Tooltip />
                <Bar dataKey="score" name="Avg Score" fill="#0d9488" radius={[4, 4, 0, 0]} />
              </RechartsBar>
            </ResponsiveContainer>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Paper sx={{ p: 3, height: '100%' }}>
            <Typography variant="h6" sx={{ mb: 2 }}>Performance Distribution</Typography>
            <ResponsiveContainer width="100%" height={300}>
              <RechartsPie>
                <Pie
                  data={performanceDist}
                  cx="50%" cy="50%" outerRadius={90}
                  dataKey="value" label={({ name, value }) => `${value}`}
                >
                  {performanceDist.map((entry, i) => (
                    <Cell key={entry.name} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </RechartsPie>
            </ResponsiveContainer>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>Quick Links</Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              <Button variant="outlined" startIcon={<People />} onClick={() => navigate('/hr/employees')} fullWidth>
                Employee Directory
              </Button>
              <Button variant="outlined" startIcon={<Assessment />} onClick={() => navigate('/hr/kpis')} fullWidth>
                KPI Reports
              </Button>
              <Button variant="outlined" startIcon={<School />} onClick={() => navigate('/hr/training')} fullWidth>
                Training Records
              </Button>
            </Box>
          </Paper>
        </Grid>
      </Grid>

      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" sx={{ mb: 2 }}>Recent Employees</Typography>
        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell>Department</TableCell>
                <TableCell>Role</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Performance Score</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {recentEmployees.length === 0 ? (
                <TableRow><TableCell colSpan={5} align="center">No employees found</TableCell></TableRow>
              ) : recentEmployees.map((emp) => (
                <TableRow
                  key={emp._id || emp.id}
                  hover
                  sx={{ cursor: 'pointer' }}
                  onClick={() => navigate(`/hr/employees?id=${emp._id || emp.id}`)}
                >
                  <TableCell>{emp.name || `${emp.firstName || ''} ${emp.lastName || ''}`.trim() || '-'}</TableCell>
                  <TableCell>{emp.department || emp.departmentCode || '-'}</TableCell>
                  <TableCell>{emp.role || '-'}</TableCell>
                  <TableCell><StatusBadge status={emp.status || 'Active'} /></TableCell>
                  <TableCell>
                    <Chip
                      label={`${emp.performanceScore || emp.kpiScore || 0}%`}
                      size="small"
                      color={(emp.performanceScore || 0) >= 80 ? 'success' : (emp.performanceScore || 0) >= 50 ? 'warning' : 'error'}
                    />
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

export default HRDashboard;
