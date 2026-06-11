import React, { useState, useEffect } from 'react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField, MenuItem, Grid,
} from '@mui/material';
import { useSnackbar } from 'notistack';
import refurbService from '../../services/refurbService';

const DEVICE_TYPES = ['Laptop', 'Desktop', 'Phone', 'Tablet', 'Monitor', 'Printer', 'Server', 'Network Equipment', 'Other'];
const BRANDS = ['Dell', 'HP', 'Lenovo', 'Apple', 'Samsung', 'Microsoft', 'Acer', 'ASUS', 'IBM', 'Cisco', 'Other'];
const CONDITIONS = ['Excellent', 'Good', 'Fair', 'Poor', 'Damaged'];

const DeviceForm = ({ open, onClose, onSave, device }) => {
  const { enqueueSnackbar } = useSnackbar();
  const isEdit = !!device;
  const [formData, setFormData] = useState({
    deviceType: '', brand: '', model: '', serialNumber: '', condition: '',
    estimatedResaleValue: '', repairCost: '', receivedDate: new Date().toISOString().split('T')[0],
    source: '', notes: '',
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (device) {
      setFormData({
        deviceType: device.deviceType || device.type || '',
        brand: device.brand || '',
        model: device.model || '',
        serialNumber: device.serialNumber || device.serial || '',
        condition: device.condition || '',
        estimatedResaleValue: device.estimatedResaleValue ?? device.estResaleValue ?? '',
        repairCost: device.repairCost ?? device.repair_cost ?? '',
        receivedDate: device.receivedDate ? new Date(device.receivedDate).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
        source: device.source || '',
        notes: device.notes || '',
      });
    } else {
      setFormData({
        deviceType: '', brand: '', model: '', serialNumber: '', condition: '',
        estimatedResaleValue: '', repairCost: '', receivedDate: new Date().toISOString().split('T')[0],
        source: '', notes: '',
      });
    }
  }, [device]);

  const handleChange = (field) => (e) => {
    setFormData({ ...formData, [field]: e.target.value });
  };

  const handleSave = async () => {
    if (!formData.deviceType || !formData.brand || !formData.serialNumber) {
      enqueueSnackbar('Device Type, Brand, and Serial Number are required', { variant: 'warning' });
      return;
    }
    setSaving(true);
    try {
      if (isEdit) {
        await refurbService.updateDevice(device._id || device.id, formData);
        enqueueSnackbar('Device updated successfully', { variant: 'success' });
      } else {
        await refurbService.createDevice({ ...formData, status: 'Received' });
        enqueueSnackbar('Device registered successfully', { variant: 'success' });
      }
      onSave();
    } catch {
      enqueueSnackbar('Failed to save device', { variant: 'error' });
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>{isEdit ? 'Edit Device' : 'Register New Device'}</DialogTitle>
      <DialogContent dividers>
        <Grid container spacing={2} sx={{ mt: 0.5 }}>
          <Grid item xs={12} sm={6}>
            <TextField select label="Device Type" value={formData.deviceType} onChange={handleChange('deviceType')} fullWidth size="small" required>
              {DEVICE_TYPES.map((t) => (<MenuItem key={t} value={t}>{t}</MenuItem>))}
            </TextField>
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField select label="Brand" value={formData.brand} onChange={handleChange('brand')} fullWidth size="small" required>
              {BRANDS.map((b) => (<MenuItem key={b} value={b}>{b}</MenuItem>))}
            </TextField>
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField label="Model" value={formData.model} onChange={handleChange('model')} fullWidth size="small" />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField label="Serial Number" value={formData.serialNumber} onChange={handleChange('serialNumber')} fullWidth size="small" required />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField select label="Condition" value={formData.condition} onChange={handleChange('condition')} fullWidth size="small">
              {CONDITIONS.map((c) => (<MenuItem key={c} value={c}>{c}</MenuItem>))}
            </TextField>
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField label="Est. Resale Value ($)" type="number" value={formData.estimatedResaleValue} onChange={handleChange('estimatedResaleValue')} fullWidth size="small" inputProps={{ min: 0 }} />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField label="Repair Cost ($)" type="number" value={formData.repairCost} onChange={handleChange('repairCost')} fullWidth size="small" inputProps={{ min: 0 }} />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField label="Received Date" type="date" value={formData.receivedDate} onChange={handleChange('receivedDate')} fullWidth size="small" InputLabelProps={{ shrink: true }} />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField label="Source" value={formData.source} onChange={handleChange('source')} fullWidth size="small" placeholder="e.g., Donation, Trade-in, Purchase" />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField label="Notes" value={formData.notes} onChange={handleChange('notes')} multiline rows={2} fullWidth size="small" />
          </Grid>
        </Grid>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={handleSave} disabled={saving}>{saving ? 'Saving...' : isEdit ? 'Update' : 'Register'}</Button>
      </DialogActions>
    </Dialog>
  );
};

export default DeviceForm;
