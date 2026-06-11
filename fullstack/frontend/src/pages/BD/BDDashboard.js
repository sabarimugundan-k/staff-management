import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box, Grid, Typography, Paper, Button, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Skeleton, Chip,
} from '@mui/material';
import {
  People, Tour, Send, CheckCircle, TrendingUp, PieChart, Add, Timeline,
} from '@mui/icons-material';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer, PieChart as RechartsPie, Pie, Cell,
  LineChart, Line,
} from 'recharts';
import { useSnackbar } from 'notistack';
import { useAuth } from '../../context/AuthContext';
import DashboardCard from '../../components/DashboardCard';
import StatusBadge from '../../components/StatusBadge';
import leadService from '../../services/leadService';
import kpiService from '../../services/kpiService';

const PIE_COLORS = ['#0d9488', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6', '#10b981', '#f97316'];

const PIPELINE_STAGES = ['Lead', 'Contacted', 'Site Visit', 'Assessment', 'Proposal', 'Deal Closed'];

const mockSources = ['Website', 'Referral', 'Social Media', 'Direct', 'Other'];

const BDDashboard = () => {
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [leads, setLeads] = useState([]);
  const [kpiData, setKpiData] = useState(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const [leadRes, kpiRes] = await Promise.allSettled([
        leadService.getLeads({ assignedTo: user?._id }),
        kpiService.getKpiDashboard(),
      ]);
      const leadsData = leadRes.value?.data?.data || leadRes.value?.data?.leads || leadRes.value?.data || [];
      setLeads(Array.isArray(leadsData) ? leadsData : []);
      const kpiDash = kpiRes.value?.data?.data || kpiRes.value?.data || {};
      setKpiData(kpiDash);
    } catch {
      enqueueSnackbar('Failed to load dashboard data', { variant: 'error' });
    } finally {
      setLoading(false);
    }
  }, [enqueueSnackbar, user?._id]);

  useEffect(() => { fetchData(); }, [fetchData]);

  const stats = useMemo(() => {
    const total = leads.length;
    const siteVisits = leads.filter((l) =>
      ['Site Visit', 'Assessment', 'Proposal', 'Deal Closed'].includes(l.status)
    ).length;
    const proposalsSent = leads.filter((l) =>
      ['Proposal', 'Deal Closed'].includes(l.status)
    ).length;
    const dealsClosed = leads.filter((l) => l.status === 'Deal Closed').length;
    const conversionRate = total > 0 ? ((dealsClosed / total) * 100).toFixed(1) : '0.0';
    const kpiProgress = kpiData?.averageScore || kpiData?.avgScore || 0;
    return { total, siteVisits, proposalsSent, dealsClosed, conversionRate, kpiProgress };
  }, [leads, kpiData]);

  const pipelineFunnel = useMemo(() =>
    PIPELINE_STAGES.map((stage) => ({
      name: stage,
      count: stage === 'Lead' ? leads.filter((l) => l.status === 'Lead').length
        : stage === 'Contacted' ? leads.filter((l) => l.status === 'Contacted').length
        : stage === 'Site Visit' ? leads.filter((l) => l.status === 'Site Visit').length
        : stage === 'Assessment' ? leads.filter((l) => l.status === 'Assessment').length
        : stage === 'Proposal' ? leads.filter((l) => l.status === 'Proposal').length
        : leads.filter((l) => l.status === 'Deal Closed').length,
    })), [leads]);

  const leadSources = useMemo(() => {
    const sourceCounts = {};
    leads.forEach((l) => {
      const src = l.source || 'Other';
      sourceCounts[src] = (sourceCounts[src] || 0) + 1;
    });
    const totalSources = Object.values(sourceCounts).reduce((a, b) => a + b, 0);
    return totalSources > 0
      ? Object.entries(sourceCounts).map(([name, value]) => ({ name, value }))
      : mockSources.map((name) => ({ name, value: 0 }));
  }, [leads]);

  const monthlyTrend = useMemo(() => {
    const monthMap = {};
    leads.forEach((l) => {
      const d = l.createdAt ? new Date(l.createdAt) : new Date();
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      monthMap[key] = (monthMap[key] || 0) + 1;
    });
    return Object.entries(monthMap)
      .sort(([a], [b]) => a.localeCompare(b))
      .slice(-6)
      .map(([month, count]) => ({ month, count }));
  }, [leads]);

  const recentLeads = useMemo(() => leads.slice(-5).reverse(), [leads]);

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
      <Typography variant="h5" sx={{ mb: 3 }}>BD Dashboard</Typography>

      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={4}>
          <DashboardCard title="My Leads" value={stats.total} icon={<People />} color="#0d9488" />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <DashboardCard title="Site Visits Completed" value={stats.siteVisits} icon={<Tour />} color="#3b82f6" />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <DashboardCard title="Proposals Sent" value={stats.proposalsSent} icon={<Send />} color="#8b5cf6" />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <DashboardCard title="Deals Closed" value={stats.dealsClosed} icon={<CheckCircle />} color="#10b981" />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <DashboardCard title="Conversion Rate" value={`${stats.conversionRate}%`} icon={<TrendingUp />} color="#f59e0b" />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <DashboardCard title="KPI Progress" value={`${stats.kpiProgress}%`} icon={<PieChart />} color="#ef4444" />
        </Grid>
      </Grid>

      <Box sx={{ mb: 3 }}>
        <Button variant="contained" startIcon={<Add />} onClick={() => navigate('/bd/leads?action=new')}>
          + New Lead
        </Button>
      </Box>

      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>Pipeline Funnel</Typography>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={pipelineFunnel} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis type="number" />
                <YAxis dataKey="name" type="category" tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="count" fill="#0d9488" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>Lead Source Distribution</Typography>
            <ResponsiveContainer width="100%" height={300}>
              <RechartsPie>
                <Pie
                  data={leadSources}
                  cx="50%" cy="50%" outerRadius={90}
                  dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {leadSources.map((entry, i) => (
                    <Cell key={entry.name} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </RechartsPie>
            </ResponsiveContainer>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>Monthly Trend</Typography>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyTrend.length > 0 ? monthlyTrend : [{ month: 'No data', count: 0 }]}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} allowDecimals={false} />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="count" name="Leads" stroke="#0d9488" strokeWidth={2} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>
      </Grid>

      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" sx={{ mb: 2 }}>Recent Leads</Typography>
        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>Customer</TableCell>
                <TableCell>Company</TableCell>
                <TableCell>Source</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Created</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {recentLeads.length === 0 ? (
                <TableRow><TableCell colSpan={5} align="center">No leads found</TableCell></TableRow>
              ) : recentLeads.map((lead) => (
                <TableRow
                  key={lead._id || lead.id}
                  hover
                  sx={{ cursor: 'pointer' }}
                  onClick={() => navigate(`/bd/leads?id=${lead._id || lead.id}`)}
                >
                  <TableCell>{lead.customerName || lead.customer?.name || '-'}</TableCell>
                  <TableCell>{lead.company || '-'}</TableCell>
                  <TableCell>{lead.source || '-'}</TableCell>
                  <TableCell><StatusBadge status={lead.status} /></TableCell>
                  <TableCell>{lead.createdAt ? new Date(lead.createdAt).toLocaleDateString() : '-'}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Box>
  );
};

export default BDDashboard;
