import React, { useState, useEffect, useCallback } from 'react';
import {
  Box, Grid, Typography, Paper, Button, TextField, MenuItem, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Skeleton, Dialog, DialogTitle, DialogContent,
  DialogActions, IconButton, Tooltip,
} from '@mui/material';
import { Science, CheckCircle } from '@mui/icons-material';
import { useSnackbar } from 'notistack';
import { useAuth } from '../../context/AuthContext';
import StatusBadge from '../../components/StatusBadge';
import refurbService from '../../services/refurbService';
import { formatDate } from '../../utils/helpers';

const QC_RESULTS = ['Pass', 'Fail', 'Conditional'];

const QualityInspection = () => {
  const { enqueueSnackbar } = useSnackbar();
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [devices, setDevices] = useState([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedDevice, setSelectedDevice] = useState(null);
  const [qcData, setQcData] = useState({
    result: '', inspectionDetails: '', nextSteps: '',
  });

  const fetchDevices = useCallback(async () => {
    setLoading(true);
    try {
      const res = await refurbService.getDevices({ status: 'Quality Check', limit: 200 });
      const data = res.data?.data?.devices || res.data?.devices || res.data?.data || [];
      setDevices(Array.isArray(data) ? data : []);
    } catch {
      enqueueSnackbar('Failed to load devices for QC', { variant: 'error' });
    } finally {
      setLoading(false);
    }
  }, [enqueueSnackbar]);

  useEffect(() => { fetchDevices(); }, [fetchDevices]);

  const openDialog = (dev) => {
    setSelectedDevice(dev);
    setQcData({ result: '', inspectionDetails: '', nextSteps: '' });
    setDialogOpen(true);
  };

  const handleSave = async () => {
    if (!qcData.result) {
      enqueueSnackbar('QC result is required', { variant: 'warning' });
      return;
    }
    try {
      await refurbService.addQualityCheck(selectedDevice._id || selectedDevice.id, {
        result: qcData.result,
        inspectionDetails: qcData.inspectionDetails,
        nextSteps: qcData.nextSteps,
      });
      const nextStatus = qcData.result === 'Pass' ? 'Ready for Resale' : qcData.result === 'Conditional' ? 'Repairing' : 'Rejected';
      await refurbService.updateDeviceStatus(selectedDevice._id || selectedDevice.id, nextStatus);
      enqueueSnackbar(
        qcData.result === 'Pass'
          ? 'QC passed. Device moved to inventory'
          : qcData.result === 'Conditional'
            ? 'QC conditional. Device sent back for repairs'
            : 'QC failed. Device rejected',
        { variant: 'success' }
      );
      setDialogOpen(false);
      fetchDevices();
    } catch {
      enqueueSnackbar('Failed to save QC record', { variant: 'error' });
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
      <Typography variant="h5" sx={{ mb: 3 }}>Quality Inspection</Typography>

      <Paper sx={{ p: 3 }}>
        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>Device ID</TableCell>
                <TableCell>Type</TableCell>
                <TableCell>Brand / Model</TableCell>
                <TableCell>Serial</TableCell>
                <TableCell>Est. Value</TableCell>
                <TableCell>Repair Cost</TableCell>
                <TableCell>Received</TableCell>
                <TableCell align="center">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {devices.length === 0 ? (
                <TableRow><TableCell colSpan={8} align="center">No devices in Quality Check stage</TableCell></TableRow>
              ) : devices.map((dev) => (
                <TableRow key={dev._id || dev.id} hover>
                  <TableCell sx={{ fontFamily: 'monospace', fontSize: '0.8125rem' }}>
                    {(dev._id || dev.id || '').slice(-8).toUpperCase()}
                  </TableCell>
                  <TableCell>{dev.deviceType || dev.type || '-'}</TableCell>
                  <TableCell>{(dev.brand || '') + ' / ' + (dev.model || '')}</TableCell>
                  <TableCell>{dev.serialNumber || dev.serial || '-'}</TableCell>
                  <TableCell>${dev.estimatedResaleValue ?? dev.estResaleValue ?? 0}</TableCell>
                  <TableCell>${dev.repairCost ?? dev.repair_cost ?? 0}</TableCell>
                  <TableCell>{formatDate(dev.receivedDate || dev.createdAt)}</TableCell>
                  <TableCell align="center">
                    <Tooltip title="Perform QC">
                      <IconButton size="small" color="primary" onClick={() => openDialog(dev)}>
                        <Science fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <CheckCircle color="primary" />
            <span>Perform Quality Check</span>
          </Box>
        </DialogTitle>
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
                <TextField select label="QC Result" value={qcData.result} onChange={(e) => setQcData({ ...qcData, result: e.target.value })} fullWidth size="small" required>
                  {QC_RESULTS.map((r) => (<MenuItem key={r} value={r}>{r}</MenuItem>))}
                </TextField>
              </Grid>
              <Grid item xs={12}>
                <TextField label="Inspection Details" value={qcData.inspectionDetails} onChange={(e) => setQcData({ ...qcData, inspectionDetails: e.target.value })} multiline rows={3} fullWidth size="small" placeholder="Describe quality findings..." />
              </Grid>
              <Grid item xs={12}>
                <TextField label="Next Steps" value={qcData.nextSteps} onChange={(e) => setQcData({ ...qcData, nextSteps: e.target.value })} multiline rows={2} fullWidth size="small" />
              </Grid>
            </Grid>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleSave}>Submit QC</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default QualityInspection;
