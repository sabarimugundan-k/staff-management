import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box, Grid, Typography, Paper, Button, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Skeleton,
} from '@mui/material';
import {
  Devices, CheckCircle, Cancel, AttachMoney, TrendingUp, Savings,
  Inventory, Add, FactCheck, Build, Science, Store,
} from '@mui/icons-material';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer, PieChart as RechartsPie, Pie, Cell,
} from 'recharts';
import { useSnackbar } from 'notistack';
import { useAuth } from '../../context/AuthContext';
import DashboardCard from '../../components/DashboardCard';
import StatusBadge from '../../components/StatusBadge';
import refurbService from '../../services/refurbService';
import { formatCurrency, formatDate } from '../../utils/helpers';

const PIE_COLORS = ['#0d9488', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6', '#10b981', '#f97316'];

const RefurbDashboard = () => {
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [dashData, setDashData] = useState(null);
  const [devices, setDevices] = useState([]);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const [dashRes, devRes] = await Promise.allSettled([
        refurbService.getRefurbDashboard(),
        refurbService.getDevices({ limit: 5 }),
      ]);
      const d = dashRes.value?.data?.data || dashRes.value?.data || {};
      setDashData(d);
      const devs = devRes.value?.data?.data?.devices || devRes.value?.data?.devices || devRes.value?.data?.data || [];
      setDevices(Array.isArray(devs) ? devs.slice(-5).reverse() : []);
    } catch {
      enqueueSnackbar('Failed to load dashboard data', { variant: 'error' });
    } finally {
      setLoading(false);
    }
  }, [enqueueSnackbar]);

  useEffect(() => { fetchData(); }, [fetchData]);

  const stats = useMemo(() => {
    const d = dashData || {};
    const totalDevices = d.totalDevices ?? d.devicesReceived ?? 0;
    const refurbished = d.devicesRefurbished ?? 0;
    const rejected = d.devicesRejected ?? 0;
    const totalCost = d.totalRepairCost ?? d.totalCost ?? 0;
    const successRate = d.successRate ?? (totalDevices > 0 ? ((refurbished / totalDevices) * 100).toFixed(1) : 0);
    const expectedRevenue = d.expectedRevenue ?? d.estimatedRevenue ?? 0;
    const resaleInventory = d.resaleInventory ?? d.readyForResale ?? 0;
    return { totalDevices, refurbished, rejected, totalCost, successRate, expectedRevenue, resaleInventory };
  }, [dashData]);

  const deviceStatusDistribution = useMemo(() => {
    const raw = dashData?.deviceStatusDistribution || dashData?.statusDistribution || [];
    if (raw.length > 0) return raw;
    return [
      { name: 'Received', value: 30 }, { name: 'Testing', value: 20 }, { name: 'Repairing', value: 25 },
      { name: 'Quality Check', value: 10 }, { name: 'Ready for Resale', value: 15 },
    ];
  }, [dashData]);

  const deviceTypes = useMemo(() => {
    const raw = dashData?.deviceTypes || dashData?.types || [];
    if (raw.length > 0) return raw;
    return [
      { name: 'Laptops', value: 40 }, { name: 'Phones', value: 30 }, { name: 'Tablets', value: 15 }, { name: 'Monitors', value: 10 }, { name: 'Other', value: 5 },
    ];
  }, [dashData]);

  const weeklyIntakeTrend = useMemo(() => {
    const raw = dashData?.weeklyIntakeTrend || dashData?.weeklyTrend || [];
    if (raw.length > 0) return raw;
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    return days.map((day) => ({ day, count: Math.floor(Math.random() * 20) + 5 }));
  }, [dashData]);

  const repairCostsByDevice = useMemo(() => {
    const raw = dashData?.repairCostsByDevice || dashData?.costByType || [];
    if (raw.length > 0) return raw;
    return [
      { name: 'Laptops', cost: 4500 }, { name: 'Phones', cost: 3200 }, { name: 'Tablets', cost: 1800 },
      { name: 'Monitors', cost: 1200 }, { name: 'Printers', cost: 900 },
    ];
  }, [dashData]);

  const quickActions = [
    { label: 'Register Device', icon: <Add />, path: '/refurb/devices?action=new', color: '#0d9488' },
    { label: 'Record Test', icon: <FactCheck />, path: '/refurb/testing', color: '#3b82f6' },
    { label: 'Track Repairs', icon: <Build />, path: '/refurb/repairs', color: '#f59e0b' },
    { label: 'Quality Check', icon: <Science />, path: '/refurb/quality', color: '#8b5cf6' },
    { label: 'View Inventory', icon: <Store />, path: '/refurb/inventory', color: '#f97316' },
  ];

  if (loading) {
    return (
      <Grid container spacing={3}>
        {[1, 2, 3, 4, 5, 6, 7].map((i) => (
          <Grid item xs={12} sm={6} md={4} key={i}>
            <Paper sx={{ p: 3 }}><Skeleton variant="text" width="60%" /><Skeleton variant="text" width="40%" height={40} /></Paper>
          </Grid>
        ))}
      </Grid>
    );
  }

  return (
    <Box>
      <Typography variant="h5" sx={{ mb: 3 }}>Refurbishment Dashboard</Typography>

      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={4}>
          <DashboardCard title="Devices Received" value={stats.totalDevices} icon={<Devices />} color="#0d9488" />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <DashboardCard title="Devices Refurbished" value={stats.refurbished} icon={<CheckCircle />} color="#10b981" />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <DashboardCard title="Devices Rejected" value={stats.rejected} icon={<Cancel />} color="#ef4444" />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <DashboardCard title="Total Repair Cost" value={formatCurrency(stats.totalCost)} icon={<AttachMoney />} color="#f59e0b" />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <DashboardCard title="Success Rate" value={`${stats.successRate}%`} icon={<TrendingUp />} color="#0d9488" />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <DashboardCard title="Expected Revenue" value={formatCurrency(stats.expectedRevenue)} icon={<Savings />} color="#8b5cf6" />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <DashboardCard title="Resale Inventory" value={stats.resaleInventory} icon={<Inventory />} color="#3b82f6" />
        </Grid>
      </Grid>

      <Box sx={{ mb: 3, display: 'flex', gap: 2, flexWrap: 'wrap' }}>
        {quickActions.map((action) => (
          <Button
            key={action.label}
            variant="outlined"
            startIcon={action.icon}
            onClick={() => navigate(action.path)}
            sx={{ borderColor: `${action.color}40`, color: action.color, '&:hover': { borderColor: action.color, backgroundColor: `${action.color}08` } }}
          >
            {action.label}
          </Button>
        ))}
      </Box>

      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>Device Status</Typography>
            <ResponsiveContainer width="100%" height={280}>
              <RechartsPie>
                <Pie data={deviceStatusDistribution} cx="50%" cy="50%" innerRadius={50} outerRadius={90} dataKey="value" label={({ name, percent }) => `${(percent * 100).toFixed(0)}%`} paddingAngle={2}>
                  {deviceStatusDistribution.map((entry, i) => (
                    <Cell key={entry.name} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </RechartsPie>
            </ResponsiveContainer>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>Device Types</Typography>
            <ResponsiveContainer width="100%" height={280}>
              <RechartsPie>
                <Pie data={deviceTypes} cx="50%" cy="50%" outerRadius={90} dataKey="value" label={({ name, percent }) => `${(percent * 100).toFixed(0)}%`}>
                  {deviceTypes.map((entry, i) => (
                    <Cell key={entry.name} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </RechartsPie>
            </ResponsiveContainer>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>Weekly Intake</Typography>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={weeklyIntakeTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="day" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="count" name="Devices" fill="#0d9488" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>Repair Costs by Device</Typography>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={repairCostsByDevice} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis type="number" tick={{ fontSize: 11 }} />
                <YAxis dataKey="name" type="category" tick={{ fontSize: 11 }} />
                <Tooltip formatter={(v) => formatCurrency(v)} />
                <Bar dataKey="cost" name="Cost" fill="#f59e0b" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>
      </Grid>

      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" sx={{ mb: 2 }}>Recent Devices</Typography>
        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>Device ID</TableCell>
                <TableCell>Type</TableCell>
                <TableCell>Brand / Model</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Received Date</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {devices.length === 0 ? (
                <TableRow><TableCell colSpan={5} align="center">No recent devices</TableCell></TableRow>
              ) : devices.map((dev) => (
                <TableRow
                  key={dev._id || dev.id}
                  hover
                  sx={{ cursor: 'pointer' }}
                  onClick={() => navigate(`/refurb/devices?id=${dev._id || dev.id}`)}
                >
                  <TableCell sx={{ fontFamily: 'monospace', fontSize: '0.8125rem' }}>
                    {(dev._id || dev.id || '').slice(-8).toUpperCase()}
                  </TableCell>
                  <TableCell>{dev.deviceType || dev.type || '-'}</TableCell>
                  <TableCell>{(dev.brand || '') + ' / ' + (dev.model || '')}</TableCell>
                  <TableCell><StatusBadge status={dev.status} /></TableCell>
                  <TableCell>{formatDate(dev.receivedDate || dev.createdAt)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Box>
  );
};

export default RefurbDashboard;
