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
  Alert,
  Collapse,
} from '@mui/material';
import {
  Add,
  Refresh,
  Visibility,
  ExpandMore,
  ExpandLess,
  Link as LinkIcon,
} from '@mui/icons-material';
import { useSnackbar } from 'notistack';
import complianceService from '../../services/complianceService';
import userService from '../../services/userService';
import StatusBadge from '../../components/StatusBadge';

const ComplianceView = () => {
  const { enqueueSnackbar } = useSnackbar();
  const [tasks, setTasks] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedTask, setExpandedTask] = useState(null);
  const [statusFilter, setStatusFilter] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    department: '',
    assignedTo: '',
    dueDate: '',
    priority: 'medium',
  });
  const [formErrors, setFormErrors] = useState({});

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const params = {};
      if (statusFilter) params.status = statusFilter;
      if (priorityFilter) params.priority = priorityFilter;
      if (departmentFilter) params.department = departmentFilter;

      const [tasksRes, usersRes] = await Promise.allSettled([
        complianceService.getTasks(params),
        userService.getUsers({ limit: 100 }),
      ]);

      const tasksData = tasksRes.value?.data?.data?.tasks || tasksRes.value?.data?.tasks || tasksRes.value?.data?.data || [];
      setTasks(Array.isArray(tasksData) ? tasksData : []);

      const usersData = usersRes.value?.data?.data?.users || usersRes.value?.data?.users || usersRes.value?.data?.data || [];
      setUsers(Array.isArray(usersData) ? usersData : []);
    } catch {
      enqueueSnackbar('Failed to load compliance tasks', { variant: 'error' });
    } finally {
      setLoading(false);
    }
  }, [statusFilter, priorityFilter, departmentFilter, enqueueSnackbar]);

  useEffect(() => { fetchData(); }, [fetchData]);

  const openCreateDialog = () => {
    setFormData({ title: '', description: '', department: '', assignedTo: '', dueDate: '', priority: 'medium' });
    setFormErrors({});
    setDialogOpen(true);
  };

  const handleFormChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    setFormErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.title) errors.title = 'Required';
    if (!formData.description) errors.description = 'Required';
    if (!formData.department) errors.department = 'Required';
    if (!formData.assignedTo) errors.assignedTo = 'Required';
    if (!formData.dueDate) errors.dueDate = 'Required';
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleCreate = async () => {
    if (!validateForm()) return;
    setSubmitting(true);
    try {
      await complianceService.createTask(formData);
      enqueueSnackbar('Compliance task created successfully', { variant: 'success' });
      setDialogOpen(false);
      fetchData();
    } catch (err) {
      enqueueSnackbar(err.response?.data?.message || 'Failed to create task', { variant: 'error' });
    } finally {
      setSubmitting(false);
    }
  };

  const getUserName = (userId) => {
    const u = users.find((u) => u._id === userId || u.id === userId);
    return u ? u.name : userId || 'Unassigned';
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'error';
      case 'medium': return 'warning';
      case 'low': return 'success';
      default: return 'default';
    }
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h5">Compliance Management</Typography>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button variant="outlined" startIcon={<Refresh />} onClick={() => fetchData()}>Refresh</Button>
          <Button variant="contained" startIcon={<Add />} onClick={openCreateDialog}>Create Task</Button>
        </Box>
      </Box>

      <Paper sx={{ p: 2, mb: 3 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} sm={6} md={3}>
            <FormControl fullWidth size="small">
              <InputLabel>Status</InputLabel>
              <Select value={statusFilter} label="Status" onChange={(e) => setStatusFilter(e.target.value)}>
                <MenuItem value="">All Statuses</MenuItem>
                <MenuItem value="pending">Pending</MenuItem>
                <MenuItem value="in_progress">In Progress</MenuItem>
                <MenuItem value="completed">Completed</MenuItem>
                <MenuItem value="overdue">Overdue</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <FormControl fullWidth size="small">
              <InputLabel>Priority</InputLabel>
              <Select value={priorityFilter} label="Priority" onChange={(e) => setPriorityFilter(e.target.value)}>
                <MenuItem value="">All Priorities</MenuItem>
                <MenuItem value="high">High</MenuItem>
                <MenuItem value="medium">Medium</MenuItem>
                <MenuItem value="low">Low</MenuItem>
              </Select>
            </FormControl>
          </Grid>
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
        </Grid>
      </Paper>

      <Paper>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Title</TableCell>
                <TableCell>Department</TableCell>
                <TableCell>Assigned To</TableCell>
                <TableCell>Due Date</TableCell>
                <TableCell>Priority</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="center">Details</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={7} align="center" sx={{ py: 4 }}>
                    <CircularProgress />
                  </TableCell>
                </TableRow>
              ) : tasks.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} align="center" sx={{ py: 4 }}>
                    <Typography color="text.secondary">No compliance tasks found</Typography>
                  </TableCell>
                </TableRow>
              ) : (
                tasks.map((task) => (
                  <React.Fragment key={task._id || task.id}>
                    <TableRow>
                      <TableCell sx={{ fontWeight: 500 }}>{task.title}</TableCell>
                      <TableCell>{task.department || 'N/A'}</TableCell>
                      <TableCell>{getUserName(task.assignedTo)}</TableCell>
                      <TableCell>{task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'N/A'}</TableCell>
                      <TableCell>
                        <Chip label={task.priority} size="small" color={getPriorityColor(task.priority)} />
                      </TableCell>
                      <TableCell>
                        <StatusBadge status={task.status} />
                      </TableCell>
                      <TableCell align="center">
                        <Tooltip title="View Details">
                          <IconButton size="small" onClick={() => setExpandedTask(expandedTask === (task._id || task.id) ? null : (task._id || task.id))}>
                            {expandedTask === (task._id || task.id) ? <ExpandLess /> : <ExpandMore />}
                          </IconButton>
                        </Tooltip>
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell colSpan={7} sx={{ py: 0, border: 'none' }}>
                        <Collapse in={expandedTask === (task._id || task.id)}>
                          <Box sx={{ p: 2, backgroundColor: 'grey.50', borderRadius: 1, mb: 1 }}>
                            <Typography variant="subtitle2" gutterBottom>Description</Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                              {task.description || 'No description'}
                            </Typography>
                            {task.evidence && task.evidence.length > 0 && (
                              <Box>
                                <Typography variant="subtitle2" gutterBottom>Evidence Files</Typography>
                                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                                  {task.evidence.map((file, idx) => (
                                    <Chip
                                      key={idx}
                                      icon={<LinkIcon />}
                                      label={file.name || `File ${idx + 1}`}
                                      size="small"
                                      variant="outlined"
                                      clickable
                                      component="a"
                                      href={file.url || '#'}
                                      target="_blank"
                                    />
                                  ))}
                                </Box>
                              </Box>
                            )}
                            <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
                              Created: {task.createdAt ? new Date(task.createdAt).toLocaleString() : 'N/A'}
                            </Typography>
                          </Box>
                        </Collapse>
                      </TableCell>
                    </TableRow>
                  </React.Fragment>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>Create Compliance Task</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 0.5 }}>
            <Grid item xs={12}>
              <TextField fullWidth label="Title" value={formData.title} onChange={handleFormChange('title')} error={!!formErrors.title} helperText={formErrors.title} />
            </Grid>
            <Grid item xs={12}>
              <TextField fullWidth label="Description" multiline rows={3} value={formData.description} onChange={handleFormChange('description')} error={!!formErrors.description} helperText={formErrors.description} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth error={!!formErrors.department}>
                <InputLabel>Department</InputLabel>
                <Select value={formData.department} label="Department" onChange={handleFormChange('department')}>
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
              <FormControl fullWidth error={!!formErrors.assignedTo}>
                <InputLabel>Assigned To</InputLabel>
                <Select value={formData.assignedTo} label="Assigned To" onChange={handleFormChange('assignedTo')}>
                  {users.map((u) => (
                    <MenuItem key={u._id || u.id} value={u._id || u.id}>{u.name}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Due Date" type="date" value={formData.dueDate} onChange={handleFormChange('dueDate')} InputLabelProps={{ shrink: true }} error={!!formErrors.dueDate} helperText={formErrors.dueDate} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel>Priority</InputLabel>
                <Select value={formData.priority} label="Priority" onChange={handleFormChange('priority')}>
                  <MenuItem value="high">High</MenuItem>
                  <MenuItem value="medium">Medium</MenuItem>
                  <MenuItem value="low">Low</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleCreate} disabled={submitting} startIcon={submitting ? <CircularProgress size={18} /> : null}>
            Create Task
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default ComplianceView;
