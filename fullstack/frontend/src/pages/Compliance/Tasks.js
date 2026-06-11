import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  Box, Typography, Button, TextField, Select, MenuItem, FormControl, InputLabel,
  Dialog, DialogTitle, DialogContent, DialogActions, Grid, Paper,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  TablePagination, TableSortLabel, Chip, IconButton, Tooltip, CircularProgress,
  Alert,
} from '@mui/material';
import {
  Refresh, CloudUpload, Visibility, CheckCircle, Edit,
} from '@mui/icons-material';
import { useSnackbar } from 'notistack';
import { useSearchParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import StatusBadge from '../../components/StatusBadge';
import TaskDetail from './TaskDetail';
import complianceService from '../../services/complianceService';
import userService from '../../services/userService';

const Tasks = () => {
  const { enqueueSnackbar } = useSnackbar();
  const { user, isSuperAdmin } = useAuth();
  const [searchParams] = useSearchParams();
  const [tasks, setTasks] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [orderBy, setOrderBy] = useState('createdAt');
  const [order, setOrder] = useState('desc');
  const [filters, setFilters] = useState({
    status: searchParams.get('status') || '',
    priority: '',
    department: '',
    search: '',
  });
  const [selectedTask, setSelectedTask] = useState(null);
  const [detailOpen, setDetailOpen] = useState(false);
  const [statusDialogOpen, setStatusDialogOpen] = useState(false);
  const [statusTask, setStatusTask] = useState(null);
  const [newStatus, setNewStatus] = useState('');
  const [statusNotes, setStatusNotes] = useState('');
  const [updating, setUpdating] = useState(false);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const params = { page: page + 1, limit: rowsPerPage, sort: orderBy, order };
      if (filters.status) params.status = filters.status;
      if (filters.priority) params.priority = filters.priority;
      if (filters.department) params.department = filters.department;
      if (filters.search) params.search = filters.search;

      const [tasksRes, usersRes] = await Promise.allSettled([
        complianceService.getTasks(params),
        userService.getUsers({ limit: 100 }),
      ]);

      const tasksData = tasksRes.value?.data?.data?.tasks || tasksRes.value?.data?.tasks || tasksRes.value?.data?.data || [];
      setTasks(Array.isArray(tasksData) ? tasksData : []);

      const usersData = usersRes.value?.data?.data?.users || usersRes.value?.data?.users || usersRes.value?.data?.data || [];
      setUsers(Array.isArray(usersData) ? usersData : []);
    } catch {
      enqueueSnackbar('Failed to load tasks', { variant: 'error' });
    } finally {
      setLoading(false);
    }
  }, [filters, page, rowsPerPage, orderBy, order, enqueueSnackbar]);

  useEffect(() => { fetchData(); }, [fetchData]);

  const handleSort = (column) => {
    const isAsc = orderBy === column && order === 'asc';
    setOrder(isAsc ? 'desc' : 'asc');
    setOrderBy(column);
  };

  const handleFilterChange = (field) => (e) => {
    setFilters((prev) => ({ ...prev, [field]: e.target.value }));
    setPage(0);
  };

  const getUserName = (userId) => {
    const u = users.find((u) => u._id === userId || u.id === userId);
    return u ? u.name : userId || 'Unassigned';
  };

  const getPriorityColor = (priority) => {
    switch (priority?.toLowerCase()) {
      case 'high': return 'error';
      case 'medium': return 'warning';
      case 'low': return 'success';
      default: return 'default';
    }
  };

  const handleRowClick = (task) => {
    setSelectedTask(task);
    setDetailOpen(true);
  };

  const handleOpenStatusUpdate = (task, e) => {
    e.stopPropagation();
    setStatusTask(task);
    setNewStatus(task.status || '');
    setStatusNotes('');
    setStatusDialogOpen(true);
  };

  const handleUpdateStatus = async () => {
    if (!statusTask || !newStatus) return;
    setUpdating(true);
    try {
      await complianceService.updateTaskStatus(statusTask._id || statusTask.id, newStatus);
      if (statusNotes) {
        await complianceService.updateTask(statusTask._id || statusTask.id, { notes: statusNotes });
      }
      enqueueSnackbar('Status updated successfully', { variant: 'success' });
      setStatusDialogOpen(false);
      fetchData();
    } catch (err) {
      enqueueSnackbar(err.response?.data?.message || 'Failed to update status', { variant: 'error' });
    } finally {
      setUpdating(false);
    }
  };

  const handleEvidenceUploaded = () => {
    fetchData();
    if (selectedTask) {
      const updated = tasks.find((t) => (t._id || t.id) === (selectedTask._id || selectedTask.id));
      if (updated) setSelectedTask(updated);
    }
  };

  const filteredTasks = useMemo(() => {
    if (!tasks) return [];
    let result = [...tasks];
    if (filters.search) {
      const q = filters.search.toLowerCase();
      result = result.filter((t) =>
        t.title?.toLowerCase().includes(q) ||
        (t._id || t.id || '').toLowerCase().includes(q)
      );
    }
    return result;
  }, [tasks, filters.search]);

  const sortedTasks = useMemo(() => {
    const arr = [...filteredTasks];
    arr.sort((a, b) => {
      let aVal = a[orderBy];
      let bVal = b[orderBy];
      if (orderBy === 'dueDate' || orderBy === 'createdAt') {
        aVal = aVal ? new Date(aVal).getTime() : 0;
        bVal = bVal ? new Date(bVal).getTime() : 0;
      }
      if (typeof aVal === 'string') {
        aVal = aVal.toLowerCase();
        bVal = (bVal || '').toLowerCase();
      }
      if (aVal == null) aVal = '';
      if (bVal == null) bVal = '';
      if (aVal < bVal) return order === 'asc' ? -1 : 1;
      if (aVal > bVal) return order === 'asc' ? 1 : -1;
      return 0;
    });
    return arr;
  }, [filteredTasks, orderBy, order]);

  const paginatedTasks = sortedTasks.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  const columns = [
    { id: '_id', label: 'Task ID', minWidth: 100 },
    { id: 'title', label: 'Title', minWidth: 180 },
    { id: 'department', label: 'Department', minWidth: 120 },
    { id: 'assignedTo', label: 'Assigned To', minWidth: 130 },
    { id: 'dueDate', label: 'Due Date', minWidth: 110 },
    { id: 'priority', label: 'Priority', minWidth: 90 },
    { id: 'status', label: 'Status', minWidth: 100 },
  ];

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h5">Compliance Tasks</Typography>
        <Button variant="outlined" startIcon={<Refresh />} onClick={() => fetchData()}>Refresh</Button>
      </Box>

      <Paper sx={{ p: 2, mb: 3 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} sm={6} md={3}>
            <TextField
              fullWidth size="small" placeholder="Search tasks..."
              value={filters.search}
              onChange={handleFilterChange('search')}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <FormControl fullWidth size="small">
              <InputLabel>Status</InputLabel>
              <Select value={filters.status} label="Status" onChange={handleFilterChange('status')}>
                <MenuItem value="">All</MenuItem>
                <MenuItem value="open">Open</MenuItem>
                <MenuItem value="in-progress">In Progress</MenuItem>
                <MenuItem value="in_progress">In Progress</MenuItem>
                <MenuItem value="verified">Verified</MenuItem>
                <MenuItem value="completed">Completed</MenuItem>
                <MenuItem value="overdue">Overdue</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <FormControl fullWidth size="small">
              <InputLabel>Priority</InputLabel>
              <Select value={filters.priority} label="Priority" onChange={handleFilterChange('priority')}>
                <MenuItem value="">All</MenuItem>
                <MenuItem value="high">High</MenuItem>
                <MenuItem value="medium">Medium</MenuItem>
                <MenuItem value="low">Low</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <FormControl fullWidth size="small">
              <InputLabel>Department</InputLabel>
              <Select value={filters.department} label="Department" onChange={handleFilterChange('department')}>
                <MenuItem value="">All</MenuItem>
                <MenuItem value="HR">HR</MenuItem>
                <MenuItem value="BD">BD</MenuItem>
                <MenuItem value="COMPLIANCE">Compliance</MenuItem>
                <MenuItem value="ACCOUNTS">Accounts</MenuItem>
                <MenuItem value="OSCM">OSCM</MenuItem>
                <MenuItem value="REFURB">Refurb</MenuItem>
              </Select>
            </FormControl>
          </Grid>
        </Grid>
      </Paper>

      <Paper>
        <TableContainer>
          <Table stickyHeader>
            <TableHead>
              <TableRow>
                {columns.map((col) => (
                  <TableCell
                    key={col.id}
                    style={{ minWidth: col.minWidth }}
                    sortDirection={orderBy === col.id ? order : false}
                  >
                    <TableSortLabel
                      active={orderBy === col.id}
                      direction={orderBy === col.id ? order : 'asc'}
                      onClick={() => handleSort(col.id)}
                    >
                      {col.label}
                    </TableSortLabel>
                  </TableCell>
                ))}
                <TableCell align="center" sx={{ minWidth: 120 }}>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={columns.length + 1} align="center" sx={{ py: 4 }}>
                    <CircularProgress />
                  </TableCell>
                </TableRow>
              ) : paginatedTasks.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={columns.length + 1} align="center" sx={{ py: 4 }}>
                    <Typography color="text.secondary">No compliance tasks found</Typography>
                  </TableCell>
                </TableRow>
              ) : paginatedTasks.map((task) => (
                <TableRow
                  key={task._id || task.id}
                  hover
                  sx={{ cursor: 'pointer' }}
                  onClick={() => handleRowClick(task)}
                >
                  <TableCell sx={{ fontSize: '0.8125rem', fontFamily: 'monospace' }}>
                    {(task._id || task.id || '').slice(-8).toUpperCase()}
                  </TableCell>
                  <TableCell sx={{ fontWeight: 500 }}>{task.title}</TableCell>
                  <TableCell>{task.department || '-'}</TableCell>
                  <TableCell>{getUserName(task.assignedTo)}</TableCell>
                  <TableCell>
                    {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : '-'}
                  </TableCell>
                  <TableCell>
                    <Chip label={task.priority} size="small" color={getPriorityColor(task.priority)} />
                  </TableCell>
                  <TableCell><StatusBadge status={task.status} /></TableCell>
                  <TableCell align="center">
                    <Box sx={{ display: 'flex', gap: 0.5, justifyContent: 'center' }}>
                      <Tooltip title="Update Status">
                        <IconButton size="small" onClick={(e) => handleOpenStatusUpdate(task, e)}>
                          <Edit fontSize="small" />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Upload Evidence">
                        <IconButton size="small" onClick={(e) => {
                          e.stopPropagation();
                          setSelectedTask(task);
                          setDetailOpen(true);
                        }}>
                          <CloudUpload fontSize="small" />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="View Details">
                        <IconButton size="small" onClick={(e) => {
                          e.stopPropagation();
                          handleRowClick(task);
                        }}>
                          <Visibility fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    </Box>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
        <TablePagination
          component="div"
          count={sortedTasks.length}
          page={page}
          onPageChange={(e, p) => setPage(p)}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={(e) => { setRowsPerPage(parseInt(e.target.value, 10)); setPage(0); }}
          rowsPerPageOptions={[5, 10, 25, 50]}
        />
      </Paper>

      <TaskDetail
        open={detailOpen}
        task={selectedTask}
        users={users}
        onClose={() => { setDetailOpen(false); setSelectedTask(null); }}
        onUpdate={handleEvidenceUploaded}
      />

      <Dialog open={statusDialogOpen} onClose={() => setStatusDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Update Task Status</DialogTitle>
        <DialogContent>
          <Typography variant="subtitle2" sx={{ mb: 2 }}>
            {statusTask?.title}
          </Typography>
          <FormControl fullWidth sx={{ mb: 2 }}>
            <InputLabel>New Status</InputLabel>
            <Select value={newStatus} label="New Status" onChange={(e) => setNewStatus(e.target.value)}>
              <MenuItem value="open">Open</MenuItem>
              <MenuItem value="in-progress">In Progress</MenuItem>
              <MenuItem value="in_progress">In Progress</MenuItem>
              <MenuItem value="verified">Verified</MenuItem>
              <MenuItem value="completed">Completed</MenuItem>
              <MenuItem value="overdue">Overdue</MenuItem>
            </Select>
          </FormControl>
          <TextField
            fullWidth label="Notes (optional)" multiline rows={3}
            value={statusNotes} onChange={(e) => setStatusNotes(e.target.value)}
          />
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setStatusDialogOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleUpdateStatus} disabled={updating || !newStatus} startIcon={updating ? <CircularProgress size={18} /> : null}>
            Update
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Tasks;
