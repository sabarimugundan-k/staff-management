import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  Box, Grid, Typography, Paper, TextField, Select, MenuItem, InputLabel,
  FormControl, Table, TableBody, TableCell, TableContainer, TableHead,
  TableRow, TablePagination, TableSortLabel, Skeleton, Chip, Avatar,
} from '@mui/material';
import { Search } from '@mui/icons-material';
import { useSnackbar } from 'notistack';
import StatusBadge from '../../components/StatusBadge';
import userService from '../../services/userService';
import EmployeeProfile from './EmployeeProfile';

const DEPARTMENTS = ['BD', 'HR', 'COMPLIANCE', 'ACCOUNTS', 'OSCM', 'REFURB'];
const ROLES = ['SUPER_ADMIN', 'HR', 'BD', 'COMPLIANCE', 'ACCOUNTS', 'OSCM', 'REFURB'];
const STATUSES = ['Active', 'Inactive'];

const EmployeeDirectory = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { enqueueSnackbar } = useSnackbar();
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [total, setTotal] = useState(0);
  const [orderBy, setOrderBy] = useState('name');
  const [order, setOrder] = useState('asc');
  const [filters, setFilters] = useState({ department: '', role: '', status: '', search: '' });
  const [profileOpen, setProfileOpen] = useState(false);
  const [profileId, setProfileId] = useState(null);

  const fetchEmployees = useCallback(async () => {
    setLoading(true);
    try {
      const params = {
        page: page + 1,
        limit: rowsPerPage,
        sort: `${order === 'desc' ? '-' : ''}${orderBy}`,
      };
      if (filters.department) params.department = filters.department;
      if (filters.role) params.role = filters.role;
      if (filters.status) params.status = filters.status;
      if (filters.search) params.search = filters.search;

      const res = await userService.getUsers(params);
      const data = res.data?.data || res.data;
      const items = data.users || data.results || data || [];
      setEmployees(Array.isArray(items) ? items : []);
      setTotal(data.total || data.totalCount || data.count || items.length || 0);
    } catch {
      enqueueSnackbar('Failed to load employees', { variant: 'error' });
    } finally {
      setLoading(false);
    }
  }, [enqueueSnackbar, page, rowsPerPage, orderBy, order, filters]);

  useEffect(() => { fetchEmployees(); }, [fetchEmployees]);

  useEffect(() => {
    if (searchParams.get('id')) {
      setProfileId(searchParams.get('id'));
      setProfileOpen(true);
    }
  }, [searchParams]);

  const handleSort = (column) => {
    const isAsc = orderBy === column && order === 'asc';
    setOrder(isAsc ? 'desc' : 'asc');
    setOrderBy(column);
  };

  const handleFilterChange = (field, value) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
    setPage(0);
  };

  const columns = [
    { id: 'name', label: 'Name', sortable: true },
    { id: 'employeeId', label: 'Employee ID', sortable: true },
    { id: 'department', label: 'Department', sortable: true },
    { id: 'role', label: 'Role', sortable: true },
    { id: 'email', label: 'Email', sortable: false },
    { id: 'phone', label: 'Phone', sortable: false },
    { id: 'status', label: 'Status', sortable: true },
    { id: 'performanceScore', label: 'Performance Score', sortable: true },
  ];

  return (
    <Box>
      <Typography variant="h5" sx={{ mb: 3 }}>Employee Directory</Typography>

      <Paper sx={{ p: 2, mb: 3 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} sm={6} md={3}>
            <TextField
              fullWidth size="small" placeholder="Search name/ID"
              value={filters.search}
              onChange={(e) => handleFilterChange('search', e.target.value)}
              InputProps={{ startAdornment: <Search sx={{ mr: 1, color: 'text.secondary', fontSize: 20 }} /> }}
            />
          </Grid>
          <Grid item xs={6} sm={3} md={2}>
            <FormControl fullWidth size="small">
              <InputLabel>Department</InputLabel>
              <Select value={filters.department} label="Department" onChange={(e) => handleFilterChange('department', e.target.value)}>
                <MenuItem value="">All</MenuItem>
                {DEPARTMENTS.map((d) => <MenuItem key={d} value={d}>{d}</MenuItem>)}
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={6} sm={3} md={2}>
            <FormControl fullWidth size="small">
              <InputLabel>Role</InputLabel>
              <Select value={filters.role} label="Role" onChange={(e) => handleFilterChange('role', e.target.value)}>
                <MenuItem value="">All</MenuItem>
                {ROLES.map((r) => <MenuItem key={r} value={r}>{r}</MenuItem>)}
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={6} sm={3} md={2}>
            <FormControl fullWidth size="small">
              <InputLabel>Status</InputLabel>
              <Select value={filters.status} label="Status" onChange={(e) => handleFilterChange('status', e.target.value)}>
                <MenuItem value="">All</MenuItem>
                {STATUSES.map((s) => <MenuItem key={s} value={s}>{s}</MenuItem>)}
              </Select>
            </FormControl>
          </Grid>
        </Grid>
      </Paper>

      <Paper sx={{ p: 2 }}>
        {loading ? (
          <Box sx={{ p: 3 }}>{[1, 2, 3, 4, 5].map((i) => <Skeleton key={i} variant="text" sx={{ mb: 1 }} />)}</Box>
        ) : (
          <>
            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    {columns.map((col) => (
                      <TableCell key={col.id}>
                        {col.sortable ? (
                          <TableSortLabel
                            active={orderBy === col.id}
                            direction={orderBy === col.id ? order : 'asc'}
                            onClick={() => handleSort(col.id)}
                          >
                            {col.label}
                          </TableSortLabel>
                        ) : col.label}
                      </TableCell>
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {employees.length === 0 ? (
                    <TableRow><TableCell colSpan={columns.length} align="center">No employees found</TableCell></TableRow>
                  ) : employees.map((emp) => {
                    const id = emp._id || emp.id;
                    const name = emp.name || `${emp.firstName || ''} ${emp.lastName || ''}`.trim() || '-';
                    const score = emp.performanceScore || emp.kpiScore || 0;
                    return (
                      <TableRow
                        key={id}
                        hover
                        sx={{ cursor: 'pointer' }}
                        onClick={() => { setProfileId(id); setProfileOpen(true); }}
                      >
                        <TableCell>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Avatar sx={{ width: 28, height: 28, fontSize: 12 }}>
                              {name.charAt(0).toUpperCase()}
                            </Avatar>
                            {name}
                          </Box>
                        </TableCell>
                        <TableCell>{emp.employeeId || id?.slice(-6).toUpperCase() || '-'}</TableCell>
                        <TableCell>{emp.department || emp.departmentCode || '-'}</TableCell>
                        <TableCell>{emp.role || '-'}</TableCell>
                        <TableCell>{emp.email || '-'}</TableCell>
                        <TableCell>{emp.phone || '-'}</TableCell>
                        <TableCell><StatusBadge status={emp.status || 'Active'} /></TableCell>
                        <TableCell>
                          <Chip
                            label={`${score}%`}
                            size="small"
                            color={score >= 80 ? 'success' : score >= 50 ? 'warning' : 'error'}
                          />
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </TableContainer>
            <TablePagination
              component="div"
              count={total}
              page={page}
              onPageChange={(e, p) => setPage(p)}
              rowsPerPage={rowsPerPage}
              onRowsPerPageChange={(e) => { setRowsPerPage(parseInt(e.target.value, 10)); setPage(0); }}
              rowsPerPageOptions={[5, 10, 25, 50]}
            />
          </>
        )}
      </Paper>

      <EmployeeProfile
        open={profileOpen}
        onClose={() => { setProfileOpen(false); setProfileId(null); }}
        employeeId={profileId}
        onUpdated={fetchEmployees}
      />
    </Box>
  );
};

export default EmployeeDirectory;
