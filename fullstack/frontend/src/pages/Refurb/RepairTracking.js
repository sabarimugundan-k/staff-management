import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  Box, Grid, Typography, Paper, Button, TextField, MenuItem, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Skeleton, Dialog, DialogTitle, DialogContent,
  DialogActions, IconButton, Tooltip,
} from '@mui/material';
import { Add, Build } from '@mui/icons-material';
import { useSnackbar } from 'notistack';
import { useAuth } from '../../context/AuthContext';
import StatusBadge from '../../components/StatusBadge';
import refurbService from '../../services/refurbService';
import { formatCurrency, formatDate } from '../../utils/helpers';

const REPAIR_STATUSES = ['Pending', 'In Progress', 'Completed'];

const RepairTracking = () => {
  const { enqueueSnackbar } = useSnackbar();
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [devices, setDevices] = useState([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedDevice, setSelectedDevice] = useState(null);
  const [formData, setFormData] = useState({
    partsReplaced: '', cost: '', status: 'Pending', workDescription: '',
  });

  const fetchDevices = useCallback(async () => {
    setLoading(true);
    try {
      const res = await refurbService.getDevices({ status: 'Repair Evaluation,Repairing', limit: 200 });
      const data = res.data?.data?.devices || res.data?.devices || res.data?.data || [];
      setDevices(Array.isArray(data) ? data : []);
    } catch {
      enqueueSnackbar('Failed to load devices', { variant: 'error' });
    } finally {
      setLoading(false);
    }
  }, [enqueueSnackbar]);

  useEffect(() => { fetchDevices(); }, [fetchDevices]);

  const openDialog = (dev) => {
    setSelectedDevice(dev);
    setFormData({ partsReplaced: '', cost: '', status: 'Pending', workDescription: '' });
    setDialogOpen(true);
  };

  const handleSave = async () => {
    if (!formData.cost) {
      enqueueSnackbar('Repair cost is required', { variant: 'warning' });
      return;
    }
    try {
      await refurbService.addRepairRecord(selectedDevice._id || selectedDevice.id, {
        partsReplaced: formData.partsReplaced,
        cost: Number(formData.cost),
        status: formData.status,
        workDescription: formData.workDescription,
      });
      let nextStatus = formData.status === 'Completed' ? 'Quality Check' : 'Repairing';
      await refurbService.updateDeviceStatus(selectedDevice._id || selectedDevice.id, nextStatus);
      enqueueSnackbar(
        formData.status === 'Completed'
          ? 'Repair completed. Device moved to Quality Check'
          : 'Repair record added',
        { variant: 'success' }
      );
      setDialogOpen(false);
      fetchDevices();
    } catch {
      enqueueSnackbar('Failed to save repair record', { variant: 'error' });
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
      <Typography variant="h5" sx={{ mb: 3 }}>Repair Tracking</Typography>

      <Paper sx={{ p: 3 }}>
        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>Device ID</TableCell>
                <TableCell>Type</TableCell>
                <TableCell>Brand / Model</TableCell>
                <TableCell>Parts Replaced</TableCell>
                <TableCell align="right">Cost</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Date</TableCell>
                <TableCell align="center">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {devices.length === 0 ? (
                <TableRow><TableCell colSpan={8} align="center">No devices pending repair</TableCell></TableRow>
              ) : devices.map((dev) => {
                const repairs = dev.repairRecords || dev.repairs || [];
                const lastRepair = repairs.length > 0 ? repairs[repairs.length - 1] : null;
                return (
                  <TableRow key={dev._id || dev.id} hover>
                    <TableCell sx={{ fontFamily: 'monospace', fontSize: '0.8125rem' }}>
                      {(dev._id || dev.id || '').slice(-8).toUpperCase()}
                    </TableCell>
                    <TableCell>{dev.deviceType || dev.type || '-'}</TableCell>
                    <TableCell>{(dev.brand || '') + ' / ' + (dev.model || '')}</TableCell>
                    <TableCell>{lastRepair?.partsReplaced || lastRepair?.parts || '-'}</TableCell>
                    <TableCell align="right">{formatCurrency(lastRepair?.cost || 0)}</TableCell>
                    <TableCell><StatusBadge status={dev.status} /></TableCell>
                    <TableCell>{formatDate(lastRepair?.date || lastRepair?.createdAt)}</TableCell>
                    <TableCell align="center">
                      <Tooltip title="Add Repair Record">
                        <IconButton size="small" color="primary" onClick={() => openDialog(dev)}>
                          <Build fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Add Repair Record</DialogTitle>
        <DialogContent dividers>
          {selectedDevice && (
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <Typography variant="caption" color="text.secondary">Device</Typography>
                <Typography variant="body2">
                  {(selectedDevice._id || selectedDevice.id || '').slice(-8).toUpperCase()} - {selectedDevice.deviceType || selectedDevice.type} {selectedDevice.brand} {selectedDevice.model}
                </Typography>
              </Grid>
              <Grid item xs={12}>
                <TextField label="Parts Replaced" value={formData.partsReplaced} onChange={(e) => setFormData({ ...formData, partsReplaced: e.target.value })} fullWidth size="small" placeholder="e.g., Screen, Battery, Keyboard" />
              </Grid>
              <Grid item xs={12}>
                <TextField label="Cost ($)" type="number" value={formData.cost} onChange={(e) => setFormData({ ...formData, cost: e.target.value })} fullWidth size="small" required inputProps={{ min: 0 }} />
              </Grid>
              <Grid item xs={12}>
                <TextField select label="Status" value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })} fullWidth size="small">
                  {REPAIR_STATUSES.map((s) => (<MenuItem key={s} value={s}>{s}</MenuItem>))}
                </TextField>
              </Grid>
              <Grid item xs={12}>
                <TextField label="Work Description" value={formData.workDescription} onChange={(e) => setFormData({ ...formData, workDescription: e.target.value })} multiline rows={3} fullWidth size="small" />
              </Grid>
            </Grid>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleSave}>Save Repair</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default RepairTracking;
