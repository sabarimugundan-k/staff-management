import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  Box, Grid, Typography, Paper, Button, TextField, MenuItem, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Skeleton, Dialog, DialogTitle, DialogContent,
  DialogActions, IconButton, Tooltip,
} from '@mui/material';
import { Add, Science } from '@mui/icons-material';
import { useSnackbar } from 'notistack';
import { useAuth } from '../../context/AuthContext';
import StatusBadge from '../../components/StatusBadge';
import refurbService from '../../services/refurbService';
import { formatDate } from '../../utils/helpers';

const TEST_CATEGORIES = ['Hardware', 'Software', 'Display', 'Battery', 'Network', 'Diagnostic', 'Safety'];
const TEST_RESULTS = ['Pass', 'Pass with Issues', 'Fail'];

const TestingRecords = () => {
  const { enqueueSnackbar } = useSnackbar();
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [devices, setDevices] = useState([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedDevice, setSelectedDevice] = useState(null);
  const [testData, setTestData] = useState({
    testCategory: '', result: '', details: '', nextSteps: '',
  });

  const fetchDevices = useCallback(async () => {
    setLoading(true);
    try {
      const res = await refurbService.getDevices({ status: 'Received,Testing', limit: 200 });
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
    setTestData({ testCategory: '', result: '', details: '', nextSteps: '' });
    setDialogOpen(true);
  };

  const handleSaveTest = async () => {
    if (!testData.testCategory || !testData.result) {
      enqueueSnackbar('Test category and result are required', { variant: 'warning' });
      return;
    }
    try {
      await refurbService.addTestingRecord(selectedDevice._id || selectedDevice.id, {
        testCategory: testData.testCategory,
        result: testData.result,
        details: testData.details,
        nextSteps: testData.nextSteps,
      });
      const nextStatus = testData.result === 'Fail' ? 'Rejected' : 'Repair Evaluation';
      await refurbService.updateDeviceStatus(selectedDevice._id || selectedDevice.id, nextStatus);
      enqueueSnackbar(`Test recorded. Device ${testData.result === 'Fail' ? 'rejected' : 'moved to Repair Evaluation'}`, { variant: 'success' });
      setDialogOpen(false);
      fetchDevices();
    } catch {
      enqueueSnackbar('Failed to record test', { variant: 'error' });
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
      <Typography variant="h5" sx={{ mb: 3 }}>Testing Records</Typography>

      <Paper sx={{ p: 3 }}>
        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>Device ID</TableCell>
                <TableCell>Type</TableCell>
                <TableCell>Brand / Model</TableCell>
                <TableCell>Serial</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Last Test</TableCell>
                <TableCell align="center">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {devices.length === 0 ? (
                <TableRow><TableCell colSpan={7} align="center">No devices pending testing</TableCell></TableRow>
              ) : devices.map((dev) => {
                const tests = dev.testRecords || dev.testingRecords || dev.tests || [];
                const lastTest = tests.length > 0 ? tests[tests.length - 1] : null;
                return (
                  <TableRow key={dev._id || dev.id} hover>
                    <TableCell sx={{ fontFamily: 'monospace', fontSize: '0.8125rem' }}>
                      {(dev._id || dev.id || '').slice(-8).toUpperCase()}
                    </TableCell>
                    <TableCell>{dev.deviceType || dev.type || '-'}</TableCell>
                    <TableCell>{(dev.brand || '') + ' / ' + (dev.model || '')}</TableCell>
                    <TableCell>{dev.serialNumber || dev.serial || '-'}</TableCell>
                    <TableCell><StatusBadge status={dev.status} /></TableCell>
                    <TableCell>
                      {lastTest ? (
                        <Box>
                          <Typography variant="caption">{lastTest.testCategory || lastTest.category}</Typography>
                          <StatusBadge status={lastTest.result || lastTest.status} size="small" />
                        </Box>
                      ) : '-'}
                    </TableCell>
                    <TableCell align="center">
                      <Tooltip title="Add Test Record">
                        <IconButton size="small" color="primary" onClick={() => openDialog(dev)}>
                          <Add fontSize="small" />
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
        <DialogTitle>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Science color="primary" />
            <span>Add Test Record</span>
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
                <TextField select label="Test Category" value={testData.testCategory} onChange={(e) => setTestData({ ...testData, testCategory: e.target.value })} fullWidth size="small" required>
                  {TEST_CATEGORIES.map((c) => (<MenuItem key={c} value={c}>{c}</MenuItem>))}
                </TextField>
              </Grid>
              <Grid item xs={12}>
                <TextField select label="Result" value={testData.result} onChange={(e) => setTestData({ ...testData, result: e.target.value })} fullWidth size="small" required>
                  {TEST_RESULTS.map((r) => (<MenuItem key={r} value={r}>{r}</MenuItem>))}
                </TextField>
              </Grid>
              <Grid item xs={12}>
                <TextField label="Details" value={testData.details} onChange={(e) => setTestData({ ...testData, details: e.target.value })} multiline rows={3} fullWidth size="small" placeholder="Test observations and findings..." />
              </Grid>
              <Grid item xs={12}>
                <TextField label="Next Steps" value={testData.nextSteps} onChange={(e) => setTestData({ ...testData, nextSteps: e.target.value })} multiline rows={2} fullWidth size="small" />
              </Grid>
            </Grid>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleSaveTest}>Save Test Record</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default TestingRecords;
