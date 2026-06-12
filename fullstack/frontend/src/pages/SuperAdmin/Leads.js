import React, { useState, useEffect, useCallback } from 'react';
import {
  Box, Typography, Button, Paper, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Chip, CircularProgress,
  TablePagination, TextField, Select, MenuItem, FormControl, InputLabel,
} from '@mui/material';
import { Refresh } from '@mui/icons-material';
import { useSnackbar } from 'notistack';
import leadService from '../../services/leadService';
import StatusBadge from '../../components/StatusBadge';

const SuperAdminLeads = () => {
  const { enqueueSnackbar } = useSnackbar();
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [total, setTotal] = useState(0);
  const [statusFilter, setStatusFilter] = useState('');

  const fetchLeads = useCallback(async () => {
    setLoading(true);
    try {
      const params = { page: page + 1, limit: rowsPerPage };
      if (statusFilter) params.status = statusFilter;
      const res = await leadService.getLeads(params);
      const data = res.data?.data?.leads || res.data?.data || [];
      setLeads(Array.isArray(data) ? data : []);
      setTotal(res.data?.data?.total || res.data?.total || data.length);
    } catch (err) {
      enqueueSnackbar('Failed to load leads', { variant: 'error' });
    } finally {
      setLoading(false);
    }
  }, [page, rowsPerPage, statusFilter, enqueueSnackbar]);

  useEffect(() => { fetchLeads(); }, [fetchLeads]);

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h5">Leads Management</Typography>
        <Button variant="outlined" startIcon={<Refresh />} onClick={() => fetchLeads()}>Refresh</Button>
      </Box>

      <Paper sx={{ p: 2, mb: 3 }}>
        <FormControl fullWidth size="small" sx={{ maxWidth: 200 }}>
          <InputLabel>Status</InputLabel>
          <Select value={statusFilter} label="Status" onChange={(e) => setStatusFilter(e.target.value)}>
            <MenuItem value="">All</MenuItem>
            <MenuItem value="new">New</MenuItem>
            <MenuItem value="contacted">Contacted</MenuItem>
            <MenuItem value="qualified">Qualified</MenuItem>
            <MenuItem value="proposal">Proposal</MenuItem>
            <MenuItem value="negotiation">Negotiation</MenuItem>
            <MenuItem value="won">Won</MenuItem>
            <MenuItem value="lost">Lost</MenuItem>
          </Select>
        </FormControl>
      </Paper>

      <Paper>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Company</TableCell>
                <TableCell>Contact</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Phone</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Value</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={6} align="center" sx={{ py: 4 }}><CircularProgress /></TableCell>
                </TableRow>
              ) : leads.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} align="center"><Typography color="text.secondary">No leads found</Typography></TableCell>
                </TableRow>
              ) : leads.map((lead) => (
                <TableRow key={lead._id || lead.id}>
                  <TableCell sx={{ fontWeight: 500 }}>{lead.company || lead.name}</TableCell>
                  <TableCell>{lead.contactName || lead.contactPerson || '-'}</TableCell>
                  <TableCell>{lead.email || '-'}</TableCell>
                  <TableCell>{lead.phone || '-'}</TableCell>
                  <TableCell><StatusBadge status={lead.status} /></TableCell>
                  <TableCell>{lead.value ? `$${lead.value.toLocaleString()}` : '-'}</TableCell>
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
        />
      </Paper>
    </Box>
  );
};

export default SuperAdminLeads;
