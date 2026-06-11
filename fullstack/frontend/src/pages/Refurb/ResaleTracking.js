import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  Box, Grid, Typography, Paper, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Skeleton, Chip,
} from '@mui/material';
import { useSnackbar } from 'notistack';
import { useAuth } from '../../context/AuthContext';
import StatusBadge from '../../components/StatusBadge';
import refurbService from '../../services/refurbService';
import { formatCurrency, formatDate } from '../../utils/helpers';

const ResaleTracking = () => {
  const { enqueueSnackbar } = useSnackbar();
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [sales, setSales] = useState([]);

  const fetchSales = useCallback(async () => {
    setLoading(true);
    try {
      const [invRes, devRes] = await Promise.allSettled([
        refurbService.getRefurbInventory(),
        refurbService.getDevices({ status: 'Sold', limit: 200 }),
      ]);
      const inv = invRes.value?.data?.data?.inventory || invRes.value?.data?.inventory || invRes.value?.data?.data || [];
      const soldDevs = devRes.value?.data?.data?.devices || devRes.value?.data?.devices || devRes.value?.data?.data || [];
      const allItems = [...(Array.isArray(inv) ? inv : []), ...(Array.isArray(soldDevs) ? soldDevs : [])];
      const soldItems = allItems.filter((item) => item.status === 'Sold' || item.resaleRecord || item.saleRecord);
      setSales(Array.isArray(soldItems) ? soldItems.sort((a, b) => {
        const da = a.saleDate || a.resaleRecord?.saleDate || a.updatedAt;
        const db = b.saleDate || b.resaleRecord?.saleDate || b.updatedAt;
        return new Date(db) - new Date(da);
      }) : []);
    } catch {
      enqueueSnackbar('Failed to load resale data', { variant: 'error' });
    } finally {
      setLoading(false);
    }
  }, [enqueueSnackbar]);

  useEffect(() => { fetchSales(); }, [fetchSales]);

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
      <Typography variant="h5" sx={{ mb: 3 }}>Resale Tracking</Typography>

      <Paper sx={{ p: 3 }}>
        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>Device</TableCell>
                <TableCell>Brand / Model</TableCell>
                <TableCell>Type</TableCell>
                <TableCell align="right">Est. Value</TableCell>
                <TableCell align="right">Sale Price</TableCell>
                <TableCell align="right">Repair Cost</TableCell>
                <TableCell align="right">Margin</TableCell>
                <TableCell>Buyer</TableCell>
                <TableCell>Date</TableCell>
                <TableCell>Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {sales.length === 0 ? (
                <TableRow><TableCell colSpan={10} align="center">No resale records found</TableCell></TableRow>
              ) : sales.map((sale) => {
                const resale = sale.resaleRecord || sale.saleRecord || sale;
                const estValue = Number(sale.estimatedResaleValue ?? sale.estResaleValue ?? 0);
                const salePrice = Number(resale.salePrice ?? resale.price ?? 0);
                const cost = Number(sale.repairCost ?? sale.repair_cost ?? 0);
                const margin = salePrice - cost;
                const buyer = resale.customer || resale.customerName || resale.buyer || '-';
                const saleDate = resale.saleDate || resale.date || resale.createdAt || sale.updatedAt;
                return (
                  <TableRow key={sale._id || sale.id} hover>
                    <TableCell sx={{ fontFamily: 'monospace', fontSize: '0.8125rem', fontWeight: 500 }}>
                      {(sale._id || sale.id || '').slice(-8).toUpperCase()}
                    </TableCell>
                    <TableCell>{(sale.brand || '') + ' / ' + (sale.model || '')}</TableCell>
                    <TableCell>{sale.deviceType || sale.type || '-'}</TableCell>
                    <TableCell align="right">{formatCurrency(estValue)}</TableCell>
                    <TableCell align="right" sx={{ fontWeight: 600 }}>{formatCurrency(salePrice)}</TableCell>
                    <TableCell align="right">{formatCurrency(cost)}</TableCell>
                    <TableCell align="right">
                      <Chip
                        label={formatCurrency(margin)}
                        size="small"
                        sx={{
                          fontWeight: 600,
                          backgroundColor: margin >= 0 ? '#d1fae5' : '#fee2e2',
                          color: margin >= 0 ? '#065f46' : '#991b1b',
                        }}
                      />
                    </TableCell>
                    <TableCell>{buyer}</TableCell>
                    <TableCell>{formatDate(saleDate)}</TableCell>
                    <TableCell><StatusBadge status="Sold" /></TableCell>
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

export default ResaleTracking;
