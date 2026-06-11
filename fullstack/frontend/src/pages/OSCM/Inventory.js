import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  Box, Grid, Typography, Paper, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, LinearProgress, Skeleton,
} from '@mui/material';
import { Inventory2, Category } from '@mui/icons-material';
import { useSnackbar } from 'notistack';
import { useAuth } from '../../context/AuthContext';
import StatusBadge from '../../components/StatusBadge';
import oscmService from '../../services/oscmService';
import { formatDate } from '../../utils/helpers';

const Inventory = () => {
  const { enqueueSnackbar } = useSnackbar();
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [inventory, setInventory] = useState(null);

  const fetchInventory = useCallback(async () => {
    setLoading(true);
    try {
      const res = await oscmService.getInventory();
      setInventory(res.data?.data || res.data?.inventory || res.data || {});
    } catch {
      enqueueSnackbar('Failed to load inventory', { variant: 'error' });
    } finally {
      setLoading(false);
    }
  }, [enqueueSnackbar]);

  useEffect(() => { fetchInventory(); }, [fetchInventory]);

  const classificationInventory = useMemo(() => {
    const raw = inventory?.classificationInventory || inventory?.classification || inventory?.categories || [];
    return Array.isArray(raw) ? raw : [];
  }, [inventory]);

  const materialSegregation = useMemo(() => {
    const raw = inventory?.materialSegregation || inventory?.materials || inventory?.segregation || [];
    return Array.isArray(raw) ? raw : [];
  }, [inventory]);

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
      <Typography variant="h5" sx={{ mb: 3 }}>Inventory Management</Typography>

      <Paper sx={{ p: 3, mb: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
          <Category color="primary" />
          <Typography variant="h6">Classification Inventory</Typography>
        </Box>
        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>Category</TableCell>
                <TableCell align="right">Quantity</TableCell>
                <TableCell>Location</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Capacity</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {classificationInventory.length === 0 ? (
                <TableRow><TableCell colSpan={5} align="center">No classification inventory data</TableCell></TableRow>
              ) : classificationInventory.map((item, i) => (
                <TableRow key={item._id || item.id || i} hover>
                  <TableCell sx={{ fontWeight: 500 }}>{item.category || item.name || '-'}</TableCell>
                  <TableCell align="right">{item.quantity ?? item.qty ?? 0}</TableCell>
                  <TableCell>{item.location || item.warehouse || '-'}</TableCell>
                  <TableCell><StatusBadge status={item.status || 'active'} /></TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <LinearProgress
                        variant="determinate"
                        value={item.capacity ? Math.min((item.quantity / item.capacity) * 100, 100) : 0}
                        sx={{
                          flex: 1, height: 8, borderRadius: 4,
                          backgroundColor: '#e2e8f0',
                          '& .MuiLinearProgress-bar': {
                            borderRadius: 4,
                            backgroundColor: item.capacity && (item.quantity / item.capacity) > 0.8 ? '#ef4444'
                              : item.capacity && (item.quantity / item.capacity) > 0.6 ? '#f59e0b' : '#10b981',
                          },
                        }}
                      />
                      <Typography variant="caption">
                        {item.quantity ?? 0}/{item.capacity ?? '-'}
                      </Typography>
                    </Box>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      <Paper sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
          <Inventory2 color="secondary" />
          <Typography variant="h6">Material Segregation</Typography>
        </Box>
        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>Material</TableCell>
                <TableCell align="right">Total Weight (kg)</TableCell>
                <TableCell align="right">Composition %</TableCell>
                <TableCell>Distribution</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {materialSegregation.length === 0 ? (
                <TableRow><TableCell colSpan={4} align="center">No segregation data</TableCell></TableRow>
              ) : materialSegregation.map((mat, i) => {
                const totalWeight = materialSegregation.reduce((s, m) => s + (m.totalWeight ?? m.weight ?? m.quantity ?? 0), 0);
                const weight = mat.totalWeight ?? mat.weight ?? mat.quantity ?? 0;
                const pct = totalWeight > 0 ? ((weight / totalWeight) * 100).toFixed(1) : 0;
                return (
                  <TableRow key={mat._id || mat.id || mat.material || i} hover>
                    <TableCell sx={{ fontWeight: 500 }}>
                      {mat.material || mat.name || mat.category || '-'}
                    </TableCell>
                    <TableCell align="right">{weight}</TableCell>
                    <TableCell align="right">{pct}%</TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <LinearProgress
                          variant="determinate"
                          value={Number(pct)}
                          sx={{ flex: 1, height: 8, borderRadius: 4, backgroundColor: '#e2e8f0' }}
                        />
                        <Typography variant="caption" sx={{ minWidth: 40 }}>{pct}%</Typography>
                      </Box>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Box>
  );
};

export default Inventory;
