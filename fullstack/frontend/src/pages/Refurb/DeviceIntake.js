import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  Box, Grid, Typography, Paper, Button, TextField, MenuItem, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Skeleton, IconButton, Tooltip, Chip,
} from '@mui/material';
import { Add, Visibility, Edit, ArrowForward, Cancel } from '@mui/icons-material';
import { useSnackbar } from 'notistack';
import { useAuth } from '../../context/AuthContext';
import StatusBadge from '../../components/StatusBadge';
import refurbService from '../../services/refurbService';
import { formatDate } from '../../utils/helpers';
import DeviceForm from './DeviceForm';

const DEVICE_TYPES = ['Laptop', 'Desktop', 'Phone', 'Tablet', 'Monitor', 'Printer', 'Server', 'Network Equipment', 'Other'];
const CONDITIONS = ['Excellent', 'Good', 'Fair', 'Poor', 'Damaged'];

const DeviceIntake = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { enqueueSnackbar } = useSnackbar();
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [devices, setDevices] = useState([]);
  const [formOpen, setFormOpen] = useState(false);
  const [editDevice, setEditDevice] = useState(null);
  const [filterStatus, setFilterStatus] = useState(searchParams.get('status') || '');
  const [filterType, setFilterType] = useState(searchParams.get('type') || '');
  const [filterBrand, setFilterBrand] = useState('');
  const [filterCondition, setFilterCondition] = useState('');

  const fetchDevices = useCallback(async () => {
    setLoading(true);
    try {
      const params = { limit: 200 };
      if (filterStatus) params.status = filterStatus;
      if (filterType) params.deviceType = filterType;
      if (filterBrand) params.brand = filterBrand;
      if (filterCondition) params.condition = filterCondition;
      const res = await refurbService.getDevices(params);
      const data = res.data?.data?.devices || res.data?.devices || res.data?.data || [];
      setDevices(Array.isArray(data) ? data : []);
    } catch {
      enqueueSnackbar('Failed to load devices', { variant: 'error' });
    } finally {
      setLoading(false);
    }
  }, [enqueueSnackbar, filterStatus, filterType, filterBrand, filterCondition]);

  useEffect(() => {
    if (searchParams.get('action') === 'new') {
      setEditDevice(null);
      setFormOpen(true);
    }
    fetchDevices();
  }, [searchParams, fetchDevices]);

  const filteredDevices = useMemo(() => devices, [devices]);

  const handleOpenCreate = () => {
    setEditDevice(null);
    setFormOpen(true);
  };

  const handleOpenEdit = (dev) => {
    setEditDevice(dev);
    setFormOpen(true);
  };

  const handleFormSave = () => {
    setFormOpen(false);
    fetchDevices();
  };

  const handleAdvanceStage = async (dev) => {
    const stages = ['Received', 'Testing', 'Repair Evaluation', 'Repairing', 'Quality Check', 'Ready for Resale'];
    const idx = stages.indexOf(dev.status);
    if (idx < 0 || idx >= stages.length - 1) return;
    const nextStatus = stages[idx + 1];
    try {
      await refurbService.updateDeviceStatus(dev._id || dev.id, nextStatus);
      enqueueSnackbar(`Device advanced to ${nextStatus}`, { variant: 'success' });
      fetchDevices();
    } catch {
      enqueueSnackbar('Failed to advance device', { variant: 'error' });
    }
  };

  const handleReject = async (dev) => {
    try {
      await refurbService.updateDeviceStatus(dev._id || dev.id, 'Rejected');
      enqueueSnackbar('Device rejected', { variant: 'success' });
      fetchDevices();
    } catch {
      enqueueSnackbar('Failed to reject device', { variant: 'error' });
    }
  };

  if (loading) {
    return (
      <Grid container spacing={3}>
        {[1, 2].map((i) => (
          <Grid item xs={12} key={i}><Paper sx={{ p: 3 }}><Skeleton variant="text" /><Skeleton variant="text" width="80%" /></Paper></Grid>
        ))}
      </Grid>
    );
  }

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h5">Device Intake</Typography>
        <Button variant="contained" startIcon={<Add />} onClick={handleOpenCreate}>Register New Device</Button>
      </Box>

      <Paper sx={{ p: 2, mb: 3 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} sm={3}>
            <TextField select label="Status" value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} fullWidth size="small">
              <MenuItem value="">All Statuses</MenuItem>
              <MenuItem value="Received">Received</MenuItem>
              <MenuItem value="Testing">Testing</MenuItem>
              <MenuItem value="Repair Evaluation">Repair Evaluation</MenuItem>
              <MenuItem value="Repairing">Repairing</MenuItem>
              <MenuItem value="Quality Check">Quality Check</MenuItem>
              <MenuItem value="Ready for Resale">Ready for Resale</MenuItem>
              <MenuItem value="Rejected">Rejected</MenuItem>
              <MenuItem value="Sold">Sold</MenuItem>
            </TextField>
          </Grid>
          <Grid item xs={12} sm={3}>
            <TextField select label="Type" value={filterType} onChange={(e) => setFilterType(e.target.value)} fullWidth size="small">
              <MenuItem value="">All Types</MenuItem>
              {DEVICE_TYPES.map((t) => (<MenuItem key={t} value={t}>{t}</MenuItem>))}
            </TextField>
          </Grid>
          <Grid item xs={12} sm={3}>
            <TextField label="Brand" value={filterBrand} onChange={(e) => setFilterBrand(e.target.value)} fullWidth size="small" />
          </Grid>
          <Grid item xs={12} sm={3}>
            <TextField select label="Condition" value={filterCondition} onChange={(e) => setFilterCondition(e.target.value)} fullWidth size="small">
              <MenuItem value="">All Conditions</MenuItem>
              {CONDITIONS.map((c) => (<MenuItem key={c} value={c}>{c}</MenuItem>))}
            </TextField>
          </Grid>
        </Grid>
      </Paper>

      <Paper sx={{ p: 3 }}>
        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>Device ID</TableCell>
                <TableCell>Type</TableCell>
                <TableCell>Brand / Model</TableCell>
                <TableCell>Serial</TableCell>
                <TableCell>Condition</TableCell>
                <TableCell>Received Date</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="center">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredDevices.length === 0 ? (
                <TableRow><TableCell colSpan={8} align="center">No devices found</TableCell></TableRow>
              ) : filteredDevices.map((dev) => (
                <TableRow key={dev._id || dev.id} hover>
                  <TableCell sx={{ fontFamily: 'monospace', fontSize: '0.8125rem' }}>
                    {(dev._id || dev.id || '').slice(-8).toUpperCase()}
                  </TableCell>
                  <TableCell>{dev.deviceType || dev.type || '-'}</TableCell>
                  <TableCell>{(dev.brand || '') + ' / ' + (dev.model || '')}</TableCell>
                  <TableCell>{dev.serialNumber || dev.serial || '-'}</TableCell>
                  <TableCell><Chip label={dev.condition || '-'} size="small" variant="outlined" /></TableCell>
                  <TableCell>{formatDate(dev.receivedDate || dev.createdAt)}</TableCell>
                  <TableCell><StatusBadge status={dev.status} /></TableCell>
                  <TableCell align="center">
                    <Box sx={{ display: 'flex', gap: 0.5, justifyContent: 'center' }}>
                      <Tooltip title="View"><IconButton size="small" onClick={() => handleOpenEdit(dev)}><Visibility fontSize="small" /></IconButton></Tooltip>
                      <Tooltip title="Edit"><IconButton size="small" onClick={() => handleOpenEdit(dev)}><Edit fontSize="small" /></IconButton></Tooltip>
                      {dev.status !== 'Rejected' && dev.status !== 'Sold' && (
                        <Tooltip title="Advance Stage"><IconButton size="small" color="primary" onClick={() => handleAdvanceStage(dev)}><ArrowForward fontSize="small" /></IconButton></Tooltip>
                      )}
                      {dev.status !== 'Rejected' && dev.status !== 'Sold' && (
                        <Tooltip title="Reject"><IconButton size="small" color="error" onClick={() => handleReject(dev)}><Cancel fontSize="small" /></IconButton></Tooltip>
                      )}
                    </Box>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      <DeviceForm
        open={formOpen}
        onClose={() => setFormOpen(false)}
        onSave={handleFormSave}
        device={editDevice}
      />
    </Box>
  );
};

export default DeviceIntake;
