import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  Box, Grid, Typography, Paper, Button, TextField, MenuItem, Dialog, DialogTitle,
  DialogContent, DialogActions, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, LinearProgress, Skeleton, IconButton, Tooltip,
} from '@mui/material';
import { Add, Edit } from '@mui/icons-material';
import { useSnackbar } from 'notistack';
import { useAuth } from '../../context/AuthContext';
import StatusBadge from '../../components/StatusBadge';
import oscmService from '../../services/oscmService';
import { formatDate } from '../../utils/helpers';

const Warehouse = () => {
  const { enqueueSnackbar } = useSnackbar();
  const { user, isSuperAdmin } = useAuth();
  const [loading, setLoading] = useState(true);
  const [warehouses, setWarehouses] = useState([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [formData, setFormData] = useState({
    zone: '', category: '', capacity: '', description: '',
  });

  const fetchWarehouses = useCallback(async () => {
    setLoading(true);
    try {
      const res = await oscmService.getWarehouses();
      const data = res.data?.data?.warehouses || res.data?.warehouses || res.data?.data || [];
      setWarehouses(Array.isArray(data) ? data : []);
    } catch {
      enqueueSnackbar('Failed to load warehouse data', { variant: 'error' });
    } finally {
      setLoading(false);
    }
  }, [enqueueSnackbar]);

  useEffect(() => { fetchWarehouses(); }, [fetchWarehouses]);

  const openCreate = () => {
    setEditItem(null);
    setFormData({ zone: '', category: '', capacity: '', description: '' });
    setDialogOpen(true);
  };

  const openEdit = (zone) => {
    setEditItem(zone);
    setFormData({
      zone: zone.zone || '',
      category: zone.category || '',
      capacity: zone.capacity || '',
      description: zone.description || '',
    });
    setDialogOpen(true);
  };

  const handleSave = async () => {
    if (!formData.zone || !formData.capacity) {
      enqueueSnackbar('Zone and Capacity are required', { variant: 'warning' });
      return;
    }
    try {
      if (editItem) {
        await oscmService.updateInventory(editItem._id || editItem.id, formData);
        enqueueSnackbar('Warehouse zone updated', { variant: 'success' });
      } else {
        await oscmService.updateInventory(null, formData);
        enqueueSnackbar('Warehouse zone created', { variant: 'success' });
      }
      setDialogOpen(false);
      fetchWarehouses();
    } catch {
      enqueueSnackbar('Failed to save warehouse zone', { variant: 'error' });
    }
  };

  const getUtilColor = (pct) => {
    if (pct > 85) return '#ef4444';
    if (pct > 60) return '#f59e0b';
    return '#10b981';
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
        <Typography variant="h5">Warehouse Management</Typography>
        {isSuperAdmin && (
          <Button variant="contained" startIcon={<Add />} onClick={openCreate}>
            Create Zone
          </Button>
        )}
      </Box>

      <Paper sx={{ p: 3 }}>
        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>Zone</TableCell>
                <TableCell>Category</TableCell>
                <TableCell align="right">Capacity</TableCell>
                <TableCell align="right">Used</TableCell>
                <TableCell align="right">Available</TableCell>
                <TableCell>Utilization</TableCell>
                <TableCell>Last Audit</TableCell>
                <TableCell>Status</TableCell>
                {isSuperAdmin && <TableCell align="center">Actions</TableCell>}
              </TableRow>
            </TableHead>
            <TableBody>
              {warehouses.length === 0 ? (
                <TableRow><TableCell colSpan={isSuperAdmin ? 9 : 8} align="center">No warehouse zones found</TableCell></TableRow>
              ) : warehouses.map((zone, i) => {
                const capacity = Number(zone.capacity) || 1;
                const used = Number(zone.used) || Number(zone.usedCapacity) || 0;
                const available = capacity - used;
                const utilPct = Math.min((used / capacity) * 100, 100);
                const utilColor = getUtilColor(utilPct);
                return (
                  <TableRow key={zone._id || zone.id || i} hover>
                    <TableCell sx={{ fontWeight: 500 }}>{zone.zone || zone.name || `Zone ${String.fromCharCode(65 + i)}`}</TableCell>
                    <TableCell>{zone.category || zone.type || 'General'}</TableCell>
                    <TableCell align="right">{capacity}</TableCell>
                    <TableCell align="right">{used}</TableCell>
                    <TableCell align="right">{Math.max(available, 0)}</TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, minWidth: 120 }}>
                        <LinearProgress
                          variant="determinate"
                          value={utilPct}
                          sx={{
                            flex: 1, height: 8, borderRadius: 4,
                            backgroundColor: '#e2e8f0',
                            '& .MuiLinearProgress-bar': { borderRadius: 4, backgroundColor: utilColor },
                          }}
                        />
                        <Typography variant="caption" sx={{ fontWeight: 600, color: utilColor, minWidth: 36 }}>
                          {utilPct.toFixed(0)}%
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>{formatDate(zone.lastAudit || zone.lastAuditDate)}</TableCell>
                    <TableCell><StatusBadge status={zone.status || 'active'} /></TableCell>
                    {isSuperAdmin && (
                      <TableCell align="center">
                        <Tooltip title="Edit Zone">
                          <IconButton size="small" onClick={() => openEdit(zone)}><Edit fontSize="small" /></IconButton>
                        </Tooltip>
                      </TableCell>
                    )}
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>{editItem ? 'Edit Warehouse Zone' : 'Create Warehouse Zone'}</DialogTitle>
        <DialogContent dividers>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField label="Zone Name" value={formData.zone} onChange={(e) => setFormData({ ...formData, zone: e.target.value })} fullWidth size="small" required />
            </Grid>
            <Grid item xs={12}>
              <TextField label="Category" value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })} fullWidth size="small" />
            </Grid>
            <Grid item xs={12}>
              <TextField label="Capacity" type="number" value={formData.capacity} onChange={(e) => setFormData({ ...formData, capacity: e.target.value })} fullWidth size="small" required inputProps={{ min: 1 }} />
            </Grid>
            <Grid item xs={12}>
              <TextField label="Description" value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} multiline rows={3} fullWidth size="small" />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleSave}>{editItem ? 'Update' : 'Create'}</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Warehouse;
