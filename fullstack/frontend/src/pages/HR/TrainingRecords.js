import React, { useState, useEffect, useMemo } from 'react';
import {
  Box, Grid, Typography, Paper, Button, Select, MenuItem, InputLabel,
  FormControl, Dialog, DialogTitle, DialogContent, DialogActions,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  TablePagination, TextField, Skeleton, Chip, IconButton, Tooltip,
} from '@mui/material';
import { Add, Download, Close, CheckCircle, Cancel } from '@mui/icons-material';
import { useSnackbar } from 'notistack';
import StatusBadge from '../../components/StatusBadge';
import userService from '../../services/userService';

const COURSE_NAMES = [
  'E-waste Handling & Safety', 'Data Destruction Standards', 'Environmental Compliance',
  'Customer Relationship Management', 'Sales Techniques for Recycling',
  'Inventory Management', 'Quality Control Procedures', 'OSHA Safety Training',
  'Hazardous Material Handling', 'Refurbishment Best Practices',
];

const seedTrainingRecords = [
  { id: 1, employeeName: 'Alice Johnson', courseName: 'E-waste Handling & Safety', dateCompleted: '2025-03-15', status: 'Completed' },
  { id: 2, employeeName: 'Bob Smith', courseName: 'Data Destruction Standards', dateCompleted: '2025-02-28', status: 'Completed' },
  { id: 3, employeeName: 'Carol Davis', courseName: 'Environmental Compliance', dateCompleted: '2025-04-10', status: 'In Progress' },
  { id: 4, employeeName: 'David Wilson', courseName: 'Sales Techniques for Recycling', dateCompleted: '2025-01-20', status: 'Completed' },
  { id: 5, employeeName: 'Eve Martinez', courseName: 'Quality Control Procedures', dateCompleted: '', status: 'Not Started' },
  { id: 6, employeeName: 'Frank Brown', courseName: 'OSHA Safety Training', dateCompleted: '2025-03-01', status: 'Completed' },
  { id: 7, employeeName: 'Grace Lee', courseName: 'Inventory Management', dateCompleted: '', status: 'In Progress' },
  { id: 8, employeeName: 'Henry Taylor', courseName: 'Hazardous Material Handling', dateCompleted: '2025-04-05', status: 'Completed' },
  { id: 9, employeeName: 'Irene Chen', courseName: 'Refurbishment Best Practices', dateCompleted: '', status: 'Not Started' },
  { id: 10, employeeName: 'Jack White', courseName: 'Customer Relationship Management', dateCompleted: '2025-02-15', status: 'Completed' },
  { id: 11, employeeName: 'Karen Adams', courseName: 'Data Destruction Standards', dateCompleted: '2025-04-12', status: 'In Progress' },
  { id: 12, employeeName: 'Leo Garcia', courseName: 'E-waste Handling & Safety', dateCompleted: '2025-03-20', status: 'Completed' },
];

const TRAINING_STATUSES = ['Completed', 'In Progress', 'Not Started'];

