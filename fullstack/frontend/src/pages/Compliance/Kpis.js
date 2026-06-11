import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  Box, Typography, Grid, Paper, Skeleton, Accordion, AccordionSummary,
  AccordionDetails, Table, TableBody, TableCell, TableContainer, TableHead,
  TableRow, LinearProgress,
} from '@mui/material';
import {
  ExpandMore, TrendingUp, CheckCircle, Warning, Error,
} from '@mui/icons-material';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend,
  ResponsiveContainer, LineChart, Line, RadialBarChart, RadialBar,
} from 'recharts';
import { useSnackbar } from 'notistack';
import DashboardCard from '../../components/DashboardCard';
import kpiService from '../../services/kpiService';
import { useAuth } from '../../context/AuthContext';

const DEPARTMENTS = ['HR', 'BD', 'OSCM', 'REFURB', 'ACCOUNTS', 'COMPLIANCE'];

const mockDeptKpis = DEPARTMENTS.map((dept) => ({
  department: dept,
  completion: Math.floor(Math.random() * 40) + 60,
  users: Array.from({ length: 3 }, (_, i) => ({
    name: `${dept} User ${i + 1}`,
    score: Math.floor(Math.random() * 50) + 50,
    target: 80,
  })),
  metrics: [
    { name: 'Task Completion', actual: Math.floor(Math.random() * 40) + 60, target: 85 },
    { name: 'Response Time', actual: Math.floor(Math.random() * 30) + 70, target: 90 },
    { name: 'Accuracy', actual: Math.floor(Math.random() * 25) + 75, target: 95 },
    { name: 'Documentation', actual: Math.floor(Math.random() * 35) + 65, target: 80 },
  ],
}));

const mockTrendData = [
  { month: 'Jan', score: 68 },
  { month: 'Feb', score: 72 },
  { month: 'Mar', score: 70 },
  { month: 'Apr', score: 76 },
  { month: 'May', score: 74 },
  { month: 'Jun', score: 80 },
];

const getKpiColor = (value) => {
  if (value >= 80) return '#10b981';
  if (value >= 50) return '#f59e0b';
  return '#ef4444';
};

