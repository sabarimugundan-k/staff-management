import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  Box, Typography, Button, TextField, Select, MenuItem, FormControl, InputLabel,
  Dialog, DialogTitle, DialogContent, DialogActions, Grid, Paper,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  TablePagination, TableSortLabel, Chip, IconButton, Tooltip, CircularProgress,
  Alert,
} from '@mui/material';
import {
  Refresh, Add, Edit, CheckCircle, Cancel, Visibility,
} from '@mui/icons-material';
import { useSnackbar } from 'notistack';
import { useSearchParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import StatusBadge from '../../components/StatusBadge';
import accountsService from '../../services/accountsService';
import oscmService from '../../services/oscmService';
import { formatCurrency, formatDate } from '../../utils/helpers';

const Payments = () => {
  const { enqueueSnackbar } = useSnackbar();
  const { user, isSuperAdmin } = useAuth();
  const [searchParams] = useSearchParams();
  const [payments, setPayments] = useState([]);
  const [contracts, setContracts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [orderBy, setOrderBy] = useState('createdAt');
  const [order, setOrder] = useState('desc');
  const [filters, setFilters] = useState({
    status: '',
    approvalStatus: '',
    search: '',
  });
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingPayment, setEditingPayment] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    contract: '',
    materialValue: '',
    processingCost: '',
    paymentMethod: 'bank_transfer',
    notes: '',
  });
  const [formErrors, setFormErrors] = useState({});

  const netAmount = useMemo(() => {
    const mv = parseFloat(formData.materialValue) || 0;
    const pc = parseFloat(formData.processingCost) || 0;
    return mv - pc;
  }, [formData.materialValue, formData.processingCost]);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const params = { page: page + 1, limit: rowsPerPage, sort: orderBy, order };
      if (filters.status) params.status = filters.status;
      if (filters.approvalStatus) params.approvalStatus = filters.approvalStatus;
      if (filters.search) params.search = filters.search;
      if (dateFrom) params.dateFrom = dateFrom;
      if (dateTo) params.dateTo = dateTo;

      const [paymentsRes, contractsRes] = await Promise.allSettled([
        accountsService.getPayments(params),
        oscmService.getBatches({ limit: 100 }),
      ]);

      const paymentsData = paymentsRes.value?.data?.data?.payments || paymentsRes.value?.data?.payments || paymentsRes.value?.data?.data || [];
      setPayments(Array.isArray(paymentsData) ? paymentsData : []);

      const contractsData = contractsRes.value?.data?.data?.batches || contractsRes.value?.data?.batches || contractsRes.value?.data?.data || [];
      setContracts(Array.isArray(contractsData) ? contractsData : []);
    } catch {
      enqueueSnackbar('Failed to load payments', { variant: 'error' });
    } finally {
      setLoading(false);
    }
  }, [filters, page, rowsPerPage, orderBy, order, dateFrom, dateTo, enqueueSnackbar]);

  useEffect(() => { fetchData(); }, [fetchData]);

  useEffect(() => {
    if (searchParams.get('action') === 'new') {
      openCreateDialog();
    }
  }, [searchParams]);

  const handleSort = (column) => {
    setOrder(orderBy === column && order === 'asc' ? 'desc' : 'asc');
    setOrderBy(column);
  };

  const handleFilterChange = (field) => (e) => {
    setFilters((prev) => ({ ...prev, [field]: e.target.value }));
    setPage(0);
  };

  const openCreateDialog = () => {
    setEditingPayment(null);
    setFormData({ contract: '', materialValue: '', processingCost: '', paymentMethod: 'bank_transfer', notes: '' });
    setFormErrors({});
    setDialogOpen(true);
  };

  const openEditDialog = (payment, e) => {
    e.stopPropagation();
    if (payment.status === 'approved' || payment.approvalStatus === 'approved') {
      enqueueSnackbar('Cannot edit an approved payment', { variant: 'warning' });
      return;
    }
    setEditingPayment(payment);
    setFormData({
      contract: payment.contract || payment.contractId || '',
      materialValue: payment.materialValue || payment.material_value || '',
      processingCost: payment.processingCost || payment.processing_cost || '',
      paymentMethod: payment.paymentMethod || 'bank_transfer',
      notes: payment.notes || '',
    });
    setFormErrors({});
    setDialogOpen(true);
  };

  const handleFormChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    setFormErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.contract) errors.contract = 'Required';
    if (!formData.materialValue || parseFloat(formData.materialValue) <= 0) errors.materialValue = 'Must be > 0';
    if (formData.processingCost === '' || parseFloat(formData.processingCost) < 0) errors.processingCost = 'Cannot be negative';
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;
    setSubmitting(true);
    try {
      const payload = {
        contract: formData.contract,
        materialValue: parseFloat(formData.materialValue),
        processingCost: parseFloat(formData.processingCost),
        netAmount: netAmount,
        paymentMethod: formData.paymentMethod,
        notes: formData.notes,
      };

      if (editingPayment) {
        await accountsService.createPayment({ ...payload, id: editingPayment._id || editingPayment.id });
        enqueueSnackbar('Payment updated successfully', { variant: 'success' });
      } else {
        await accountsService.createPayment(payload);
        enqueueSnackbar('Payment created successfully', { variant: 'success' });
      }
      setDialogOpen(false);
      fetchData();
    } catch (err) {
      enqueueSnackbar(err.response?.data?.message || 'Failed to save payment', { variant: 'error' });
    } finally {
      setSubmitting(false);
    }
  };

  const handleApprove = async (paymentId, e) => {
    e.stopPropagation();
    try {
      await accountsService.approvePayment(paymentId);
      enqueueSnackbar('Payment approved', { variant: 'success' });
      fetchData();
    } catch (err) {
      enqueueSnackbar(err.response?.data?.message || 'Approval failed', { variant: 'error' });
    }
  };

  const handleReject = async (paymentId, e) => {
    e.stopPropagation();
    try {
      await accountsService.rejectPayment(paymentId);
      enqueueSnackbar('Payment rejected', { variant: 'success' });
      fetchData();
    } catch (err) {
      enqueueSnackbar(err.response?.data?.message || 'Rejection failed', { variant: 'error' });
    }
  };

  const filteredPayments = useMemo(() => {
    if (!payments) return [];
    let result = [...payments];
    if (filters.search) {
      const q = filters.search.toLowerCase();
      result = result.filter((pm) =>
        (pm._id || pm.id || '').toLowerCase().includes(q) ||
        (pm.contract || pm.contractId || '').toLowerCase().includes(q)
      );
    }
    return result;
  }, [payments, filters.search]);

  const sortedPayments = useMemo(() => {
    const arr = [...filteredPayments];
    arr.sort((a, b) => {
      let aVal = a[orderBy];
      let bVal = b[orderBy];
      if (orderBy === 'createdAt' || orderBy === 'date') {
        aVal = aVal ? new Date(aVal).getTime() : 0;
        bVal = bVal ? new Date(bVal).getTime() : 0;
      }
      if (typeof aVal === 'string') { aVal = aVal.toLowerCase(); bVal = (bVal || '').toLowerCase(); }
      if (aVal == null) aVal = '';
      if (bVal == null) bVal = '';
      if (aVal < bVal) return order === 'asc' ? -1 : 1;
      if (aVal > bVal) return order === 'asc' ? 1 : -1;
      return 0;
    });
    return arr;
  }, [filteredPayments, orderBy, order]);

  const paginatedPayments = sortedPayments.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  const columns = [
    { id: '_id', label: 'Payment ID', minWidth: 100 },
    { id: 'contract', label: 'Contract', minWidth: 120 },
    { id: 'materialValue', label: 'Material Value', minWidth: 120 },
    { id: 'processingCost', label: 'Processing Cost', minWidth: 120 },
    { id: 'netAmount', label: 'Net Amount', minWidth: 110 },
    { id: 'status', label: 'Status', minWidth: 90 },
    { id: 'approvalStatus', label: 'Approval', minWidth: 100 },
    { id: 'createdAt', label: 'Date', minWidth: 100 },
  ];

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h5">Payment Management</Typography>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button variant="outlined" startIcon={<Refresh />} onClick={() => fetchData()}>Refresh</Button>
          <Button variant="contained" startIcon={<Add />} onClick={openCreateDialog}>New Payment</Button>
        </Box>
      </Box>

      <Paper sx={{ p: 2, mb: 3 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} sm={6} md={2}>
            <TextField fullWidth size="small" placeholder="Search..." value={filters.search} onChange={handleFilterChange('search')} />
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <FormControl fullWidth size="small">
              <InputLabel>Status</InputLabel>
              <Select value={filters.status} label="Status" onChange={handleFilterChange('status')}>
                <MenuItem value="">All</MenuItem>
                <MenuItem value="pending">Pending</MenuItem>
                <MenuItem value="approved">Approved</MenuItem>
                <MenuItem value="paid">Paid</MenuItem>
                <MenuItem value="rejected">Rejected</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <FormControl fullWidth size="small">
              <InputLabel>Approval</InputLabel>
              <Select value={filters.approvalStatus} label="Approval" onChange={handleFilterChange('approvalStatus')}>
                <MenuItem value="">All</MenuItem>
                <MenuItem value="pending">Pending</MenuItem>
                <MenuItem value="approved">Approved</MenuItem>
                <MenuItem value="rejected">Rejected</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <TextField fullWidth size="small" label="From" type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} InputLabelProps={{ shrink: true }} />
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <TextField fullWidth size="small" label="To" type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} InputLabelProps={{ shrink: true }} />
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <Button fullWidth variant="text" onClick={() => { setFilters({ status: '', approvalStatus: '', search: '' }); setDateFrom(''); setDateTo(''); setPage(0); }}>
              Clear
            </Button>
          </Grid>
        </Grid>
      </Paper>

      <Paper>
        <TableContainer>
          <Table stickyHeader>
            <TableHead>
              <TableRow>
                {columns.map((col) => (
                  <TableCell key={col.id} style={{ minWidth: col.minWidth }} sortDirection={orderBy === col.id ? order : false}>
                    <TableSortLabel active={orderBy === col.id} direction={orderBy === col.id ? order : 'asc'} onClick={() => handleSort(col.id)}>
                      {col.label}
                    </TableSortLabel>
                  </TableCell>
                ))}
                <TableCell align="center" sx={{ minWidth: 140 }}>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={columns.length + 1} align="center" sx={{ py: 4 }}>
                    <CircularProgress />
                  </TableCell>
                </TableRow>
              ) : paginatedPayments.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={columns.length + 1} align="center" sx={{ py: 4 }}>
                    <Typography color="text.secondary">No payments found</Typography>
                  </TableCell>
                </TableRow>
              ) : paginatedPayments.map((pm) => (
                <TableRow key={pm._id || pm.id} hover>
                  <TableCell sx={{ fontFamily: 'monospace', fontSize: '0.8125rem' }}>
                    {(pm._id || pm.id || '').slice(-8).toUpperCase()}
                  </TableCell>
                  <TableCell>{(pm.contract || pm.contractId || '-').slice(0, 12)}</TableCell>
                  <TableCell align="right">{formatCurrency(pm.materialValue || pm.material_value || 0)}</TableCell>
                  <TableCell align="right">{formatCurrency(pm.processingCost || pm.processing_cost || 0)}</TableCell>
                  <TableCell align="right" sx={{ fontWeight: 600 }}>{formatCurrency(pm.netAmount || pm.net_amount || 0)}</TableCell>
                  <TableCell><StatusBadge status={pm.status} /></TableCell>
                  <TableCell><StatusBadge status={pm.approvalStatus || 'pending'} /></TableCell>
                  <TableCell>{formatDate(pm.createdAt || pm.date)}</TableCell>
                  <TableCell align="center">
                    <Box sx={{ display: 'flex', gap: 0.5, justifyContent: 'center' }}>
                      {pm.status !== 'approved' && pm.approvalStatus !== 'approved' && (
                        <Tooltip title="Edit">
                          <IconButton size="small" onClick={(e) => openEditDialog(pm, e)}>
                            <Edit fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      )}
                      {isSuperAdmin && pm.approvalStatus !== 'approved' && (
                        <>
                          <Tooltip title="Approve">
                            <IconButton size="small" color="success" onClick={(e) => handleApprove(pm._id || pm.id, e)}>
                              <CheckCircle fontSize="small" />
                            </IconButton>
                          </Tooltip>
                          <Tooltip title="Reject">
                            <IconButton size="small" color="error" onClick={(e) => handleReject(pm._id || pm.id, e)}>
                              <Cancel fontSize="small" />
                            </IconButton>
                          </Tooltip>
                        </>
                      )}
                    </Box>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
        <TablePagination
          component="div"
          count={sortedPayments.length}
          page={page}
          onPageChange={(e, p) => setPage(p)}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={(e) => { setRowsPerPage(parseInt(e.target.value, 10)); setPage(0); }}
          rowsPerPageOptions={[5, 10, 25, 50]}
        />
      </Paper>

      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>{editingPayment ? 'Edit Payment' : 'Create Payment'}</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 0.5 }}>
            <Grid item xs={12}>
              <FormControl fullWidth error={!!formErrors.contract}>
                <InputLabel>Contract</InputLabel>
                <Select value={formData.contract} label="Contract" onChange={handleFormChange('contract')}>
                  {contracts.map((c) => (
                    <MenuItem key={c._id || c.id} value={c._id || c.id}>
                      {c.contractNumber || c.name || c._id?.slice(-8) || c.id?.slice(-8)}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth label="Material Value ($)" type="number"
                value={formData.materialValue} onChange={handleFormChange('materialValue')}
                error={!!formErrors.materialValue} helperText={formErrors.materialValue}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth label="Processing Cost ($)" type="number"
                value={formData.processingCost} onChange={handleFormChange('processingCost')}
                error={!!formErrors.processingCost} helperText={formErrors.processingCost}
              />
            </Grid>
            <Grid item xs={12}>
              <Paper variant="outlined" sx={{ p: 2, bgcolor: 'grey.50' }}>
                <Typography variant="subtitle2" color="text.secondary">Net Amount</Typography>
                <Typography variant="h5" color="primary" sx={{ fontWeight: 700 }}>
                  {formatCurrency(netAmount)}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {formatCurrency(parseFloat(formData.materialValue) || 0)} - {formatCurrency(parseFloat(formData.processingCost) || 0)}
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel>Payment Method</InputLabel>
                <Select value={formData.paymentMethod} label="Payment Method" onChange={handleFormChange('paymentMethod')}>
                  <MenuItem value="bank_transfer">Bank Transfer</MenuItem>
                  <MenuItem value="check">Check</MenuItem>
                  <MenuItem value="cash">Cash</MenuItem>
                  <MenuItem value="credit_card">Credit Card</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12}>
              <TextField fullWidth label="Notes" multiline rows={2} value={formData.notes} onChange={handleFormChange('notes')} />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleSubmit} disabled={submitting} startIcon={submitting ? <CircularProgress size={18} /> : null}>
            {editingPayment ? 'Update' : 'Create'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Payments;
