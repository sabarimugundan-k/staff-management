import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box, Grid, Typography, Paper, Button, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Skeleton, Chip,
} from '@mui/material';
import {
  Delete, Recycling, Inventory, Warehouse, Assessment, TrackChanges,
  MoveToInbox, FactCheck, BarChart,
} from '@mui/icons-material';
import {
  BarChart as RechartsBar, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer, PieChart as RechartsPie, Pie, Cell, LineChart, Line,
} from 'recharts';
import { useSnackbar } from 'notistack';
import { useAuth } from '../../context/AuthContext';
import DashboardCard from '../../components/DashboardCard';
import StatusBadge from '../../components/StatusBadge';
import oscmService from '../../services/oscmService';
import { formatDate } from '../../utils/helpers';

const PIE_COLORS = ['#0d9488', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6', '#10b981', '#f97316'];

const OSCMDashboard = () => {
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [dashData, setDashData] = useState(null);
  const [batches, setBatches] = useState([]);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const [dashRes, batchRes] = await Promise.allSettled([
        oscmService.getOscmDashboard(),
        oscmService.getBatches({ limit: 5 }),
      ]);
      const d = dashRes.value?.data?.data || dashRes.value?.data || {};
      setDashData(d);
      const b = batchRes.value?.data?.data?.batches || batchRes.value?.data?.batches || batchRes.value?.data?.data || [];
      setBatches(Array.isArray(b) ? b.slice(-5).reverse() : []);
    } catch {
      enqueueSnackbar('Failed to load dashboard data', { variant: 'error' });
    } finally {
      setLoading(false);
    }
  }, [enqueueSnackbar]);

  useEffect(() => { fetchData(); }, [fetchData]);

  const stats = useMemo(() => {
    const d = dashData || {};
    return {
      dailyIntake: d.dailyWasteIntake ?? d.dailyIntake ?? 0,
      monthlyIntake: d.monthlyWasteIntake ?? d.monthlyIntake ?? 0,
      activeBatches: d.activeBatches ?? 0,
      completedBatches: d.completedBatches ?? 0,
      inventoryItems: d.inventoryItems ?? 0,
      warehouseZones: d.warehouseZones ?? 0,
    };
  }, [dashData]);

  const materialBreakdown = useMemo(() => {
    const raw = dashData?.materialBreakdown || dashData?.materialBreakdown;
    if (raw && Array.isArray(raw)) return raw;
    return [
      { name: 'Refurbishable', value: dashData?.refurbishable ?? 40 },
      { name: 'Reusable Parts', value: dashData?.reusableParts ?? 35 },
      { name: 'Scrap', value: dashData?.scrap ?? 25 },
    ];
  }, [dashData]);

  const dailyIntakeTrend = useMemo(() => {
    const raw = dashData?.dailyIntakeTrend || dashData?.dailyTrend;
    if (raw && Array.isArray(raw)) return raw;
    return Array.from({ length: 14 }, (_, i) => ({
      date: new Date(Date.now() - (13 - i) * 86400000).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      kg: Math.floor(Math.random() * 2000) + 500,
    }));
  }, [dashData]);

  const inventoryLevels = useMemo(() => {
    const raw = dashData?.inventoryLevels || dashData?.inventoryByCategory;
    if (raw && Array.isArray(raw)) return raw;
    return [
      { name: 'Metals', current: 1200, max: 2000 },
      { name: 'Plastics', current: 800, max: 1500 },
      { name: 'Electronics', current: 600, max: 1000 },
      { name: 'Glass', current: 300, max: 800 },
      { name: 'Paper', current: 900, max: 1200 },
    ];
  }, [dashData]);

  const warehouseStock = useMemo(() => {
    const raw = dashData?.warehouseStock || dashData?.warehouseByZone;
    if (raw && Array.isArray(raw)) return raw;
    return [
      { zone: 'Zone A', used: 75, available: 25 },
      { zone: 'Zone B', used: 60, available: 40 },
      { zone: 'Zone C', used: 90, available: 10 },
      { zone: 'Zone D', used: 45, available: 55 },
    ];
  }, [dashData]);

  const classificationSummary = useMemo(() => {
    const raw = dashData?.classificationSummary || dashData?.classification7day;
    if (raw && Array.isArray(raw)) return raw;
    return [
      { name: 'Refurbishable', value: 45 },
      { name: 'Reusable Parts', value: 30 },
      { name: 'Scrap', value: 25 },
    ];
  }, [dashData]);

  const quickActions = [
    { label: 'Track Collection', icon: <TrackChanges />, path: '/oscm/collection', color: '#0d9488' },
    { label: 'Receive Materials', icon: <MoveToInbox />, path: '/oscm/receiving', color: '#3b82f6' },
    { label: 'Inspect Batches', icon: <FactCheck />, path: '/oscm/inspection', color: '#8b5cf6' },
    { label: 'View Inventory', icon: <Inventory />, path: '/oscm/inventory', color: '#f59e0b' },
    { label: 'Production Analytics', icon: <BarChart />, path: '/oscm/production', color: '#ef4444' },
  ];

  if (loading) {
    return (
      <Grid container spacing={3}>
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <Grid item xs={12} sm={6} md={4} key={i}>
            <Paper sx={{ p: 3 }}><Skeleton variant="text" width="60%" /><Skeleton variant="text" width="40%" height={40} /></Paper>
          </Grid>
        ))}
      </Grid>
    );
  }

  return (
    <Box>
      <Typography variant="h5" sx={{ mb: 3 }}>OSCM Dashboard</Typography>

      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={4}>
          <DashboardCard title="Daily Waste Intake" value={`${stats.dailyIntake} kg`} icon={<Delete />} color="#0d9488" />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <DashboardCard title="Monthly Waste Intake" value={`${stats.monthlyIntake} kg`} icon={<Recycling />} color="#3b82f6" />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <DashboardCard title="Active Batches" value={stats.activeBatches} icon={<Assessment />} color="#f59e0b" />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <DashboardCard title="Completed Batches" value={stats.completedBatches} icon={<Assessment />} color="#10b981" />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <DashboardCard title="Inventory Items" value={stats.inventoryItems} icon={<Inventory />} color="#8b5cf6" />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <DashboardCard title="Warehouse Zones" value={stats.warehouseZones} icon={<Warehouse />} color="#f97316" />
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
        <Grid item xs={12} sm={6} md={4}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>Material Breakdown</Typography>
            <ResponsiveContainer width="100%" height={280}>
              <RechartsPie>
                <Pie data={materialBreakdown} cx="50%" cy="50%" outerRadius={90} dataKey="value" label={({ name, percent }) => `${(percent * 100).toFixed(0)}%`}>
                  {materialBreakdown.map((entry, i) => (
                    <Cell key={entry.name} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </RechartsPie>
            </ResponsiveContainer>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>Daily Intake Trend (14 days)</Typography>
            <ResponsiveContainer width="100%" height={280}>
              <RechartsBar data={dailyIntakeTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="date" tick={{ fontSize: 10 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip formatter={(v) => `${v} kg`} />
                <Bar dataKey="kg" fill="#0d9488" radius={[4, 4, 0, 0]} />
              </RechartsBar>
            </ResponsiveContainer>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>Inventory Levels</Typography>
            <ResponsiveContainer width="100%" height={280}>
              <RechartsBar data={inventoryLevels} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis type="number" tick={{ fontSize: 11 }} />
                <YAxis dataKey="name" type="category" tick={{ fontSize: 11 }} />
                <Tooltip />
                <Legend />
                <Bar dataKey="current" name="Current" fill="#0d9488" radius={[0, 4, 4, 0]} />
                <Bar dataKey="max" name="Max Capacity" fill="#e2e8f0" radius={[0, 4, 4, 0]} />
              </RechartsBar>
            </ResponsiveContainer>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>Warehouse Stock</Typography>
            <ResponsiveContainer width="100%" height={280}>
              <RechartsBar data={warehouseStock}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="zone" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Legend />
                <Bar dataKey="used" name="Used" stackId="a" fill="#0d9488" />
                <Bar dataKey="available" name="Available" stackId="a" fill="#e2e8f0" />
              </RechartsBar>
            </ResponsiveContainer>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>Classification Summary (7 days)</Typography>
            <ResponsiveContainer width="100%" height={280}>
              <RechartsPie>
                <Pie data={classificationSummary} cx="50%" cy="50%" innerRadius={50} outerRadius={90} dataKey="value" label={({ name, percent }) => `${(percent * 100).toFixed(0)}%`} paddingAngle={3}>
                  {classificationSummary.map((entry, i) => (
                    <Cell key={entry.name} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </RechartsPie>
            </ResponsiveContainer>
          </Paper>
        </Grid>
      </Grid>

      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" sx={{ mb: 2 }}>Recent Batches</Typography>
        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>Batch ID</TableCell>
                <TableCell>Customer</TableCell>
                <TableCell align="right">Weight (kg)</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Date</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {batches.length === 0 ? (
                <TableRow><TableCell colSpan={5} align="center">No recent batches</TableCell></TableRow>
              ) : batches.map((batch) => (
                <TableRow
                  key={batch._id || batch.id}
                  hover
                  sx={{ cursor: 'pointer' }}
                  onClick={() => navigate(`/oscm/collection?id=${batch._id || batch.id}`)}
                >
                  <TableCell sx={{ fontFamily: 'monospace', fontSize: '0.8125rem' }}>
                    {(batch._id || batch.id || '').slice(-8).toUpperCase()}
                  </TableCell>
                  <TableCell>{batch.customerName || batch.customer?.name || batch.customer || '-'}</TableCell>
                  <TableCell align="right">{batch.weight || batch.totalWeight || 0}</TableCell>
                  <TableCell><StatusBadge status={batch.status} /></TableCell>
                  <TableCell>{formatDate(batch.collectionDate || batch.createdAt)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Box>
  );
};

export default OSCMDashboard;
