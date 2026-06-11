import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  Box, Typography, Grid, Paper, TextField, MenuItem, Button,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  TablePagination, Skeleton,
} from '@mui/material';
import { Factory, Recycling, MonetizationOn } from '@mui/icons-material';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend,
  ResponsiveContainer, PieChart as RechartsPie, Pie, Cell, LineChart, Line,
} from 'recharts';
import { useSnackbar } from 'notistack';
import DashboardCard from '../../components/DashboardCard';
import oscmService from '../../services/oscmService';
import { formatDate } from '../../utils/helpers';

const PIE_COLORS = ['#b91c1c', '#f59e0b', '#3b82f6', '#10b981', '#8b5cf6', '#ec4899', '#0d9488'];

const mockIntakeRecords = [
  { id: 1, date: '2026-06-01', weight: 1250, category: 'Refurbishable', source: 'E-Waste Center A', material: 'Copper' },
  { id: 2, date: '2026-06-02', weight: 840, category: 'Scrap', source: 'Recycler B', material: 'Aluminium' },
  { id: 3, date: '2026-06-03', weight: 2100, category: 'Refurbishable', source: 'Collection Drive C', material: 'Mixed' },
  { id: 4, date: '2026-06-04', weight: 630, category: 'Reusable Parts', source: 'E-Waste Center A', material: 'Plastic' },
  { id: 5, date: '2026-06-05', weight: 980, category: 'Scrap', source: 'Recycler D', material: 'Steel' },
  { id: 6, date: '2026-06-06', weight: 1560, category: 'Refurbishable', source: 'Collection Drive C', material: 'Copper' },
  { id: 7, date: '2026-06-07', weight: 720, category: 'Reusable Parts', source: 'E-Waste Center A', material: 'Aluminium' },
  { id: 8, date: '2026-06-08', weight: 1100, category: 'Scrap', source: 'Recycler B', material: 'Plastic' },
];

const mockMonthlyIntake = [
  { month: 'Jan', intake: 12.5 },
  { month: 'Feb', intake: 14.2 },
  { month: 'Mar', intake: 11.8 },
  { month: 'Apr', intake: 16.5 },
  { month: 'May', intake: 13.9 },
  { month: 'Jun', intake: 15.2 },
];

const CATEGORIES = ['All', 'Refurbishable', 'Reusable Parts', 'Scrap'];

