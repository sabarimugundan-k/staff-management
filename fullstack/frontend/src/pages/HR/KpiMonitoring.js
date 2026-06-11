import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  Box, Grid, Typography, Paper, Button, Select, MenuItem, InputLabel,
  FormControl, Table, TableBody, TableCell, TableContainer, TableHead,
  TableRow, TablePagination, TextField, Skeleton, Chip, LinearProgress, Card,
  CardContent,
} from '@mui/material';
import { Refresh, TrendingUp, TrendingDown } from '@mui/icons-material';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip,
  ResponsiveContainer, Legend,
} from 'recharts';
import { useSnackbar } from 'notistack';
import DashboardCard from '../../components/DashboardCard';
import StatusBadge from '../../components/StatusBadge';
import userService from '../../services/userService';
import kpiService from '../../services/kpiService';

const DEPARTMENTS = ['BD', 'HR', 'COMPLIANCE', 'ACCOUNTS', 'OSCM', 'REFURB'];
const PERIODS = ['Q1 2025', 'Q2 2025', 'Q3 2025', 'Q4 2025', 'Q1 2026', 'Q2 2026'];

const KpiMonitoring = () => {
  const { enqueueSnackbar } = useSnackbar();
  const [users, setUsers] = useState([]);
  const [kpis, setKpis] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [deptFilter, setDeptFilter] = useState('');
  const [periodFilter, setPeriodFilter] = useState('');

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const [userRes, kpiRes] = await Promise.allSettled([
        userService.getUsers(),
        kpiService.getKpis(),
      ]);
      const usersData = userRes.value?.data?.data || userRes.value?.data?.users || userRes.value?.data || [];
      setUsers(Array.isArray(usersData) ? usersData : []);
      const kpiData = kpiRes.value?.data?.data || kpiRes.value?.data?.kpis || kpiRes.value?.data || [];
      setKpis(Array.isArray(kpiData) ? kpiData : []);
    } catch {
      enqueueSnackbar('Failed to load KPI data', { variant: 'error' });
    } finally {
      setLoading(false);
    }
  }, [enqueueSnackbar]);

  useEffect(() => { fetchData(); }, [fetchData]);

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      await kpiService.calculateKpi();
      enqueueSnackbar('KPIs recalculated successfully', { variant: 'success' });
      fetchData();
    } catch {
      enqueueSnackbar('Failed to recalculate KPIs', { variant: 'error' });
    } finally {
      setRefreshing(false);
    }
  };

  const summary = useMemo(() => {
    const allKpis = kpis;
    const total = allKpis.length;
    const scores = allKpis.map((k) => k.score || 0);
    const avgScore = total > 0 ? (scores.reduce((a, b) => a + b, 0) / total).toFixed(1) : 0;
    const aboveTarget = allKpis.filter((k) => (k.score || 0) >= (k.target || 80)).length;
    const belowTarget = allKpis.filter((k) => (k.score || 0) < (k.target || 80)).length;
    const abovePct = total > 0 ? ((aboveTarget / total) * 100).toFixed(1) : 0;
    const belowPct = total > 0 ? ((belowTarget / total) * 100).toFixed(1) : 0;
    return { total, avgScore: Number(avgScore), aboveTarget, abovePct: Number(abovePct), belowTarget, belowPct: Number(belowPct) };
  }, [kpis]);

  const userKpiMap = useMemo(() => {
    const map = {};
    kpis.forEach((k) => {
      const userId = k.user?._id || k.user || k.userId;
      if (!map[userId]) map[userId] = [];
      map[userId].push(k);
    });
    return map;
  }, [kpis]);

  const filteredUsers = useMemo(() => {
    let list = users;
    if (deptFilter) list = list.filter((u) => (u.department || u.departmentCode) === deptFilter);
    return list;
  }, [users, deptFilter]);

  const kpiTrend = useMemo(() => {
    if (kpis.length === 0) return [];
    const filtered = deptFilter
      ? kpis.filter((k) => {
          const u = users.find((x) => (x._id || x.id) === (k.user?._id || k.user || k.userId));
          return u && (u.department || u.departmentCode) === deptFilter;
        })
      : kpis;
    const periodMap = {};
    filtered.forEach((k) => {
      const period = k.period || k.periodName || 'Unknown';
      if (!periodMap[period]) periodMap[period] = { total: 0, count: 0 };
      periodMap[period].total += k.score || 0;
      periodMap[period].count += 1;
    });
    return Object.entries(periodMap)
      .map(([period, data]) => ({
        period,
        score: data.count > 0 ? (data.total / data.count).toFixed(1) : 0,
      }))
      .sort((a, b) => a.period.localeCompare(b.period));
  }, [kpis, users, deptFilter]);

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h5">KPI Monitoring</Typography>
        <Button
          variant="contained"
          startIcon={<Refresh />}
          onClick={handleRefresh}
          disabled={refreshing}
        >
          {refreshing ? 'Refreshing...' : 'Refresh KPIs'}
        </Button>
      </Box>

      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <DashboardCard title="Total KPIs" value={summary.total} icon={<TrendingUp />} color="#0d9488" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <DashboardCard title="Avg Score" value={`${summary.avgScore}%`} icon={<TrendingUp />} color="#3b82f6" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <DashboardCard title="Above Target %" value={`${summary.abovePct}%`} icon={<TrendingUp />} color="#10b981" trend="up" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <DashboardCard title="Below Target %" value={`${summary.belowPct}%`} icon={<TrendingDown />} color="#ef4444" trend="down" />
        </Grid>
      </Grid>

      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>KPI Trend{deptFilter ? ` - ${deptFilter}` : ' (All Departments)'}</Typography>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={kpiTrend.length > 0 ? kpiTrend : [{ period: 'No data', score: 0 }]}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="period" tick={{ fontSize: 11 }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                <RechartsTooltip />
                <Legend />
                <Line type="monotone" dataKey="score" name="Avg Score" stroke="#0d9488" strokeWidth={2} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>
        <Grid item xs={12} md={3}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>Above vs Below Target</Typography>
            <Box sx={{ textAlign: 'center', py: 4 }}>
              <Typography variant="h3" color="success.main" fontWeight={700}>{summary.aboveTarget}</Typography>
              <Typography variant="body2" color="text.secondary">Above Target</Typography>
              <Typography variant="h3" color="error.main" fontWeight={700} sx={{ mt: 2 }}>{summary.belowTarget}</Typography>
              <Typography variant="body2" color="text.secondary">Below Target</Typography>
            </Box>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>Filters</Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <FormControl fullWidth size="small">
                <InputLabel>Department</InputLabel>
                <Select value={deptFilter} label="Department" onChange={(e) => setDeptFilter(e.target.value)}>
                  <MenuItem value="">All</MenuItem>
                  {DEPARTMENTS.map((d) => <MenuItem key={d} value={d}>{d}</MenuItem>)}
                </Select>
              </FormControl>
              <FormControl fullWidth size="small">
                <InputLabel>Period</InputLabel>
                <Select value={periodFilter} label="Period" onChange={(e) => setPeriodFilter(e.target.value)}>
                  <MenuItem value="">All</MenuItem>
                  {PERIODS.map((p) => <MenuItem key={p} value={p}>{p}</MenuItem>)}
                </Select>
              </FormControl>
            </Box>
          </Paper>
        </Grid>
      </Grid>

      <Paper sx={{ p: 2 }}>
        <Typography variant="h6" sx={{ mb: 2 }}>Employee KPI Details</Typography>
        {loading ? (
          <Box sx={{ p: 3 }}>{[1, 2, 3].map((i) => <Skeleton key={i} variant="text" sx={{ mb: 1 }} />)}</Box>
        ) : (
          <TableContainer>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell>Employee</TableCell>
                  <TableCell>Department</TableCell>
                  <TableCell>Period</TableCell>
                  <TableCell>Target</TableCell>
                  <TableCell>Achievement</TableCell>
                  <TableCell>Score</TableCell>
                  <TableCell>Progress</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredUsers.length === 0 ? (
                  <TableRow><TableCell colSpan={7} align="center">No data found</TableCell></TableRow>
                ) : filteredUsers.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((u) => {
                  const uid = u._id || u.id;
                  const userKpis = userKpiMap[uid] || [];
                  const latestKpi = userKpis.length > 0 ? userKpis[userKpis.length - 1] : null;
                  const name = u.name || `${u.firstName || ''} ${u.lastName || ''}`.trim() || 'Unknown';
                  return (
                    <TableRow key={uid}>
                      <TableCell>{name}</TableCell>
                      <TableCell>{u.department || u.departmentCode || '-'}</TableCell>
                      <TableCell>{latestKpi?.period || latestKpi?.periodName || (userKpis.length > 0 ? 'Active' : 'No KPI')}</TableCell>
                      <TableCell>{latestKpi?.target ?? '-'}</TableCell>
                      <TableCell>{latestKpi?.achievement ?? latestKpi?.achieved ?? '-'}</TableCell>
                      <TableCell>
                        {latestKpi ? (
                          <Chip
                            label={`${latestKpi.score || 0}%`}
                            size="small"
                            color={(latestKpi.score || 0) >= 80 ? 'success' : (latestKpi.score || 0) >= 50 ? 'warning' : 'error'}
                          />
                        ) : '-'}
                      </TableCell>
                      <TableCell sx={{ minWidth: 150 }}>
                        {latestKpi ? (
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <LinearProgress
                              variant="determinate"
                              value={latestKpi.score || 0}
                              sx={{ flex: 1, height: 8, borderRadius: 4 }}
                            />
                            <Typography variant="caption">{latestKpi.score || 0}%</Typography>
                          </Box>
                        ) : '-'}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </TableContainer>
        )}
        <TablePagination
          component="div"
          count={filteredUsers.length}
          page={page}
          onPageChange={(e, p) => setPage(p)}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={(e) => { setRowsPerPage(parseInt(e.target.value, 10)); setPage(0); }}
          rowsPerPageOptions={[5, 10, 25, 50]}
        />
      </Paper>
    </Box>
  );
};

export default KpiMonitoring;
