import React, { useState, useEffect, useCallback } from 'react';
import {
  Box, Grid, Typography, Paper, Button, Select, MenuItem, InputLabel,
  FormControl, Table, TableBody, TableCell, TableContainer, TableHead,
  TableRow, TablePagination, Skeleton, Chip,
} from '@mui/material';
import { Send, CheckCircle } from '@mui/icons-material';
import { useSnackbar } from 'notistack';
import { useAuth } from '../../context/AuthContext';
import StatusBadge from '../../components/StatusBadge';
import leadService from '../../services/leadService';

const CONTRACT_STATUSES = ['Active', 'Completed', 'Terminated', 'Pending'];

const ContractList = () => {
  const { enqueueSnackbar } = useSnackbar();
  const { user } = useAuth();
  const [contracts, setContracts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [total, setTotal] = useState(0);
  const [statusFilter, setStatusFilter] = useState('');
  const [forwarding, setForwarding] = useState(null);

  const fetchContracts = useCallback(async () => {
    setLoading(true);
    try {
      const res = await leadService.getLeads({
        assignedTo: user?._id,
        status: 'Deal Closed',
        page: page + 1,
        limit: rowsPerPage,
      });
      const data = res.data?.data || res.data;
      const items = data.leads || data.results || data || [];
      const closedLeads = Array.isArray(items) ? items : [];
      const contractsData = closedLeads
        .filter((l) => l.contract)
        .map((l) => ({ ...l.contract, leadId: l._id || l.id, customerName: l.customerName || l.customer?.name || '-' }));
      setContracts(contractsData);
      setTotal(contractsData.length);
    } catch {
      enqueueSnackbar('Failed to load contracts', { variant: 'error' });
    } finally {
      setLoading(false);
    }
  }, [enqueueSnackbar, user?._id, page, rowsPerPage]);

  useEffect(() => { fetchContracts(); }, [fetchContracts]);

  const handleForwardToOSCM = async (contract) => {
    setForwarding(contract.leadId);
    try {
      await leadService.updateLead(contract.leadId, {
        contract: { ...contract, forwardedToOSCM: true },
      });
      enqueueSnackbar('Contract forwarded to OSCM successfully', { variant: 'success' });
      fetchContracts();
    } catch {
      enqueueSnackbar('Failed to forward contract', { variant: 'error' });
    } finally {
      setForwarding(null);
    }
  };

  const filteredContracts = statusFilter
    ? contracts.filter((c) => c.status === statusFilter)
    : contracts;

  return (
    <Box>
      <Typography variant="h5" sx={{ mb: 3 }}>Contracts</Typography>

      <Paper sx={{ p: 2, mb: 3 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} sm={4} md={2}>
            <FormControl fullWidth size="small">
              <InputLabel>Status</InputLabel>
              <Select value={statusFilter} label="Status" onChange={(e) => setStatusFilter(e.target.value)}>
                <MenuItem value="">All</MenuItem>
                {CONTRACT_STATUSES.map((s) => <MenuItem key={s} value={s}>{s}</MenuItem>)}
              </Select>
            </FormControl>
          </Grid>
        </Grid>
      </Paper>

      <Paper sx={{ p: 2 }}>
        {loading ? (
          <Box sx={{ p: 3 }}>{[1, 2, 3].map((i) => <Skeleton key={i} variant="text" sx={{ mb: 1 }} />)}</Box>
        ) : (
          <>
            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>Contract ID</TableCell>
                    <TableCell>Customer</TableCell>
                    <TableCell>Value</TableCell>
                    <TableCell>Signed Date</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell>Forwarded to OSCM</TableCell>
                    <TableCell>Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filteredContracts.length === 0 ? (
                    <TableRow><TableCell colSpan={7} align="center">No contracts found</TableCell></TableRow>
                  ) : filteredContracts.map((contract) => (
                    <TableRow key={contract.leadId || contract.contractId}>
                      <TableCell>{contract.contractId || contract._id?.slice(-6).toUpperCase() || '-'}</TableCell>
                      <TableCell>{contract.customerName}</TableCell>
                      <TableCell>${Number(contract.value || 0).toLocaleString()}</TableCell>
                      <TableCell>
                        {contract.signedDate ? new Date(contract.signedDate).toLocaleDateString() : '-'}
                      </TableCell>
                      <TableCell><StatusBadge status={contract.status || 'Active'} /></TableCell>
                      <TableCell>
                        {contract.forwardedToOSCM ? (
                          <Chip icon={<CheckCircle />} label="Forwarded" color="success" size="small" />
                        ) : (
                          <Chip label="Pending" color="warning" size="small" />
                        )}
                      </TableCell>
                      <TableCell>
                        {!contract.forwardedToOSCM && (
                          <Button
                            variant="outlined"
                            size="small"
                            startIcon={<Send />}
                            onClick={() => handleForwardToOSCM(contract)}
                            disabled={forwarding === contract.leadId}
                          >
                            Forward to OSCM
                          </Button>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
            <TablePagination
              component="div"
              count={total}
              page={page}
              onPageChange={(e, p) => setPage(p)}
              rowsPerPage={rowsPerPage}
              onRowsPerPageChange={(e) => { setRowsPerPage(parseInt(e.target.value, 10)); setPage(0); }}
              rowsPerPageOptions={[5, 10, 25]}
            />
          </>
        )}
      </Paper>
    </Box>
  );
};

export default ContractList;