const WasteIntake = () => {
  const { enqueueSnackbar } = useSnackbar();
  const [loading, setLoading] = useState(true);
  const [records, setRecords] = useState([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await oscmService.getOscmDashboard();
      const data = res.data?.data?.wasteIntake || res.data?.wasteIntake || res.data?.batches || [];
      setRecords(Array.isArray(data) && data.length > 0 ? data : mockIntakeRecords);
    } catch {
      setRecords(mockIntakeRecords);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchData(); }, [fetchData]);

  const filteredRecords = useMemo(() => {
    let result = [...records];
    if (categoryFilter !== 'All') result = result.filter((r) => r.category === categoryFilter);
    if (dateFrom) result = result.filter((r) => new Date(r.date) >= new Date(dateFrom));
    if (dateTo) result = result.filter((r) => new Date(r.date) <= new Date(dateTo));
    return result;
  }, [records, categoryFilter, dateFrom, dateTo]);

  const paginatedRecords = filteredRecords.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  const totals = useMemo(() => {
    const totalWeight = records.reduce((sum, r) => sum + (r.weight || 0), 0);
    const monthRecords = records.filter((r) => {
      const d = new Date(r.date);
      const now = new Date();
      return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    });
    const thisMonth = monthRecords.reduce((sum, r) => sum + (r.weight || 0), 0);
    const byCategory = {};
    records.forEach((r) => {
      byCategory[r.category] = (byCategory[r.category] || 0) + (r.weight || 0);
    });
    return { totalWeight, thisMonth, byCategory };
  }, [records]);

  const byCategoryData = useMemo(() => {
    const catMap = {};
    records.forEach((r) => {
      catMap[r.category] = (catMap[r.category] || 0) + (r.weight || 0);
    });
    return Object.entries(catMap).map(([name, value]) => ({ name, value }));
  }, [records]);

  const materialComposition = useMemo(() => {
    const matMap = {};
    records.forEach((r) => {
      const m = r.material || 'Other';
      matMap[m] = (matMap[m] || 0) + (r.weight || 0);
    });
    const total = Object.values(matMap).reduce((a, b) => a + b, 0);
    return Object.entries(matMap).map(([name, value]) => ({
      name,
      value: total > 0 ? Math.round((value / total) * 100) : 0,
    }));
  }, [records]);

  const monthlyTrend = useMemo(() => {
    const monthMap = {};
    records.forEach((r) => {
      const d = new Date(r.date);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      monthMap[key] = (monthMap[key] || 0) + (r.weight || 0);
    });
    const trend = Object.entries(monthMap)
      .sort(([a], [b]) => a.localeCompare(b))
      .slice(-6)
      .map(([month, intake]) => ({
        month,
        intake: Math.round((intake / 1000) * 10) / 10,
      }));
    return trend.length > 0 ? trend : mockMonthlyIntake;
  }, [records]);

  if (loading) {
    return (
      <Grid container spacing={3}>
        {[1, 2, 3].map((i) => (
          <Grid item xs={12} sm={4} key={i}>
            <Paper sx={{ p: 3 }}><Skeleton variant="text" width="60%" /><Skeleton variant="text" width="40%" height={40} /></Paper>
          </Grid>
        ))}
      </Grid>
    );
  }

  return (
    <Box>
      <Typography variant="h5" sx={{ mb: 3 }}>Waste Intake Monitoring</Typography>

      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={4}>
          <DashboardCard
            title="Total Waste (YTD)"
            value={`${(totals.totalWeight / 1000).toFixed(1)} tons`}
            icon={<Factory />}
            color="#0d9488"
          />
        </Grid>
        <Grid item xs={12} sm={4}>
          <DashboardCard
            title="This Month"
            value={`${(totals.thisMonth / 1000).toFixed(1)} tons`}
            icon={<Recycling />}
            color="#3b82f6"
          />
        </Grid>
        <Grid item xs={12} sm={4}>
          <Paper sx={{ p: 3, height: '100%' }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1, fontWeight: 500 }}>
              By Category
            </Typography>
            {Object.entries(totals.byCategory).map(([cat, weight]) => (
              <Box key={cat} sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                <Typography variant="body2">{cat}</Typography>
                <Typography variant="body2" fontWeight={600}>
                  {(weight / 1000).toFixed(1)} t
                </Typography>
              </Box>
            ))}
          </Paper>
        </Grid>
      </Grid>

      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>Intake by Category</Typography>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={byCategoryData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <RechartsTooltip formatter={(v) => `${(v / 1000).toFixed(1)} tons`} />
                <Bar dataKey="value" name="Weight (kg)" radius={[4, 4, 0, 0]}>
                  {byCategoryData.map((entry, i) => (
                    <Cell key={entry.name} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>Monthly Intake Trend</Typography>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <RechartsTooltip formatter={(v) => `${v} tons`} />
                <Legend />
                <Line type="monotone" dataKey="intake" name="Intake (tons)" stroke="#0d9488" strokeWidth={2} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>Material Composition</Typography>
            <ResponsiveContainer width="100%" height={300}>
              <RechartsPie>
                <Pie
                  data={materialComposition}
                  cx="50%" cy="50%" outerRadius={90}
                  dataKey="value" label={({ name, value }) => `${name} ${value}%`}
                >
                  {materialComposition.map((entry, i) => (
                    <Cell key={entry.name} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <RechartsTooltip />
              </RechartsPie>
            </ResponsiveContainer>
          </Paper>
        </Grid>
      </Grid>

      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" sx={{ mb: 2 }}>Recent Intake Records</Typography>
        <Grid container spacing={2} sx={{ mb: 2 }}>
          <Grid item xs={12} sm={3}>
            <TextField
              select fullWidth size="small" label="Category"
              value={categoryFilter} onChange={(e) => { setCategoryFilter(e.target.value); setPage(0); }}
            >
              {CATEGORIES.map((c) => <MenuItem key={c} value={c}>{c}</MenuItem>)}
            </TextField>
          </Grid>
          <Grid item xs={12} sm={3}>
            <TextField
              fullWidth size="small" label="From Date" type="date"
              value={dateFrom} onChange={(e) => setDateFrom(e.target.value)}
              InputLabelProps={{ shrink: true }}
            />
          </Grid>
          <Grid item xs={12} sm={3}>
            <TextField
              fullWidth size="small" label="To Date" type="date"
              value={dateTo} onChange={(e) => setDateTo(e.target.value)}
              InputLabelProps={{ shrink: true }}
            />
          </Grid>
          <Grid item xs={12} sm={3}>
            <Button fullWidth variant="outlined" onClick={() => { setCategoryFilter('All'); setDateFrom(''); setDateTo(''); setPage(0); }}>
              Clear Filters
            </Button>
          </Grid>
        </Grid>
        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>Date</TableCell>
                <TableCell>Weight (kg)</TableCell>
                <TableCell>Category</TableCell>
                <TableCell>Source</TableCell>
                <TableCell>Material</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {paginatedRecords.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} align="center" sx={{ py: 3 }}>
                    <Typography color="text.secondary">No records found</Typography>
                  </TableCell>
                </TableRow>
              ) : paginatedRecords.map((rec) => (
                <TableRow key={rec.id || rec._id}>
                  <TableCell>{formatDate(rec.date)}</TableCell>
                  <TableCell fontWeight={500}>{rec.weight?.toLocaleString()}</TableCell>
                  <TableCell>{rec.category}</TableCell>
                  <TableCell>{rec.source}</TableCell>
                  <TableCell>{rec.material || '-'}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
        <TablePagination
          component="div"
          count={filteredRecords.length}
          page={page}
          onPageChange={(e, p) => setPage(p)}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={(e) => { setRowsPerPage(parseInt(e.target.value, 10)); setPage(0); }}
          rowsPerPageOptions={[5, 10, 25]}
        />
      </Paper>
    </Box>
  );
};

export default WasteIntake;
