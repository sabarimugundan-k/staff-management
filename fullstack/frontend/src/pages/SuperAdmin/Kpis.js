import React, { useState, useEffect, useCallback } from 'react';
import {
  Box,
  Typography,
  Button,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Grid,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  IconButton,
  Tooltip,
  CircularProgress,
  LinearProgress,
} from '@mui/material';
import {
  Add,
  Calculate,
  Refresh,
  TrendingUp,
  Assignment,
} from '@mui/icons-material';
import { useSnackbar } from 'notistack';
import kpiService from '../../services/kpiService';
import userService from '../../services/userService';
import DashboardCard from '../../components/DashboardCard';

const kpiTypes = [
  'lead_conversion_rate',
  'revenue_target',
  'waste_processed',
  'compliance_score',
  'employee_satisfaction',
  'collection_efficiency',
  'refurbishment_rate',
  'customer_satisfaction',
];

const KpiManagement = () => {
  const { enqueueSnackbar } = useSnackbar();
  const [kpis, setKpis] = useState([]);
  const [overview, setOverview] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [calculating, setCalculating] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [departmentFilter, setDepartmentFilter] = useState('');
  const [periodFilter, setPeriodFilter] = useState('');
  const [formData, setFormData] = useState({
    userId: '',
    period: '',
    targets: {},
  });

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const params = {};
      if (departmentFilter) params.department = departmentFilter;
      if (periodFilter) params.period = periodFilter;

      const [kpiRes, userRes] = await Promise.allSettled([
        kpiService.getKpis(params),
        userService.getUsers({ limit: 100 }),
      ]);

      const kpiData = kpiRes.value?.data?.data?.kpis || kpiRes.value?.data?.kpis || kpiRes.value?.data?.data || [];
      setKpis(Array.isArray(kpiData) ? kpiData : []);

      const overviewData = kpiRes.value?.data?.data?.overview || kpiRes.value?.data?.overview || null;
      setOverview(overviewData);

      const usersData = userRes.value?.data?.data?.users || userRes.value?.data?.users || userRes.value?.data?.data || [];
      setUsers(Array.isArray(usersData) ? usersData : []);

      if (!overviewData) {
        const allKpis = Array.isArray(kpiData) ? kpiData : [];
        const scores = allKpis.filter(k => k.score != null).map(k => k.score);
        setOverview({
          totalKpis: allKpis.length,
          avgScore: scores.length ? (scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(1) : 0,
          departmentBreakdown: {},
        });
      }
    } catch {
      enqueueSnackbar('Failed to load KPI data', { variant: 'error' });
    } finally {
      setLoading(false);
    }
  }, [departmentFilter, periodFilter, enqueueSnackbar]);

  useEffect(() => { fetchData(); }, [fetchData]);

  const handleCalculate = async () => {
    setCalculating(true);
    try {
      await kpiService.calculateKpi();
      enqueueSnackbar('KPI calculation triggered successfully', { variant: 'success' });
      fetchData();
    } catch {
      enqueueSnackbar('Failed to calculate KPIs', { variant: 'error' });
    } finally {
      setCalculating(false);
    }
  };

  const openCreateDialog = () => {
    setFormData({ userId: '', period: '', targets: {} });
    setDialogOpen(true);
  };

  const handleFormChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleTargetChange = (type) => (e) => {
    setFormData((prev) => ({
      ...prev,
      targets: { ...prev.targets, [type]: Number(e.target.value) },
    }));
  };

  const handleCreateKpi = async () => {
    if (!formData.userId || !formData.period) {
      enqueueSnackbar('Please select user and period', { variant: 'warning' });
      return;
    }
    setSubmitting(true);
    try {
      await kpiService.createKpi(formData);
      enqueueSnackbar('KPI created successfully', { variant: 'success' });
      setDialogOpen(false);
      fetchData();
    } catch (err) {
      enqueueSnackbar(err.response?.data?.message || 'Failed to create KPI', { variant: 'error' });
    } finally {
      setSubmitting(false);
    }
  };

  const getScoreColor = (score) => {
    if (score >= 80) return 'success';
    if (score >= 60) return 'warning';
    return 'error';
  };

  const getUserName = (userId) => {
    const u = users.find((u) => u._id === userId || u.id === userId);
    return u ? u.name : userId;
  };

  if (loading) return <CircularProgress sx={{ display: 'block', mx: 'auto', my: 4 }} />;

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h5">KPI Management</Typography>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button variant="outlined" startIcon={<Refresh />} onClick={() => fetchData()}>Refresh</Button>
          <Button
            variant="outlined"
            color="warning"
            startIcon={calculating ? <CircularProgress size={18} /> : <Calculate />}
            onClick={handleCalculate}
            disabled={calculating}
          >
            Calculate KPIs
          </Button>
          <Button variant="contained" startIcon={<Add />} onClick={openCreateDialog}>
            Create KPI
          </Button>
        </Box>
      </Box>

      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <DashboardCard title="Total KPIs" value={overview?.totalKpis || 0} icon={<Assignment />} color="#0d9488" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <DashboardCard title="Average Score" value={`${overview?.avgScore || 0}%`} icon={<TrendingUp />} color="#3b82f6" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <DashboardCard
            title="Departments"
            value={Object.keys(overview?.departmentBreakdown || {}).length || '-'}
            icon={<Assignment />}
            color="#8b5cf6"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <DashboardCard
            title="This Period"
            value={periodFilter || 'All'}
            icon={<Assignment />}
            color="#f59e0b"
          />
        </Grid>
      </Grid>

      <Paper sx={{ p: 2, mb: 3 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} sm={6} md={3}>
            <FormControl fullWidth size="small">
              <InputLabel>Department</InputLabel>
              <Select value={departmentFilter} label="Department" onChange={(e) => setDepartmentFilter(e.target.value)}>
                <MenuItem value="">All Departments</MenuItem>
                <MenuItem value="HR">HR</MenuItem>
                <MenuItem value="BD">Business Development</MenuItem>
                <MenuItem value="COMPLIANCE">Compliance</MenuItem>
                <MenuItem value="ACCOUNTS">Accounts</MenuItem>
                <MenuItem value="OSCM">OSCM</MenuItem>
                <MenuItem value="REFURB">Refurbishment</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <TextField
              fullWidth
              size="small"
              label="Period (e.g. 2024-01)"
              value={periodFilter}
              onChange={(e) => setPeriodFilter(e.target.value)}
              placeholder="YYYY-MM"
            />
          </Grid>
        </Grid>
      </Paper>

      <Paper>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>User</TableCell>
                <TableCell>Period</TableCell>
                <TableCell>Targets</TableCell>
                <TableCell>Achievements</TableCell>
                <TableCell>Score</TableCell>
                <TableCell>Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {kpis.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} align="center" sx={{ py: 4 }}>
                    <Typography color="text.secondary">No KPIs found</Typography>
                  </TableCell>
                </TableRow>
              ) : (
                kpis.map((kpi) => (
                  <TableRow key={kpi._id || kpi.id}>
                    <TableCell sx={{ fontWeight: 500 }}>{getUserName(kpi.userId || kpi.user)}</TableCell>
                    <TableCell>{kpi.period}</TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
                        {kpi.targets && Object.entries(kpi.targets).map(([key, val]) => (
                          <Chip key={key} label={`${key.replace(/_/g, ' ')}: ${val}`} size="small" variant="outlined" />
                        ))}
                        {!kpi.targets && <Typography variant="caption" color="text.secondary">N/A</Typography>}
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
                        {kpi.achievements && Object.entries(kpi.achievements).map(([key, val]) => (
                          <Chip key={key} label={`${key.replace(/_/g, ' ')}: ${val}`} size="small" variant="outlined" color="primary" />
                        ))}
                        {!kpi.achievements && <Typography variant="caption" color="text.secondary">N/A</Typography>}
                      </Box>
                    </TableCell>
                    <TableCell>
                      {kpi.score != null ? (
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Typography variant="body2" fontWeight={600} color={kpi.score >= 80 ? 'success.main' : kpi.score >= 60 ? 'warning.main' : 'error.main'}>
                            {kpi.score}%
                          </Typography>
                          <LinearProgress
                            variant="determinate"
                            value={kpi.score}
                            color={getScoreColor(kpi.score)}
                            sx={{ width: 60, borderRadius: 1, height: 6 }}
                          />
                        </Box>
                      ) : (
                        <Typography variant="caption" color="text.secondary">Not calculated</Typography>
                      )}
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={kpi.status || 'pending'}
                        size="small"
                        color={kpi.status === 'completed' ? 'success' : kpi.status === 'active' ? 'info' : 'default'}
                      />
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Create KPI</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 0.5 }}>
            <Grid item xs={12}>
              <FormControl fullWidth>
                <InputLabel>Select User</InputLabel>
                <Select value={formData.userId} label="Select User" onChange={handleFormChange('userId')}>
                  {users.map((u) => (
                    <MenuItem key={u._id || u.id} value={u._id || u.id}>{u.name} ({u.email})</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12}>
              <TextField fullWidth label="Period (YYYY-MM)" value={formData.period} onChange={handleFormChange('period')} placeholder="e.g. 2024-01" />
            </Grid>
            <Grid item xs={12}>
              <Typography variant="subtitle2" sx={{ mb: 1 }}>Targets</Typography>
            </Grid>
            {kpiTypes.map((type) => (
              <Grid item xs={12} sm={6} key={type}>
                <TextField
                  fullWidth
                  size="small"
                  label={type.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())}
                  type="number"
                  value={formData.targets[type] || ''}
                  onChange={handleTargetChange(type)}
                />
              </Grid>
            ))}
          </Grid>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleCreateKpi} disabled={submitting} startIcon={submitting ? <CircularProgress size={18} /> : null}>
            Create KPI
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default KpiManagement;
