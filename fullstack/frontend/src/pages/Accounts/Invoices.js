import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  Box, Typography, Button, TextField, Select, MenuItem, FormControl, InputLabel,
  Dialog, DialogTitle, DialogContent, DialogActions, Grid, Paper, Tabs, Tab,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  TablePagination, CircularProgress, Chip, Tooltip, IconButton,
} from '@mui/material';
import {
  Refresh, Download, CheckCircle, Cancel, Receipt, Add,
} from '@mui/icons-material';
import { useSnackbar } from 'notistack';
import { useSearchParams } from 'react-router-dom';
import StatusBadge from '../../components/StatusBadge';
import accountsService from '../../services/accountsService';
import { formatCurrency, formatDate, exportToPdf, exportToExcel } from '../../utils/helpers';

const Invoices = () => {
  const { enqueueSnackbar } = useSnackbar();
  const [searchParams] = useSearchParams();
  const [tab, setTab] = useState(parseInt(searchParams.get('tab') || '0', 10));
  const [invoices, setInvoices] = useState([]);
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [statusFilter, setStatusFilter] = useState('');

  const [selectedPayment, setSelectedPayment] = useState('');
  const [invoiceAmount, setInvoiceAmount] = useState('');
  const [taxRate, setTaxRate] = useState('');
  const [generating, setGenerating] = useState(false);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const [invRes, payRes] = await Promise.allSettled([
        accountsService.getInvoices(),
        accountsService.getPayments({ limit: 100 }),
      ]);

      const invData = invRes.value?.data?.data?.invoices || invRes.value?.data?.invoices || invRes.value?.data?.data || [];
      setInvoices(Array.isArray(invData) ? invData : []);

      const payData = payRes.value?.data?.data?.payments || payRes.value?.data?.payments || payRes.value?.data?.data || [];
      setPayments(Array.isArray(payData) ? payData : []);
    } catch {
      enqueueSnackbar('Failed to load invoice data', { variant: 'error' });
    } finally {
      setLoading(false);
    }
  }, [enqueueSnackbar]);

  useEffect(() => { fetchData(); }, [fetchData]);

  const handleTabChange = (e, v) => setTab(v);

  const filteredInvoices = useMemo(() => {
    let result = [...invoices];
    if (statusFilter) result = result.filter((inv) => inv.status === statusFilter);
    return result;
  }, [invoices, statusFilter]);

  const paginatedInvoices = filteredInvoices.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  const selectedPaymentData = useMemo(() => {
    return payments.find((p) => (p._id || p.id) === selectedPayment);
  }, [selectedPayment, payments]);

  const taxAmount = useMemo(() => {
    const amt = parseFloat(invoiceAmount) || 0;
    const rate = parseFloat(taxRate) || 0;
    return amt * (rate / 100);
  }, [invoiceAmount, taxRate]);

  const totalAmount = useMemo(() => {
    const amt = parseFloat(invoiceAmount) || 0;
    return amt + taxAmount;
  }, [invoiceAmount, taxAmount]);

  const handleGenerate = async () => {
    if (!selectedPayment || !invoiceAmount) {
      enqueueSnackbar('Please select a payment and enter amount', { variant: 'warning' });
      return;
    }
    setGenerating(true);
    try {
      await accountsService.generateInvoice({
        payment: selectedPayment,
        amount: parseFloat(invoiceAmount),
        taxRate: parseFloat(taxRate) || 0,
        taxAmount,
        total: totalAmount,
      });
      enqueueSnackbar('Invoice generated successfully', { variant: 'success' });
      setSelectedPayment('');
      setInvoiceAmount('');
      setTaxRate('');
      setTab(1);
      fetchData();
    } catch (err) {
      enqueueSnackbar(err.response?.data?.message || 'Failed to generate invoice', { variant: 'error' });
    } finally {
      setGenerating(false);
    }
  };

  const handleUpdateStatus = async (invoiceId, newStatus) => {
    try {
      await accountsService.updateInvoiceStatus(invoiceId, newStatus);
      enqueueSnackbar(`Invoice ${newStatus}`, { variant: 'success' });
      fetchData();
    } catch (err) {
      enqueueSnackbar(err.response?.data?.message || 'Update failed', { variant: 'error' });
    }
  };

  const handleDownloadPdf = (invoice) => {
    enqueueSnackbar('PDF download initiated (mock)', { variant: 'info' });
  };

  return (
    <Box>
      <Typography variant="h5" sx={{ mb: 3 }}>Invoice Management</Typography>

      <Paper sx={{ mb: 3 }}>
        <Tabs value={tab} onChange={handleTabChange} sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tab label="Generate Invoice" icon={<Receipt />} iconPosition="start" />
          <Tab label="Invoice List" icon={<Receipt />} iconPosition="start" />
        </Tabs>
      </Paper>

      {tab === 0 && (
        <Paper sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ mb: 3 }}>Generate New Invoice</Typography>
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth sx={{ mb: 2 }}>
                <InputLabel>Select Payment</InputLabel>
                <Select value={selectedPayment} label="Select Payment" onChange={(e) => setSelectedPayment(e.target.value)}>
                  {payments.map((p) => (
                    <MenuItem key={p._id || p.id} value={p._id || p.id}>
                      {(p._id || p.id || '').slice(-8).toUpperCase()} - {formatCurrency(p.netAmount || p.net_amount || 0)}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              {selectedPaymentData && (
                <Paper variant="outlined" sx={{ p: 2, bgcolor: 'grey.50' }}>
                  <Typography variant="subtitle2" gutterBottom>Contract Details</Typography>
                  <Typography variant="body2">
                    Contract: {selectedPaymentData.contract || selectedPaymentData.contractId || '-'}
                  </Typography>
                  <Typography variant="body2">
                    Material Value: {formatCurrency(selectedPaymentData.materialValue || selectedPaymentData.material_value || 0)}
                  </Typography>
                  <Typography variant="body2">
                    Net Amount: {formatCurrency(selectedPaymentData.netAmount || selectedPaymentData.net_amount || 0)}
                  </Typography>
                </Paper>
              )}
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField
                fullWidth label="Invoice Amount ($)" type="number"
                value={invoiceAmount} onChange={(e) => setInvoiceAmount(e.target.value)}
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField
                fullWidth label="Tax Rate (%)" type="number"
                value={taxRate} onChange={(e) => setTaxRate(e.target.value)}
                helperText="e.g. 10 for 10%"
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <Paper variant="outlined" sx={{ p: 2, bgcolor: 'grey.50', height: '100%' }}>
                <Typography variant="body2" color="text.secondary">Tax Amount</Typography>
                <Typography variant="h6" color="primary">{formatCurrency(taxAmount)}</Typography>
                <Typography variant="body2" color="text.secondary">Total: <strong>{formatCurrency(totalAmount)}</strong></Typography>
              </Paper>
            </Grid>
            <Grid item xs={12}>
              <Button
                variant="contained" size="large"
                startIcon={generating ? <CircularProgress size={18} /> : <Receipt />}
                onClick={handleGenerate}
                disabled={generating || !selectedPayment || !invoiceAmount}
              >
                {generating ? 'Generating...' : 'Generate Invoice'}
              </Button>
            </Grid>
          </Grid>
        </Paper>
      )}

      {tab === 1 && (
        <Paper sx={{ p: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Typography variant="h6">Invoices</Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <FormControl size="small" sx={{ minWidth: 150 }}>
                <InputLabel>Status</InputLabel>
                <Select value={statusFilter} label="Status" onChange={(e) => { setStatusFilter(e.target.value); setPage(0); }}>
                  <MenuItem value="">All</MenuItem>
                  <MenuItem value="pending">Pending</MenuItem>
                  <MenuItem value="paid">Paid</MenuItem>
                  <MenuItem value="cancelled">Cancelled</MenuItem>
                  <MenuItem value="overdue">Overdue</MenuItem>
                </Select>
              </FormControl>
              <Button variant="outlined" startIcon={<Refresh />} onClick={() => fetchData()}>Refresh</Button>
            </Box>
          </Box>

          <TableContainer>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell>Invoice #</TableCell>
                  <TableCell>Contract</TableCell>
                  <TableCell align="right">Amount</TableCell>
                  <TableCell align="right">Tax</TableCell>
                  <TableCell align="right">Total</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Due Date</TableCell>
                  <TableCell align="center">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {loading ? (
                  <TableRow>
                    <TableCell colSpan={8} align="center" sx={{ py: 4 }}><CircularProgress /></TableCell>
                  </TableRow>
                ) : paginatedInvoices.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={8} align="center" sx={{ py: 4 }}>
                      <Typography color="text.secondary">No invoices found</Typography>
                    </TableCell>
                  </TableRow>
                ) : paginatedInvoices.map((inv) => (
                  <TableRow key={inv._id || inv.id}>
                    <TableCell sx={{ fontFamily: 'monospace', fontWeight: 600 }}>
                      {inv.invoiceNumber || inv.invoice_no || `INV-${(inv._id || inv.id || '').slice(-8).toUpperCase()}`}
                    </TableCell>
                    <TableCell>{inv.contract || inv.contractId || '-'}</TableCell>
                    <TableCell align="right">{formatCurrency(inv.amount || 0)}</TableCell>
                    <TableCell align="right">{formatCurrency(inv.taxAmount || inv.tax || 0)}</TableCell>
                    <TableCell align="right" sx={{ fontWeight: 600 }}>{formatCurrency(inv.total || inv.totalAmount || 0)}</TableCell>
                    <TableCell><StatusBadge status={inv.status} /></TableCell>
                    <TableCell>{formatDate(inv.dueDate || inv.due_date)}</TableCell>
                    <TableCell align="center">
                      <Box sx={{ display: 'flex', gap: 0.5, justifyContent: 'center' }}>
                        <Tooltip title="Download PDF">
                          <IconButton size="small" onClick={() => handleDownloadPdf(inv)}>
                            <Download fontSize="small" />
                          </IconButton>
                        </Tooltip>
                        {inv.status !== 'paid' && inv.status !== 'cancelled' && (
                          <>
                            <Tooltip title="Mark Paid">
                              <IconButton size="small" color="success" onClick={() => handleUpdateStatus(inv._id || inv.id, 'paid')}>
                                <CheckCircle fontSize="small" />
                              </IconButton>
                            </Tooltip>
                            <Tooltip title="Cancel">
                              <IconButton size="small" color="error" onClick={() => handleUpdateStatus(inv._id || inv.id, 'cancelled')}>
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
            count={filteredInvoices.length}
            page={page}
            onPageChange={(e, p) => setPage(p)}
            rowsPerPage={rowsPerPage}
            onRowsPerPageChange={(e) => { setRowsPerPage(parseInt(e.target.value, 10)); setPage(0); }}
            rowsPerPageOptions={[5, 10, 25, 50]}
          />
        </Paper>
      )}
    </Box>
  );
};

export default Invoices;
