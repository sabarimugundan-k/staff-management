import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  Box, Grid, Typography, Paper, Button, Tabs, Tab, TextField, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Skeleton, Chip,
} from '@mui/material';
import {
  PictureAsPdf, TableChart, Download, DateRange, People, AttachMoney,
  Gavel, Inventory, Delete, Build, BarChart, Receipt,
} from '@mui/icons-material';
import {
  BarChart as RechartsBar, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer, PieChart as RechartsPie, Pie, Cell, LineChart, Line,
} from 'recharts';
import { useSnackbar } from 'notistack';
import { useAuth } from '../../context/AuthContext';
import DashboardCard from '../../components/DashboardCard';
import StatusBadge from '../../components/StatusBadge';
import reportService from '../../services/reportService';
import { formatCurrency, formatDate, exportToPdf, exportToExcel } from '../../utils/helpers';

const PIE_COLORS = ['#0d9488', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6', '#10b981', '#f97316'];

const REPORT_TABS = [
  { label: 'Lead Reports', icon: <People />, key: 'leads' },
  { label: 'Revenue Reports', icon: <AttachMoney />, key: 'revenue' },
  { label: 'Compliance Reports', icon: <Gavel />, key: 'compliance' },
  { label: 'Inventory Reports', icon: <Inventory />, key: 'inventory' },
  { label: 'Waste Intake Reports', icon: <Delete />, key: 'waste-intake' },
  { label: 'Refurbishment Reports', icon: <Build />, key: 'refurbishment' },
  { label: 'Department Performance', icon: <BarChart />, key: 'performance' },
];

const ReportsPage = () => {
  const { enqueueSnackbar } = useSnackbar();
  const { user, isSuperAdmin, hasRole } = useAuth();
  const [loading, setLoading] = useState(true);
  const [tabIndex, setTabIndex] = useState(0);
  const [reportData, setReportData] = useState(null);
  const [dateFrom, setDateFrom] = useState(
    new Date(Date.now() - 30 * 86400000).toISOString().split('T')[0]
  );
  const [dateTo, setDateTo] = useState(new Date().toISOString().split('T')[0]);

  const currentTab = REPORT_TABS[tabIndex];

  const fetchReport = useCallback(async () => {
    if (!currentTab) return;
    setLoading(true);
    try {
      const params = {};
      if (currentTab.key === 'leads' || currentTab.key === 'revenue') {
        params.dateFrom = dateFrom;
        params.dateTo = dateTo;
      }
      const serviceMethod = {
        leads: reportService.getLeadReport,
        revenue: reportService.getRevenueReport,
        compliance: reportService.getComplianceReport,
        inventory: reportService.getInventoryReport,
        'waste-intake': reportService.getWasteIntakeReport,
        refurbishment: reportService.getRefurbishmentReport,
        performance: reportService.getDepartmentPerformanceReport,
      }[currentTab.key];
      if (!serviceMethod) return;
      const res = await serviceMethod(params);
      setReportData(res.data?.data || res.data || {});
    } catch {
      enqueueSnackbar('Failed to load report', { variant: 'error' });
      setReportData(null);
    } finally {
      setLoading(false);
    }
  }, [currentTab, dateFrom, dateTo, enqueueSnackbar]);

  useEffect(() => { fetchReport(); }, [fetchReport]);

  const handleExportPdf = () => {
    try {
      exportToPdf('report-content', `${currentTab.label.replace(/\s+/g, '-').toLowerCase()}-report.pdf`);
      enqueueSnackbar('PDF exported successfully', { variant: 'success' });
    } catch {
      enqueueSnackbar('Failed to export PDF', { variant: 'error' });
    }
  };

  const handleExportExcel = () => {
    try {
      const data = getTableData();
      exportToExcel(data, `${currentTab.label.replace(/\s+/g, '-').toLowerCase()}-report.xlsx`);
      enqueueSnackbar('Excel exported successfully', { variant: 'success' });
    } catch {
      enqueueSnackbar('Failed to export Excel', { variant: 'error' });
    }
  };

  const getTableData = () => {
    const d = reportData || {};
    switch (currentTab.key) {
      case 'leads': return d.leads || d.data || [];
      case 'revenue': return d.transactions || d.payments || [];
      case 'compliance': return d.tasks || d.complianceItems || [];
      case 'inventory': return d.inventory || d.items || [];
      case 'waste-intake': return d.batches || d.wasteRecords || [];
      case 'refurbishment': return d.devices || [];
      case 'performance': return d.departments || d.performance || [];
      default: return [];
    }
  };

  const getSummaryCards = () => {
    const d = reportData || {};
    switch (currentTab.key) {
      case 'leads': return [
        { title: 'Total Leads', value: d.totalLeads ?? d.total ?? 0, color: '#0d9488', icon: <People /> },
        { title: 'Converted', value: d.converted ?? 0, color: '#10b981', icon: <People /> },
        { title: 'Conversion Rate', value: `${d.conversionRate ?? 0}%`, color: '#f59e0b', icon: <BarChart /> },
      ];
      case 'revenue': return [
        { title: 'Total Revenue', value: formatCurrency(d.totalRevenue ?? 0), color: '#0d9488', icon: <AttachMoney /> },
        { title: 'Total Expenses', value: formatCurrency(d.totalExpenses ?? 0), color: '#ef4444', icon: <AttachMoney /> },
        { title: 'Net Profit', value: formatCurrency(d.netProfit ?? 0), color: '#10b981', icon: <Receipt /> },
        { title: 'Pending', value: d.pending ?? 0, color: '#f59e0b', icon: <Receipt /> },
      ];
      case 'compliance': return [
        { title: 'Total Tasks', value: d.totalTasks ?? d.total ?? 0, color: '#3b82f6', icon: <Gavel /> },
        { title: 'Completed', value: d.completed ?? 0, color: '#10b981', icon: <Gavel /> },
        { title: 'Overdue', value: d.overdue ?? 0, color: '#ef4444', icon: <Gavel /> },
      ];
      case 'inventory': return [
        { title: 'Total Items', value: d.totalItems ?? d.total ?? 0, color: '#8b5cf6', icon: <Inventory /> },
        { title: 'Categories', value: d.categories ?? 0, color: '#0d9488', icon: <Inventory /> },
        { title: 'Low Stock Items', value: d.lowStock ?? 0, color: '#f59e0b', icon: <Inventory /> },
      ];
      case 'waste-intake': return [
        { title: 'Total Batches', value: d.totalBatches ?? d.total ?? 0, color: '#f97316', icon: <Delete /> },
        { title: 'Total Weight', value: `${d.totalWeight ?? 0} kg`, color: '#0d9488', icon: <Delete /> },
        { title: 'Avg Batch Weight', value: `${d.avgWeight ?? 0} kg`, color: '#3b82f6', icon: <Delete /> },
      ];
      case 'refurbishment': return [
        { title: 'Total Devices', value: d.totalDevices ?? d.total ?? 0, color: '#0d9488', icon: <Build /> },
        { title: 'Refurbished', value: d.refurbished ?? 0, color: '#10b981', icon: <Build /> },
        { title: 'Success Rate', value: `${d.successRate ?? 0}%`, color: '#f59e0b', icon: <BarChart /> },
        { title: 'Total Revenue', value: formatCurrency(d.totalRevenue ?? 0), color: '#8b5cf6', icon: <AttachMoney /> },
      ];
      case 'performance': return [
        { title: 'Departments', value: d.departmentCount ?? d.total ?? 0, color: '#0d9488', icon: <BarChart /> },
        { title: 'Avg Performance', value: `${d.avgPerformance ?? 0}%`, color: '#3b82f6', icon: <BarChart /> },
        { title: 'Top Department', value: d.topDepartment || '-', color: '#10b981', icon: <BarChart /> },
      ];
      default: return [];
    }
  };

  const getChartData = () => {
    const d = reportData || {};
    switch (currentTab.key) {
      case 'leads': return d.leadSources || d.sources || d.bySource || [];
      case 'revenue': return d.monthlyData || d.monthly || [];
      case 'compliance': return d.taskDistribution || d.byType || [];
      case 'inventory': return d.categoryDistribution || d.byCategory || [];
      case 'waste-intake': return d.dailyTrend || d.dailyData || [];
      case 'refurbishment': return d.deviceTypes || d.byType || [];
      case 'performance': return d.departmentScores || d.scores || [];
      default: return [];
    }
  };

  const showDateFilter = currentTab?.key === 'leads' || currentTab?.key === 'revenue';

  const summaryCards = getSummaryCards();
  const chartData = getChartData();
  const tableData = getTableData();

  if (!isSuperAdmin && !hasRole(['SUPER_ADMIN', 'ACCOUNTS', 'OSCM', 'COMPLIANCE'])) {
    return (
      <Box sx={{ p: 4, textAlign: 'center' }}>
        <Typography variant="h6" color="text.secondary">You do not have permission to view reports</Typography>
      </Box>
    );
  }

  return (
    <Box>
      <Typography variant="h5" sx={{ mb: 3 }}>Reports</Typography>

      <Paper sx={{ mb: 3 }}>
        <Tabs
          value={tabIndex}
          onChange={(e, v) => setTabIndex(v)}
          variant="scrollable"
          scrollButtons="auto"
          sx={{ borderBottom: 1, borderColor: 'divider' }}
        >
          {REPORT_TABS.map((tab, i) => (
            <Tab key={tab.key} label={tab.label} icon={tab.icon} iconPosition="start" sx={{ minHeight: 48 }} />
          ))}
        </Tabs>
      </Paper>

      {showDateFilter && (
        <Paper sx={{ p: 2, mb: 3 }}>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} sm={4}>
              <TextField label="Date From" type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} fullWidth size="small" InputLabelProps={{ shrink: true }} />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField label="Date To" type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} fullWidth size="small" InputLabelProps={{ shrink: true }} />
            </Grid>
            <Grid item xs={12} sm={4}>
              <Button variant="contained" startIcon={<DateRange />} onClick={fetchReport} fullWidth>Apply Filter</Button>
            </Grid>
          </Grid>
        </Paper>
      )}

      {loading ? (
        <Grid container spacing={3}>
          {[1, 2, 3, 4].map((i) => (
            <Grid item xs={12} sm={6} md={3} key={i}>
              <Paper sx={{ p: 3 }}><Skeleton variant="text" width="60%" /><Skeleton variant="text" width="40%" height={40} /></Paper>
            </Grid>
          ))}
        </Grid>
      ) : (
        <Box id="report-content">
          <Grid container spacing={3} sx={{ mb: 3 }}>
            {summaryCards.map((card, i) => (
              <Grid item xs={12} sm={6} md={3} key={i}>
                <DashboardCard title={card.title} value={card.value} icon={card.icon} color={card.color} />
              </Grid>
            ))}
          </Grid>

          {chartData.length > 0 && (
            <Grid container spacing={3} sx={{ mb: 3 }}>
              {currentTab.key !== 'compliance' && currentTab.key !== 'performance' && (
                <Grid item xs={12} sm={6} md={4}>
                  <Paper sx={{ p: 3 }}>
                    <Typography variant="h6" sx={{ mb: 2 }}>Distribution</Typography>
                    <ResponsiveContainer width="100%" height={280}>
                      <RechartsPie>
                        <Pie data={chartData} cx="50%" cy="50%" outerRadius={90} dataKey="value || count || total" nameKey="name || label || category" label={({ name, percent }) => `${(percent * 100).toFixed(0)}%`}>
                          {chartData.map((entry, i) => (
                            <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                        <Legend />
                      </RechartsPie>
                    </ResponsiveContainer>
                  </Paper>
                </Grid>
              )}
              {(currentTab.key === 'revenue' || currentTab.key === 'waste-intake') && (
                <Grid item xs={12} sm={6} md={8}>
                  <Paper sx={{ p: 3 }}>
                    <Typography variant="h6" sx={{ mb: 2 }}>Trend</Typography>
                    <ResponsiveContainer width="100%" height={280}>
                      <LineChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                        <XAxis dataKey="month || date || day || label" tick={{ fontSize: 11 }} />
                        <YAxis tick={{ fontSize: 11 }} />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="value || count || revenue || weight || amount" stroke="#0d9488" strokeWidth={2} dot={{ r: 3 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </Paper>
                </Grid>
              )}
              {currentTab.key === 'performance' && (
                <Grid item xs={12}>
                  <Paper sx={{ p: 3 }}>
                    <Typography variant="h6" sx={{ mb: 2 }}>Department Scores</Typography>
                    <ResponsiveContainer width="100%" height={300}>
                      <RechartsBar data={chartData} layout="vertical">
                        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                        <XAxis type="number" tick={{ fontSize: 11 }} domain={[0, 100]} />
                        <YAxis dataKey="name || department || label" type="category" tick={{ fontSize: 11 }} />
                        <Tooltip />
                        <Bar dataKey="value || score || performance || rate" name="Score" fill="#0d9488" radius={[0, 4, 4, 0]} />
                      </RechartsBar>
                    </ResponsiveContainer>
                  </Paper>
                </Grid>
              )}
              {currentTab.key === 'inventory' && (
                <Grid item xs={12}>
                  <Paper sx={{ p: 3 }}>
                    <Typography variant="h6" sx={{ mb: 2 }}>Category Distribution</Typography>
                    <ResponsiveContainer width="100%" height={300}>
                      <RechartsBar data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                        <XAxis dataKey="name || category || label" tick={{ fontSize: 11 }} />
                        <YAxis tick={{ fontSize: 11 }} />
                        <Tooltip />
                        <Bar dataKey="value || count || quantity || total" name="Items" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                      </RechartsBar>
                    </ResponsiveContainer>
                  </Paper>
                </Grid>
              )}
            </Grid>
          )}

          <Paper sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6">{currentTab.label} Data</Typography>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <Button size="small" variant="outlined" startIcon={<PictureAsPdf />} onClick={handleExportPdf}>PDF</Button>
                <Button size="small" variant="outlined" startIcon={<TableChart />} onClick={handleExportExcel}>Excel</Button>
              </Box>
            </Box>
            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    {tableData.length > 0 ? Object.keys(tableData[0]).filter((k) => !k.startsWith('_') && k !== '__v').slice(0, 8).map((key) => (
                      <TableCell key={key} sx={{ fontWeight: 600, textTransform: 'capitalize' }}>
                        {key.replace(/([A-Z])/g, ' $1').replace(/_/g, ' ')}
                      </TableCell>
                    )) : (
                      <TableCell>No data available</TableCell>
                    )}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {tableData.length === 0 ? (
                    <TableRow><TableCell colSpan={8} align="center">No records found</TableCell></TableRow>
                  ) : tableData.slice(0, 50).map((row, i) => (
                    <TableRow key={row._id || row.id || i} hover>
                      {Object.keys(row).filter((k) => !k.startsWith('_') && k !== '__v').slice(0, 8).map((key) => {
                        const val = row[key];
                        const displayVal = val === null || val === undefined ? '-' :
                          typeof val === 'object' ? (val.name || val.label || JSON.stringify(val).slice(0, 30)) :
                          String(val);
                        return (
                          <TableCell key={key} sx={{ fontSize: '0.8125rem' }}>
                            {key.toLowerCase().includes('status') ? <StatusBadge status={val} /> : displayVal}
                          </TableCell>
                        );
                      })}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        </Box>
      )}
    </Box>
  );
};

export default ReportsPage;