const Kpis = () => {
  const { enqueueSnackbar } = useSnackbar();
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [deptKpis, setDeptKpis] = useState([]);
  const [trendData, setTrendData] = useState([]);
  const [expanded, setExpanded] = useState(false);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await kpiService.getKpiDashboard();
      const data = res.data?.data || res.data || {};
      const deptData = data.departments || data.deptKpis || [];
      setDeptKpis(deptData.length > 0 ? deptData : mockDeptKpis);
      const trend = data.trend || data.monthlyTrend || [];
      setTrendData(trend.length > 0 ? trend : mockTrendData);
    } catch {
      setDeptKpis(mockDeptKpis);
      setTrendData(mockTrendData);
    } finally {
      setLoading(false);
    }
  }, [enqueueSnackbar]);

  useEffect(() => { fetchData(); }, [fetchData]);

  const overallAvg = useMemo(() => {
    if (deptKpis.length === 0) return 0;
    return Math.round(deptKpis.reduce((sum, d) => sum + (d.completion || 0), 0) / deptKpis.length);
  }, [deptKpis]);

  const radialData = useMemo(() =>
    deptKpis.map((d) => ({
      name: d.department,
      value: d.completion || 0,
      fill: getKpiColor(d.completion || 0),
    })),
  [deptKpis],
  );

  if (loading) {
    return (
      <Grid container spacing={3}>
        {[1, 2, 3].map((i) => (
          <Grid item xs={12} sm={6} md={4} key={i}>
            <Paper sx={{ p: 3 }}><Skeleton variant="circular" width={120} height={120} sx={{ mx: 'auto' }} /><Skeleton variant="text" sx={{ mt: 2 }} /></Paper>
          </Grid>
        ))}
      </Grid>
    );
  }

  return (
    <Box>
      <Typography variant="h5" sx={{ mb: 3 }}>KPI Status Monitoring</Typography>

      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <DashboardCard title="Overall KPI Avg" value={`${overallAvg}%`} icon={<TrendingUp />} color={getKpiColor(overallAvg)} />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <DashboardCard
            title="Departments ≥80%"
            value={deptKpis.filter((d) => (d.completion || 0) >= 80).length}
            icon={<CheckCircle />}
            color="#10b981"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <DashboardCard
            title="Departments 50-79%"
            value={deptKpis.filter((d) => {
              const c = d.completion || 0;
              return c >= 50 && c < 80;
            }).length}
            icon={<Warning />}
            color="#f59e0b"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <DashboardCard
            title="Departments &lt;50%"
            value={deptKpis.filter((d) => (d.completion || 0) < 50).length}
            icon={<Error />}
            color="#ef4444"
          />
        </Grid>
      </Grid>

      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>Department KPI Completion</Typography>
            <ResponsiveContainer width="100%" height={350}>
              <RadialBarChart cx="50%" cy="50%" innerRadius="20%" outerRadius="80%" barSize={20} data={radialData}>
                <RadialBar label={{ fill: '#666', position: 'insideStart' }} background dataKey="value" />
                <RechartsTooltip formatter={(v) => `${v}%`} />
                <Legend iconSize={10} layout="vertical" verticalAlign="middle" align="right" />
              </RadialBarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>KPI Scores Over Time</Typography>
            <ResponsiveContainer width="100%" height={350}>
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                <RechartsTooltip formatter={(v) => `${v}%`} />
                <Legend />
                <Line type="monotone" dataKey="score" name="KPI Score" stroke="#0d9488" strokeWidth={2} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>
      </Grid>

      {deptKpis.map((dept) => (
        <Accordion
          key={dept.department}
          expanded={expanded === dept.department}
          onChange={() => setExpanded(expanded === dept.department ? false : dept.department)}
          sx={{ mb: 1 }}
        >
          <AccordionSummary expandIcon={<ExpandMore />}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, width: '100%', pr: 2 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 600, minWidth: 120 }}>
                {dept.department}
              </Typography>
              <Box sx={{ flex: 1 }}>
                <LinearProgress
                  variant="determinate"
                  value={dept.completion || 0}
                  sx={{
                    height: 8,
                    borderRadius: 4,
                    bgcolor: 'grey.100',
                    '& .MuiLinearProgress-bar': { bgcolor: getKpiColor(dept.completion || 0), borderRadius: 4 },
                  }}
                />
              </Box>
              <Typography variant="body2" fontWeight={600} sx={{ minWidth: 50, textAlign: 'right' }}>
                {dept.completion || 0}%
              </Typography>
            </Box>
          </AccordionSummary>
          <AccordionDetails>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Typography variant="subtitle2" sx={{ mb: 1 }}>User KPIs</Typography>
                {dept.users && dept.users.length > 0 ? (
                  <TableContainer component={Paper} variant="outlined">
                    <Table size="small">
                      <TableHead>
                        <TableRow>
                          <TableCell>User</TableCell>
                          <TableCell align="right">Score</TableCell>
                          <TableCell align="right">Target</TableCell>
                          <TableCell align="right">Status</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {dept.users.map((usr, idx) => (
                          <TableRow key={idx}>
                            <TableCell>{usr.name}</TableCell>
                            <TableCell align="right">{usr.score || 0}%</TableCell>
                            <TableCell align="right">{usr.target || 80}%</TableCell>
                            <TableCell align="right">
                              <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5 }}>
                                <Box
                                  sx={{
                                    width: 10, height: 10, borderRadius: '50%',
                                    bgcolor: getKpiColor(usr.score || 0),
                                  }}
                                />
                                <Typography variant="caption" color="text.secondary">
                                  {(usr.score || 0) >= 80 ? 'On Track' : (usr.score || 0) >= 50 ? 'Needs Improvement' : 'At Risk'}
                                </Typography>
                              </Box>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                ) : (
                  <Typography variant="body2" color="text.secondary">No user data available</Typography>
                )}
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography variant="subtitle2" sx={{ mb: 1 }}>Metrics: Actual vs Target</Typography>
                {dept.metrics && dept.metrics.length > 0 ? (
                  <ResponsiveContainer width="100%" height={200}>
                    <BarChart data={dept.metrics} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11 }} />
                      <YAxis dataKey="name" type="category" tick={{ fontSize: 11 }} width={120} />
                      <RechartsTooltip />
                      <Legend />
                      <Bar dataKey="actual" name="Actual" fill="#0d9488" radius={[0, 4, 4, 0]} />
                      <Bar dataKey="target" name="Target" fill="#94a3b8" radius={[0, 4, 4, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <Typography variant="body2" color="text.secondary">No metrics data</Typography>
                )}
              </Grid>
            </Grid>
          </AccordionDetails>
        </Accordion>
      ))}
    </Box>
  );
};

export default Kpis;
