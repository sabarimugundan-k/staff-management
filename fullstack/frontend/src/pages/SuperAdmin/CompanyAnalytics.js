import React, { useState, useEffect, useCallback } from 'react';
import {
  Box,
  Typography,
  Grid,
  Paper,
  CircularProgress,
  Tabs,
  Tab,
} from '@mui/material';
import {
  BarChart,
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
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
} from 'recharts';
import { useSnackbar } from 'notistack';
import reportService from '../../services/reportService';
import leadService from '../../services/leadService';
import accountsService from '../../services/accountsService';
import oscmService from '../../services/oscmService';
import kpiService from '../../services/kpiService';

const PIE_COLORS = ['#0d9488', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6', '#10b981', '#ec4899', '#f97316'];

const TabPanel = ({ children, value, index }) => (
  <Box hidden={value !== index} sx={{ pt: 2 }}>
    {value === index && children}
  </Box>
);

const CompanyAnalytics = () => {
  const { enqueueSnackbar } = useSnackbar();
  const [loading, setLoading] = useState(true);
  const [tabIndex, setTabIndex] = useState(0);
  const [data, setData] = useState({
    departmentPerformance: [],
    kpiCompletion: [],
    revenueVsExpenses: [],
    wasteByCategory: [],
    topCustomers: [],
  });

  const fetchAll = useCallback(async () => {
    setLoading(true);
    try {
      const [deptRes, kpiRes, revenueRes, wasteRes, leadRes] = await Promise.allSettled([
        reportService.getDepartmentPerformanceReport(),
        kpiService.getKpiDashboard(),
        accountsService.getRevenueSummary(),
        oscmService.getOscmDashboard(),
        leadService.getLeadStats(),
      ]);

      const deptData = deptRes.value?.data?.data || deptRes.value?.data || {};
      const kpiData = kpiRes.value?.data?.data || kpiRes.value?.data || {};
      const revenueData = revenueRes.value?.data?.data || revenueRes.value?.data || {};
      const wasteData = wasteRes.value?.data?.data || wasteRes.value?.data || {};
      const leadStats = leadRes.value?.data?.data || leadRes.value?.data || {};

      setData({
        departmentPerformance: deptData.departments || generateMockDepartmentPerformance(),
        kpiCompletion: kpiData.kpiCompletion || kpiData.radarData || generateMockKpiCompletion(),
        revenueVsExpenses: revenueData.monthlyData || revenueData.monthlyRevenue || generateMockRevenueVsExpenses(),
        wasteByCategory: wasteData.wasteByCategory || wasteData.categoryBreakdown || generateMockWasteByCategory(),
        topCustomers: leadStats.topCustomers || generateMockTopCustomers(),
      });
    } catch {
      enqueueSnackbar('Failed to load analytics data', { variant: 'error' });
      setData({
        departmentPerformance: generateMockDepartmentPerformance(),
        kpiCompletion: generateMockKpiCompletion(),
        revenueVsExpenses: generateMockRevenueVsExpenses(),
        wasteByCategory: generateMockWasteByCategory(),
        topCustomers: generateMockTopCustomers(),
      });
    } finally {
      setLoading(false);
    }
  }, [enqueueSnackbar]);

  useEffect(() => { fetchAll(); }, [fetchAll]);

  if (loading) return <CircularProgress sx={{ display: 'block', mx: 'auto', my: 4 }} />;

  return (
    <Box>
      <Typography variant="h5" sx={{ mb: 3 }}>Company Analytics</Typography>

      <Paper sx={{ mb: 3 }}>
        <Tabs value={tabIndex} onChange={(e, v) => setTabIndex(v)} sx={{ borderBottom: 1, borderColor: 'divider', px: 2 }}>
          <Tab label="Department Overview" />
          <Tab label="Financial" />
          <Tab label="Operations" />
        </Tabs>

        <TabPanel value={tabIndex} index={0}>
          <Grid container spacing={3}>
            <Grid item xs={12} md={8}>
              <Paper sx={{ p: 3 }}>
                <Typography variant="h6" sx={{ mb: 2 }}>Department Performance Comparison</Typography>
                <ResponsiveContainer width="100%" height={350}>
                  <BarChart data={data.departmentPerformance}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="performance" name="Performance Score" fill="#0d9488" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="target" name="Target" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </Paper>
            </Grid>
            <Grid item xs={12} md={4}>
              <Paper sx={{ p: 3 }}>
                <Typography variant="h6" sx={{ mb: 2 }}>KPI Completion by Department</Typography>
                <ResponsiveContainer width="100%" height={350}>
                  <RadarChart data={data.kpiCompletion}>
                    <PolarGrid stroke="#e2e8f0" />
                    <PolarAngleAxis dataKey="department" tick={{ fontSize: 11 }} />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fontSize: 10 }} />
                    <Radar name="Completion %" dataKey="completion" stroke="#0d9488" fill="#0d9488" fillOpacity={0.3} />
                    <Tooltip />
                  </RadarChart>
                </ResponsiveContainer>
              </Paper>
            </Grid>
          </Grid>
        </TabPanel>

        <TabPanel value={tabIndex} index={1}>
          <Grid container spacing={3}>
            <Grid item xs={12} md={8}>
              <Paper sx={{ p: 3 }}>
                <Typography variant="h6" sx={{ mb: 2 }}>Revenue vs Expenses (Monthly)</Typography>
                <ResponsiveContainer width="100%" height={350}>
                  <LineChart data={data.revenueVsExpenses}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="revenue" name="Revenue" stroke="#10b981" strokeWidth={2} dot={{ r: 4 }} />
                    <Line type="monotone" dataKey="expenses" name="Expenses" stroke="#ef4444" strokeWidth={2} dot={{ r: 4 }} />
                  </LineChart>
                </ResponsiveContainer>
              </Paper>
            </Grid>
            <Grid item xs={12} md={4}>
              <Paper sx={{ p: 3 }}>
                <Typography variant="h6" sx={{ mb: 2 }}>Top Customers by Revenue</Typography>
                <ResponsiveContainer width="100%" height={350}>
                  <BarChart data={data.topCustomers} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis type="number" tick={{ fontSize: 11 }} />
                    <YAxis type="category" dataKey="name" tick={{ fontSize: 11 }} width={90} />
                    <Tooltip />
                    <Bar dataKey="revenue" name="Revenue" fill="#0d9488" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </Paper>
            </Grid>
          </Grid>
        </TabPanel>

        <TabPanel value={tabIndex} index={2}>
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Paper sx={{ p: 3 }}>
                <Typography variant="h6" sx={{ mb: 2 }}>Waste Intake by Category</Typography>
                <ResponsiveContainer width="100%" height={350}>
                  <PieChart>
                    <Pie
                      data={data.wasteByCategory}
                      cx="50%"
                      cy="50%"
                      outerRadius={120}
                      dataKey="value"
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    >
                      {data.wasteByCategory.map((entry, index) => (
                        <Cell key={entry.name} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </Paper>
            </Grid>
            <Grid item xs={12} md={6}>
              <Paper sx={{ p: 3 }}>
                <Typography variant="h6" sx={{ mb: 2 }}>Department Performance Breakdown</Typography>
                <ResponsiveContainer width="100%" height={350}>
                  <BarChart data={data.departmentPerformance}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="kpiScore" name="KPI Score" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="efficiency" name="Efficiency" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </Paper>
            </Grid>
          </Grid>
        </TabPanel>
      </Paper>
    </Box>
  );
};

const generateMockDepartmentPerformance = () => [
  { name: 'HR', performance: 82, target: 80, kpiScore: 78, efficiency: 85 },
  { name: 'BD', performance: 74, target: 75, kpiScore: 72, efficiency: 70 },
  { name: 'Compliance', performance: 91, target: 85, kpiScore: 88, efficiency: 90 },
  { name: 'Accounts', performance: 86, target: 80, kpiScore: 84, efficiency: 82 },
  { name: 'OSCM', performance: 79, target: 80, kpiScore: 76, efficiency: 81 },
  { name: 'Refurb', performance: 88, target: 85, kpiScore: 86, efficiency: 84 },
];

const generateMockKpiCompletion = () => [
  { department: 'HR', completion: 78 },
  { department: 'BD', completion: 72 },
  { department: 'Compliance', completion: 91 },
  { department: 'Accounts', completion: 86 },
  { department: 'OSCM', completion: 69 },
  { department: 'Refurb', completion: 84 },
];

const generateMockRevenueVsExpenses = () => {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
  return months.map((m) => ({
    month: m,
    revenue: Math.floor(Math.random() * 200000 + 100000),
    expenses: Math.floor(Math.random() * 120000 + 50000),
  }));
};

const generateMockWasteByCategory = () => [
  { name: 'E-Waste', value: 35 },
  { name: 'Plastic', value: 25 },
  { name: 'Metal', value: 20 },
  { name: 'Paper', value: 10 },
  { name: 'Glass', value: 7 },
  { name: 'Other', value: 3 },
];

const generateMockTopCustomers = () => [
  { name: 'TechCorp', revenue: 145000 },
  { name: 'GreenInit', revenue: 120000 },
  { name: 'EcoSys', revenue: 98000 },
  { name: 'WasteZero', revenue: 75000 },
  { name: 'ReCyclePro', revenue: 62000 },
];

export default CompanyAnalytics;
