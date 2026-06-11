import React, { useState, useEffect, useCallback } from 'react';
import {
  Box,
  Typography,
  Button,
  Tabs,
  Tab,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Chip,
  CircularProgress,
  IconButton,
  Tooltip,
} from '@mui/material';
import {
  CheckCircle,
  Cancel,
  Refresh,
} from '@mui/icons-material';
import { useSnackbar } from 'notistack';
import accountsService from '../../services/accountsService';
import StatusBadge from '../../components/StatusBadge';
import { formatCurrency, formatDate } from '../../utils/helpers';

const TabPanel = ({ children, value, index }) => (
  <Box hidden={value !== index} sx={{ pt: 2 }}>
    {value === index && children}
  </Box>
);

const ApprovalCenter = () => {
  const { enqueueSnackbar } = useSnackbar();
  const [tabIndex, setTabIndex] = useState(0);
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [approveDialog, setApproveDialog] = useState({ open: false, payment: null });
  const [rejectDialog, setRejectDialog] = useState({ open: false, payment: null, reason: '' });
  const [actionLoading, setActionLoading] = useState(false);

  const fetchPayments = useCallback(async () => {
    setLoading(true);
    try {
      const params = tabIndex === 0 ? { status: 'pending' } : {};
      const res = await accountsService.getPayments(params);
      const data = res.data?.data?.payments || res.data?.payments || res.data?.data || [];
      setPayments(Array.isArray(data) ? data : []);
    } catch {
      enqueueSnackbar('Failed to load payments', { variant: 'error' });
      setPayments([]);
    } finally {
      setLoading(false);
    }
  }, [tabIndex, enqueueSnackbar]);

  useEffect(() => { fetchPayments(); }, [fetchPayments]);

  const handleApprove = async () => {
    const payment = approveDialog.payment;
    if (!payment) return;
    setActionLoading(true);
    try {
      await accountsService.approvePayment(payment._id || payment.id);
      enqueueSnackbar('Payment approved successfully', { variant: 'success' });
      setApproveDialog({ open: false, payment: null });
      fetchPayments();
    } catch (err) {
      enqueueSnackbar(err.response?.data?.message || 'Failed to approve payment', { variant: 'error' });
    } finally {
      setActionLoading(false);
    }
  };

  const handleReject = async () => {
    const payment = rejectDialog.payment;
    if (!payment || !rejectDialog.reason.trim()) {
      enqueueSnackbar('Please provide a reason for rejection', { variant: 'warning' });
      return;
    }
    setActionLoading(true);
    try {
      await accountsService.rejectPayment(payment._id || payment.id);
      enqueueSnackbar('Payment rejected', { variant: 'info' });
      setRejectDialog({ open: false, payment: null, reason: '' });
      fetchPayments();
    } catch (err) {
      enqueueSnackbar(err.response?.data?.message || 'Failed to reject payment', { variant: 'error' });
    } finally {
      setActionLoading(false);
    }
  };

  const pendingPayments = payments.filter((p) => p.status === 'pending' || !p.status || p.status === 'submitted');
  const processedPayments = payments.filter((p) => p.status === 'approved' || p.status === 'rejected');

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h5">Approval Center</Typography>
        <Button variant="outlined" startIcon={<Refresh />} onClick={() => fetchPayments()}>Refresh</Button>
      </Box>

      <Paper>
        <Tabs
          value={tabIndex}
          onChange={(e, v) => setTabIndex(v)}
          sx={{ borderBottom: 1, borderColor: 'divider', px: 2 }}
        >
          <Tab label={`Pending Approvals (${pendingPayments.length})`} />
          <Tab label={`Approved / Rejected (${processedPayments.length})`} />
        </Tabs>

        <TabPanel value={tabIndex} index={0}>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Contract ID</TableCell>
                  <TableCell>Material Value</TableCell>
                  <TableCell>Processing Cost</TableCell>
                  <TableCell>Net Amount</TableCell>
                  <TableCell>Submitted By</TableCell>
                  <TableCell>Date</TableCell>
                  <TableCell align="center">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {loading ? (
                  <TableRow>
                    <TableCell colSpan={7} align="center" sx={{ py: 4 }}><CircularProgress /></TableCell>
                  </TableRow>
                ) : pendingPayments.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} align="center" sx={{ py: 4 }}>
                      <Typography color="text.secondary">No pending approvals</Typography>
                    </TableCell>
                  </TableRow>
                ) : (
                  pendingPayments.map((p) => (
                    <TableRow key={p._id || p.id}>
                      <TableCell sx={{ fontWeight: 500 }}>{p.contractId || p.contract || p.invoice || 'N/A'}</TableCell>
                      <TableCell>{formatCurrency(p.materialValue || p.amount || 0)}</TableCell>
                      <TableCell>{formatCurrency(p.processingCost || p.cost || 0)}</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>{formatCurrency(p.netAmount || (p.amount || 0) - (p.cost || 0))}</TableCell>
                      <TableCell>{p.submittedBy?.name || p.createdBy?.name || 'N/A'}</TableCell>
                      <TableCell>{formatDate(p.createdAt || p.date)}</TableCell>
                      <TableCell align="center">
                        <Box sx={{ display: 'flex', gap: 0.5, justifyContent: 'center' }}>
                          <Tooltip title="Approve">
                            <IconButton size="small" color="success" onClick={() => setApproveDialog({ open: true, payment: p })}>
                              <CheckCircle />
                            </IconButton>
                          </Tooltip>
                          <Tooltip title="Reject">
                            <IconButton size="small" color="error" onClick={() => setRejectDialog({ open: true, payment: p, reason: '' })}>
                              <Cancel />
                            </IconButton>
                          </Tooltip>
                        </Box>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </TabPanel>

        <TabPanel value={tabIndex} index={1}>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Contract ID</TableCell>
                  <TableCell>Amount</TableCell>
                  <TableCell>Submitted By</TableCell>
                  <TableCell>Date</TableCell>
                  <TableCell>Status</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {loading ? (
                  <TableRow>
                    <TableCell colSpan={5} align="center" sx={{ py: 4 }}><CircularProgress /></TableCell>
                  </TableRow>
                ) : processedPayments.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} align="center" sx={{ py: 4 }}>
                      <Typography color="text.secondary">No processed payments</Typography>
                    </TableCell>
                  </TableRow>
                ) : (
                  processedPayments.map((p) => (
                    <TableRow key={p._id || p.id}>
                      <TableCell sx={{ fontWeight: 500 }}>{p.contractId || p.contract || p.invoice || 'N/A'}</TableCell>
                      <TableCell>{formatCurrency(p.amount || 0)}</TableCell>
                      <TableCell>{p.submittedBy?.name || p.createdBy?.name || 'N/A'}</TableCell>
                      <TableCell>{formatDate(p.createdAt || p.date)}</TableCell>
                      <TableCell><StatusBadge status={p.status} /></TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </TabPanel>
      </Paper>

      <Dialog open={approveDialog.open} onClose={() => setApproveDialog({ open: false, payment: null })} maxWidth="xs" fullWidth>
        <DialogTitle>Confirm Approval</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to approve this payment?
            {approveDialog.payment && (
              <Box sx={{ mt: 1, p: 1.5, backgroundColor: 'grey.50', borderRadius: 1 }}>
                <Typography variant="body2">
                  <strong>Contract:</strong> {approveDialog.payment.contractId || approveDialog.payment.contract || 'N/A'}
                </Typography>
                <Typography variant="body2">
                  <strong>Amount:</strong> {formatCurrency(approveDialog.payment.amount || 0)}
                </Typography>
              </Box>
            )}
          </Typography>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setApproveDialog({ open: false, payment: null })}>Cancel</Button>
          <Button variant="contained" color="success" onClick={handleApprove} disabled={actionLoading} startIcon={actionLoading ? <CircularProgress size={18} /> : <CheckCircle />}>
            Approve
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog open={rejectDialog.open} onClose={() => setRejectDialog({ open: false, payment: null, reason: '' })} maxWidth="sm" fullWidth>
        <DialogTitle>Reject Payment</DialogTitle>
        <DialogContent>
          <Typography sx={{ mb: 2 }}>Please provide a reason for rejection:</Typography>
          {rejectDialog.payment && (
            <Box sx={{ mb: 2, p: 1.5, backgroundColor: 'grey.50', borderRadius: 1 }}>
              <Typography variant="body2">
                <strong>Contract:</strong> {rejectDialog.payment.contractId || rejectDialog.payment.contract || 'N/A'}
              </Typography>
              <Typography variant="body2">
                <strong>Amount:</strong> {formatCurrency(rejectDialog.payment.amount || 0)}
              </Typography>
            </Box>
          )}
          <TextField
            fullWidth
            multiline
            rows={3}
            label="Rejection Reason"
            value={rejectDialog.reason}
            onChange={(e) => setRejectDialog((prev) => ({ ...prev, reason: e.target.value }))}
            autoFocus
          />
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setRejectDialog({ open: false, payment: null, reason: '' })}>Cancel</Button>
          <Button variant="contained" color="error" onClick={handleReject} disabled={actionLoading || !rejectDialog.reason.trim()} startIcon={actionLoading ? <CircularProgress size={18} /> : <Cancel />}>
            Reject
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default ApprovalCenter;
