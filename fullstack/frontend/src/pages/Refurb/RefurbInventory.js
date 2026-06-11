import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  Box, Grid, Typography, Paper, Button, TextField, MenuItem, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Skeleton, Dialog, DialogTitle, DialogContent,
  DialogActions, Chip,
} from '@mui/material';
import { Add, PointOfSale } from '@mui/icons-material';
import { useSnackbar } from 'notistack';
import { useAuth } from '../../context/AuthContext';
import StatusBadge from '../../components/StatusBadge';
import refurbService from '../../services/refurbService';
import { formatCurrency, formatDate } from '../../utils/helpers';

const PAYMENT_METHODS = ['Cash', 'Credit Card', 'Debit Card', 'Bank Transfer', 'Finance', 'Other'];

const RefurbInventory = () => {
  const { enqueueSnackbar } = useSnackbar();
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [inventory, setInventory] = useState([]);
  const [saleOpen, setSaleOpen] = useState(false);
  const [selectedDevice, setSelectedDevice] = useState(null);
  const [saleData, setSaleData] = useState({
    customerName: '', salePrice: '', paymentMethod: 'Cash', notes: '',
  });

  const fetchInventory = useCallback(async () => {
    setLoading(true);
    try {
      const res = await refurbService.getRefurbInventory();
      const data = res.data?.data?.inventory || res.data?.inventory || res.data?.data || [];
      setInventory(Array.isArray(data) ? data : []);
    } catch {
      enqueueSnackbar('Failed to load refurbished inventory', { variant: 'error' });
    } finally {
      setLoading(false);
    }
  }, [enqueueSnackbar]);

  useEffect(() => { fetchInventory(); }, [fetchInventory]);

  const openSaleDialog = (dev) => {
    setSelectedDevice(dev);
    setSaleData({ customerName: '', salePrice: dev.estimatedResaleValue || '', paymentMethod: 'Cash', notes: '' });
    setSaleOpen(true);
  };

  const handleRecordSale = async () => {
    if (!saleData.customerName || !saleData.salePrice) {
      enqueueSnackbar('Customer name and sale price are required', { variant: 'warning' });
      return;
    }
    try {
      await refurbService.addResale(selectedDevice._id || selectedDevice.id, {
        customer: saleData.customerName,
        salePrice: Number(saleData.salePrice),
        paymentMethod: saleData.paymentMethod,
        notes: saleData.notes,
      });
      enqueueSnackbar('Sale recorded successfully', { variant: 'success' });
      setSaleOpen(false);
      fetchInventory();
    } catch {
      enqueueSnackbar('Failed to record sale', { variant: 'error' });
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
      <Typography variant="h5" sx={{ mb: 3 }}>Refurbished Inventory</Typography>

      <Paper sx={{ p: 3 }}>
        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>Device ID</TableCell>
                <TableCell>Type</TableCell>
                <TableCell>Brand / Model</TableCell>
                <TableCell>Serial</TableCell>
                <TableCell align="right">Est. Value</TableCell>
                <TableCell align="right">Repair Cost</TableCell>
                <TableCell align="right">Margin</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="center">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {inventory.length === 0 ? (
                <TableRow><TableCell colSpan={9} align="center">No inventory items found</TableCell></TableRow>
              ) : inventory.map((dev) => {
                const estValue = Number(dev.estimatedResaleValue ?? dev.estResaleValue ?? 0);
                const cost = Number(dev.repairCost ?? dev.repair_cost ?? 0);
                const margin = estValue - cost;
                return (
                  <TableRow key={dev._id || dev.id} hover>
                    <TableCell sx={{ fontFamily: 'monospace', fontSize: '0.8125rem' }}>
                      {(dev._id || dev.id || '').slice(-8).toUpperCase()}
                    </TableCell>
                    <TableCell>{dev.deviceType || dev.type || '-'}</TableCell>
                    <TableCell>{(dev.brand || '') + ' / ' + (dev.model || '')}</TableCell>
                    <TableCell>{dev.serialNumber || dev.serial || '-'}</TableCell>
                    <TableCell align="right">{formatCurrency(estValue)}</TableCell>
                    <TableCell align="right">{formatCurrency(cost)}</TableCell>
                    <TableCell align="right">
                      <Chip
                        label={formatCurrency(margin)}
                        size="small"
                        color={margin >= 0 ? 'success' : 'error'}
                        variant="outlined"
                      />
                    </TableCell>
                    <TableCell><StatusBadge status={dev.status || 'Available'} /></TableCell>
                    <TableCell align="center">
                      {dev.status !== 'Sold' && (
                        <Button size="small" variant="contained" startIcon={<PointOfSale />} onClick={() => openSaleDialog(dev)}>
                          Record Sale
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      <Dialog open={saleOpen} onClose={() => setSaleOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Record Sale</DialogTitle>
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
                <TextField label="Customer Name" value={saleData.customerName} onChange={(e) => setSaleData({ ...saleData, customerName: e.target.value })} fullWidth size="small" required />
              </Grid>
              <Grid item xs={12}>
                <TextField label="Sale Price ($)" type="number" value={saleData.salePrice} onChange={(e) => setSaleData({ ...saleData, salePrice: e.target.value })} fullWidth size="small" required inputProps={{ min: 0 }} />
              </Grid>
              <Grid item xs={12}>
                <TextField select label="Payment Method" value={saleData.paymentMethod} onChange={(e) => setSaleData({ ...saleData, paymentMethod: e.target.value })} fullWidth size="small">
                  {PAYMENT_METHODS.map((m) => (<MenuItem key={m} value={m}>{m}</MenuItem>))}
                </TextField>
              </Grid>
              <Grid item xs={12}>
                <TextField label="Notes" value={saleData.notes} onChange={(e) => setSaleData({ ...saleData, notes: e.target.value })} multiline rows={2} fullWidth size="small" />
              </Grid>
            </Grid>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setSaleOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleRecordSale}>Record Sale</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default RefurbInventory;
