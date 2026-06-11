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
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Paper,
  IconButton,
  Tooltip,
  Chip,
  Alert,
  CircularProgress,
  Grid,
  InputAdornment,
} from '@mui/material';
import {
  Add,
  Edit,
  ToggleOff,
  ToggleOn,
  Search,
  Refresh,
} from '@mui/icons-material';
import { useSnackbar } from 'notistack';
import userService from '../../services/userService';

const initialFormState = {
  employeeId: '',
  name: '',
  email: '',
  password: '',
  role: 'BD',
  department: '',
  phone: '',
  region: '',
};

const UserManagement = () => {
  const { enqueueSnackbar } = useSnackbar();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editUser, setEditUser] = useState(null);
  const [formData, setFormData] = useState(initialFormState);
  const [formErrors, setFormErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    try {
      const params = {
        page: page + 1,
        limit: rowsPerPage,
        ...(search && { search }),
        ...(roleFilter && { role: roleFilter }),
      };
      const res = await userService.getUsers(params);
      const data = res.data?.data?.users || res.data?.users || res.data?.data || [];
      const totalCount = res.data?.data?.total || res.data?.total || data.length;
      setUsers(Array.isArray(data) ? data : []);
      setTotal(totalCount);
    } catch {
      enqueueSnackbar('Failed to load users', { variant: 'error' });
      setUsers([]);
    } finally {
      setLoading(false);
    }
  }, [page, rowsPerPage, search, roleFilter, enqueueSnackbar]);

  useEffect(() => { fetchUsers(); }, [fetchUsers]);

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
    setPage(0);
  };

  const handleRoleFilterChange = (e) => {
    setRoleFilter(e.target.value);
    setPage(0);
  };

  const openCreateDialog = () => {
    setEditUser(null);
    setFormData(initialFormState);
    setFormErrors({});
    setDialogOpen(true);
  };

  const openEditDialog = (user) => {
    setEditUser(user);
    setFormData({
      employeeId: user.employeeId || '',
      name: user.name || '',
      email: user.email || '',
      password: '',
      role: user.role || 'BD',
      department: user.department || '',
      phone: user.phone || '',
      region: user.region || '',
    });
    setFormErrors({});
    setDialogOpen(true);
  };

  const handleFormChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    setFormErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.employeeId) errors.employeeId = 'Required';
    if (!formData.name) errors.name = 'Required';
    if (!formData.email) errors.email = 'Required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) errors.email = 'Invalid email';
    if (!editUser && !formData.password) errors.password = 'Required';
    else if (!editUser && formData.password.length < 6) errors.password = 'Min 6 characters';
    if (!formData.role) errors.role = 'Required';
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;
    setSubmitting(true);
    try {
      if (editUser) {
        const payload = { ...formData };
        if (!payload.password) delete payload.password;
        await userService.updateUser(editUser._id || editUser.id, payload);
        enqueueSnackbar('User updated successfully', { variant: 'success' });
      } else {
        await userService.createUser(formData);
        enqueueSnackbar('User created successfully', { variant: 'success' });
      }
      setDialogOpen(false);
      fetchUsers();
    } catch (err) {
      enqueueSnackbar(err.response?.data?.message || 'Operation failed', { variant: 'error' });
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleStatus = async (user) => {
    try {
      await userService.toggleUserStatus(user._id || user.id);
      enqueueSnackbar(`User ${user.active !== false ? 'deactivated' : 'activated'} successfully`, { variant: 'success' });
      fetchUsers();
    } catch {
      enqueueSnackbar('Failed to toggle user status', { variant: 'error' });
    }
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h5">User Management</Typography>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button variant="outlined" startIcon={<Refresh />} onClick={() => { setPage(0); fetchUsers(); }}>
            Refresh
          </Button>
          <Button variant="contained" startIcon={<Add />} onClick={openCreateDialog}>
            Create User
          </Button>
        </Box>
      </Box>

      <Paper sx={{ p: 2, mb: 3 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} sm={6} md={4}>
            <TextField
              fullWidth
              size="small"
              placeholder="Search by name or email..."
              value={search}
              onChange={handleSearchChange}
              InputProps={{
                startAdornment: <InputAdornment position="start"><Search /></InputAdornment>,
              }}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <FormControl fullWidth size="small">
              <InputLabel>Role</InputLabel>
              <Select value={roleFilter} label="Role" onChange={handleRoleFilterChange}>
                <MenuItem value="">All Roles</MenuItem>
                <MenuItem value="SUPER_ADMIN">Super Admin</MenuItem>
                <MenuItem value="HR">HR</MenuItem>
                <MenuItem value="BD">Business Development</MenuItem>
                <MenuItem value="COMPLIANCE">Compliance</MenuItem>
                <MenuItem value="ACCOUNTS">Accounts</MenuItem>
                <MenuItem value="OSCM">OSCM</MenuItem>
                <MenuItem value="REFURB">Refurbishment</MenuItem>
              </Select>
            </FormControl>
          </Grid>
        </Grid>
      </Paper>

      <Paper>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Employee ID</TableCell>
                <TableCell>Name</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Role</TableCell>
                <TableCell>Department</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="center">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={7} align="center" sx={{ py: 4 }}>
                    <CircularProgress />
                  </TableCell>
                </TableRow>
              ) : users.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} align="center" sx={{ py: 4 }}>
                    <Typography color="text.secondary">No users found</Typography>
                  </TableCell>
                </TableRow>
              ) : (
                users.map((user) => (
                  <TableRow key={user._id || user.id}>
                    <TableCell>{user.employeeId || 'N/A'}</TableCell>
                    <TableCell sx={{ fontWeight: 500 }}>{user.name}</TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell>
                      <Chip
                        label={user.role}
                        size="small"
                        color={user.role === 'SUPER_ADMIN' ? 'primary' : 'default'}
                        variant={user.role === 'SUPER_ADMIN' ? 'filled' : 'outlined'}
                      />
                    </TableCell>
                    <TableCell>{user.department || 'N/A'}</TableCell>
                    <TableCell>
                      <Chip
                        label={user.active !== false ? 'Active' : 'Inactive'}
                        size="small"
                        color={user.active !== false ? 'success' : 'error'}
                      />
                    </TableCell>
                    <TableCell align="center">
                      <Tooltip title="Edit">
                        <IconButton size="small" onClick={() => openEditDialog(user)}>
                          <Edit fontSize="small" />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title={user.active !== false ? 'Deactivate' : 'Activate'}>
                        <IconButton size="small" onClick={() => handleToggleStatus(user)}>
                          {user.active !== false ? <ToggleOn fontSize="small" color="success" /> : <ToggleOff fontSize="small" color="error" />}
                        </IconButton>
                      </Tooltip>
                    </TableCell>
                  </TableRow>
                ))
              )}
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
      </Paper>

      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>{editUser ? 'Edit User' : 'Create User'}</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 0.5 }}>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Employee ID" value={formData.employeeId} onChange={handleFormChange('employeeId')} error={!!formErrors.employeeId} helperText={formErrors.employeeId} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Full Name" value={formData.name} onChange={handleFormChange('name')} error={!!formErrors.name} helperText={formErrors.name} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Email" type="email" value={formData.email} onChange={handleFormChange('email')} error={!!formErrors.email} helperText={formErrors.email} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Password" type="password" value={formData.password} onChange={handleFormChange('password')} error={!!formErrors.password} helperText={formErrors.password || (editUser ? 'Leave blank to keep current' : '')} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth error={!!formErrors.role}>
                <InputLabel>Role</InputLabel>
                <Select value={formData.role} label="Role" onChange={handleFormChange('role')}>
                  <MenuItem value="SUPER_ADMIN">Super Admin</MenuItem>
                  <MenuItem value="HR">HR</MenuItem>
                  <MenuItem value="BD">Business Development</MenuItem>
                  <MenuItem value="COMPLIANCE">Compliance</MenuItem>
                  <MenuItem value="ACCOUNTS">Accounts</MenuItem>
                  <MenuItem value="OSCM">OSCM</MenuItem>
                  <MenuItem value="REFURB">Refurbishment</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Department" value={formData.department} onChange={handleFormChange('department')} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Phone" value={formData.phone} onChange={handleFormChange('phone')} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Region" value={formData.region} onChange={handleFormChange('region')} />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleSubmit} disabled={submitting} startIcon={submitting ? <CircularProgress size={18} /> : null}>
            {editUser ? 'Update' : 'Create'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default UserManagement;