const TrainingRecords = () => {
  const { enqueueSnackbar } = useSnackbar();
  const [records, setRecords] = useState(seedTrainingRecords);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [employeeFilter, setEmployeeFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [newRecord, setNewRecord] = useState({
    employeeName: '',
    courseName: '',
    dateCompleted: '',
    status: 'Not Started',
  });

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await userService.getUsers();
        const data = res.data?.data || res.data;
        const items = data.users || data.results || data || [];
        setUsers(Array.isArray(items) ? items : []);
      } catch {
        // Use seed data as fallback
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  const employeeNames = useMemo(() => {
    const names = users.map((u) => u.name || `${u.firstName || ''} ${u.lastName || ''}`.trim()).filter(Boolean);
    const seedNames = [...new Set(seedTrainingRecords.map((r) => r.employeeName))];
    return [...new Set([...names, ...seedNames])];
  }, [users]);

  const filteredRecords = useMemo(() => {
    let list = records;
    if (employeeFilter) list = list.filter((r) => r.employeeName === employeeFilter);
    if (statusFilter) list = list.filter((r) => r.status === statusFilter);
    return list;
  }, [records, employeeFilter, statusFilter]);

  const handleAddRecord = () => {
    if (!newRecord.employeeName || !newRecord.courseName) {
      enqueueSnackbar('Employee name and course name are required', { variant: 'warning' });
      return;
    }
    const record = {
      ...newRecord,
      id: Date.now(),
      dateCompleted: newRecord.status === 'Completed' ? (newRecord.dateCompleted || new Date().toISOString().split('T')[0]) : '',
    };
    setRecords((prev) => [record, ...prev]);
    enqueueSnackbar('Training record added', { variant: 'success' });
    setDialogOpen(false);
    setNewRecord({ employeeName: '', courseName: '', dateCompleted: '', status: 'Not Started' });
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h5">Training Records</Typography>
        <Button variant="contained" startIcon={<Add />} onClick={() => setDialogOpen(true)}>
          Add Training Record
        </Button>
      </Box>

      <Paper sx={{ p: 2, mb: 3 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} sm={6} md={4}>
            <FormControl fullWidth size="small">
              <InputLabel>Employee</InputLabel>
              <Select value={employeeFilter} label="Employee" onChange={(e) => { setEmployeeFilter(e.target.value); setPage(0); }}>
                <MenuItem value="">All</MenuItem>
                {employeeNames.map((name) => <MenuItem key={name} value={name}>{name}</MenuItem>)}
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <FormControl fullWidth size="small">
              <InputLabel>Status</InputLabel>
              <Select value={statusFilter} label="Status" onChange={(e) => { setStatusFilter(e.target.value); setPage(0); }}>
                <MenuItem value="">All</MenuItem>
                {TRAINING_STATUSES.map((s) => <MenuItem key={s} value={s}>{s}</MenuItem>)}
              </Select>
            </FormControl>
          </Grid>
        </Grid>
      </Paper>

      <Paper sx={{ p: 2 }}>
        {loading ? (
          <Box sx={{ p: 3 }}>{[1, 2, 3].map((i) => <Skeleton key={i} variant="text" sx={{ mb: 1 }} />)}</Box>
        ) : (
          <>
            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>Employee</TableCell>
                    <TableCell>Course Name</TableCell>
                    <TableCell>Date Completed</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell>Certificate</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filteredRecords.length === 0 ? (
                    <TableRow><TableCell colSpan={5} align="center">No training records found</TableCell></TableRow>
                  ) : filteredRecords.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((record) => (
                    <TableRow key={record.id}>
                      <TableCell>{record.employeeName}</TableCell>
                      <TableCell>{record.courseName}</TableCell>
                      <TableCell>
                        {record.dateCompleted ? new Date(record.dateCompleted).toLocaleDateString() : '-'}
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={record.status}
                          size="small"
                          color={record.status === 'Completed' ? 'success' : record.status === 'In Progress' ? 'warning' : 'default'}
                        />
                      </TableCell>
                      <TableCell>
                        {record.status === 'Completed' ? (
                          <Tooltip title="Download Certificate">
                            <IconButton size="small" color="primary" onClick={() => enqueueSnackbar('Certificate download - coming soon', { variant: 'info' })}>
                              <Download fontSize="small" />
                            </IconButton>
                          </Tooltip>
                        ) : '-'}
                      </TableCell>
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
          </>
        )}
      </Paper>

      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Add Training Record</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 0.5 }}>
            <Grid item xs={12}>
              <FormControl fullWidth size="small">
                <InputLabel>Employee</InputLabel>
                <Select
                  value={newRecord.employeeName}
                  label="Employee"
                  onChange={(e) => setNewRecord((p) => ({ ...p, employeeName: e.target.value }))}
                >
                  {employeeNames.map((name) => <MenuItem key={name} value={name}>{name}</MenuItem>)}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12}>
              <FormControl fullWidth size="small">
                <InputLabel>Course Name</InputLabel>
                <Select
                  value={newRecord.courseName}
                  label="Course Name"
                  onChange={(e) => setNewRecord((p) => ({ ...p, courseName: e.target.value }))}
                >
                  {COURSE_NAMES.map((c) => <MenuItem key={c} value={c}>{c}</MenuItem>)}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth size="small">
                <InputLabel>Status</InputLabel>
                <Select
                  value={newRecord.status}
                  label="Status"
                  onChange={(e) => setNewRecord((p) => ({ ...p, status: e.target.value }))}
                >
                  {TRAINING_STATUSES.map((s) => <MenuItem key={s} value={s}>{s}</MenuItem>)}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth size="small" type="date" label="Date Completed"
                value={newRecord.dateCompleted}
                onChange={(e) => setNewRecord((p) => ({ ...p, dateCompleted: e.target.value }))}
                InputLabelProps={{ shrink: true }}
                disabled={newRecord.status !== 'Completed'}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleAddRecord}>Add Record</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default TrainingRecords;
