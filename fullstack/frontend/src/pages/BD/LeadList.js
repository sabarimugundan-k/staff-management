import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  Box, Grid, Typography, Paper, Button, TextField, Select, MenuItem,
  InputLabel, FormControl, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, TablePagination, TableSortLabel, Skeleton, Chip,
} from '@mui/material';
import { Add, Search } from '@mui/icons-material';
import { useSnackbar } from 'notistack';
import { useAuth } from '../../context/AuthContext';
import StatusBadge from '../../components/StatusBadge';
import leadService from '../../services/leadService';
import LeadForm from './LeadForm';
import LeadDetail from './LeadDetail';

const STATUSES = ['Lead', 'Contacted', 'Site Visit', 'Assessment', 'Proposal', 'Deal Closed', 'Lost'];
const SOURCES = ['Website', 'Referral', 'Social Media', 'Direct', 'Other'];

const LeadList = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { enqueueSnackbar } = useSnackbar();
  const { user } = useAuth();
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [total, setTotal] = useState(0);
  const [orderBy, setOrderBy] = useState('createdAt');
  const [order, setOrder] = useState('desc');
  const [filters, setFilters] = useState({ status: '', source: '', search: '', startDate: '', endDate: '' });
  const [formOpen, setFormOpen] = useState(false);
  const [editLead, setEditLead] = useState(null);
  const [detailOpen, setDetailOpen] = useState(false);
  const [detailId, setDetailId] = useState(null);

  const fetchLeads = useCallback(async () => {
    setLoading(true);
    try {
      const params = {
        assignedTo: user?._id,
        page: page + 1,
        limit: rowsPerPage,
        sort: `${order === 'desc' ? '-' : ''}${orderBy}`,
      };
      if (filters.status) params.status = filters.status;
      if (filters.source) params.source = filters.source;
      if (filters.search) params.search = filters.search;
      if (filters.startDate) params.startDate = filters.startDate;
      if (filters.endDate) params.endDate = filters.endDate;

      const res = await leadService.getLeads(params);
      const data = res.data?.data || res.data;
      const items = data.leads || data.results || data || [];
      setLeads(Array.isArray(items) ? items : []);
      setTotal(data.total || data.totalCount || data.count || items.length || 0);
    } catch {
      enqueueSnackbar('Failed to load leads', { variant: 'error' });
    } finally {
      setLoading(false);
    }
  }, [enqueueSnackbar, user?._id, page, rowsPerPage, orderBy, order, filters]);

  useEffect(() => { fetchLeads(); }, [fetchLeads]);

  useEffect(() => {
    if (searchParams.get('action') === 'new') setFormOpen(true);
    if (searchParams.get('id')) {
      setDetailId(searchParams.get('id'));
      setDetailOpen(true);
    }
  }, [searchParams]);

  const handleSort = (column) => {
    const isAsc = orderBy === column && order === 'asc';
    setOrder(isAsc ? 'desc' : 'asc');
    setOrderBy(column);
  };

  const handleFilterChange = (field, value) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
    setPage(0);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this lead?')) return;
    try {
      await leadService.deleteLead(id);
      enqueueSnackbar('Lead deleted successfully', { variant: 'success' });
      fetchLeads();
    } catch {
      enqueueSnackbar('Failed to delete lead', { variant: 'error' });
    }
  };

  const columns = [
    { id: 'leadId', label: 'Lead ID', sortable: true },
    { id: 'customerName', label: 'Customer', sortable: true },
    { id: 'company', label: 'Company', sortable: true },
    { id: 'source', label: 'Source', sortable: true },
    { id: 'status', label: 'Status', sortable: true },
    { id: 'createdAt', label: 'Created', sortable: true },
    { id: 'assignedToName', label: 'Assigned To', sortable: false },
    { id: 'actions', label: 'Actions', sortable: false },
  ];

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h5">Lead Management</Typography>
        <Button variant="contained" startIcon={<Add />} onClick={() => { setEditLead(null); setFormOpen(true); }}>
          New Lead
        </Button>
      </Box>

      <Paper sx={{ p: 2, mb: 3 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} sm={6} md={2}>
            <TextField
              fullWidth size="small" placeholder="Search customer/company"
              value={filters.search}
              onChange={(e) => handleFilterChange('search', e.target.value)}
              InputProps={{ startAdornment: <Search sx={{ mr: 1, color: 'text.secondary', fontSize: 20 }} /> }}
            />
          </Grid>
          <Grid item xs={6} sm={3} md={2}>
            <FormControl fullWidth size="small">
              <InputLabel>Status</InputLabel>
              <Select value={filters.status} label="Status" onChange={(e) => handleFilterChange('status', e.target.value)}>
                <MenuItem value="">All</MenuItem>
                {STATUSES.map((s) => <MenuItem key={s} value={s}>{s}</MenuItem>)}
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={6} sm={3} md={2}>
            <FormControl fullWidth size="small">
              <InputLabel>Source</InputLabel>
              <Select value={filters.source} label="Source" onChange={(e) => handleFilterChange('source', e.target.value)}>
                <MenuItem value="">All</MenuItem>
                {SOURCES.map((s) => <MenuItem key={s} value={s}>{s}</MenuItem>)}
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={6} sm={3} md={2}>
            <TextField
              fullWidth size="small" type="date" label="From"
              value={filters.startDate}
              onChange={(e) => handleFilterChange('startDate', e.target.value)}
              InputLabelProps={{ shrink: true }}
            />
          </Grid>
          <Grid item xs={6} sm={3} md={2}>
            <TextField
              fullWidth size="small" type="date" label="To"
              value={filters.endDate}
              onChange={(e) => handleFilterChange('endDate', e.target.value)}
              InputLabelProps={{ shrink: true }}
            />
          </Grid>
        </Grid>
      </Paper>

      <Paper sx={{ p: 2 }}>
        {loading ? (
          <Box sx={{ p: 3 }}>{[1, 2, 3, 4, 5].map((i) => <Skeleton key={i} variant="text" sx={{ mb: 1 }} />)}</Box>
        ) : (
          <>
            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    {columns.map((col) => (
                      <TableCell key={col.id}>
                        {col.sortable ? (
                          <TableSortLabel
                            active={orderBy === col.id}
                            direction={orderBy === col.id ? order : 'asc'}
                            onClick={() => handleSort(col.id)}
                          >
                            {col.label}
                          </TableSortLabel>
                        ) : col.label}
                      </TableCell>
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {leads.length === 0 ? (
                    <TableRow><TableCell colSpan={columns.length} align="center">No leads found</TableCell></TableRow>
                  ) : leads.map((lead) => {
                    const leadId = lead._id || lead.id;
                    return (
                      <TableRow
                        key={leadId}
                        hover
                        sx={{ cursor: 'pointer' }}
                        onClick={() => { setDetailId(leadId); setDetailOpen(true); }}
                      >
                        <TableCell>{lead.leadId || leadId?.slice(-6).toUpperCase() || '-'}</TableCell>
                        <TableCell>{lead.customerName || lead.customer?.name || '-'}</TableCell>
                        <TableCell>{lead.company || '-'}</TableCell>
                        <TableCell>{lead.source || '-'}</TableCell>
                        <TableCell><StatusBadge status={lead.status} /></TableCell>
                        <TableCell>{lead.createdAt ? new Date(lead.createdAt).toLocaleDateString() : '-'}</TableCell>
                        <TableCell>{lead.assignedTo?.name || lead.assignedToName || user?.name || '-'}</TableCell>
                        <TableCell onClick={(e) => e.stopPropagation()}>
                          <Box sx={{ display: 'flex', gap: 0.5 }}>
                            <Button size="small" onClick={() => { setEditLead(lead); setFormOpen(true); }}>Edit</Button>
                            {user?.role === 'SUPER_ADMIN' && (
                              <Button size="small" color="error" onClick={() => handleDelete(leadId)}>Delete</Button>
                            )}
                          </Box>
                        </TableCell>
                      </TableRow>
                    );
                  })}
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
              rowsPerPageOptions={[5, 10, 25, 50]}
            />
          </>
        )}
      </Paper>

      <LeadForm
        open={formOpen}
        onClose={() => setFormOpen(false)}
        lead={editLead}
        onSaved={() => { setFormOpen(false); setEditLead(null); fetchLeads(); }}
      />
      <LeadDetail
        open={detailOpen}
        onClose={() => { setDetailOpen(false); setDetailId(null); }}
        leadId={detailId}
        onUpdated={fetchLeads}
      />
    </Box>
  );
};

export default LeadList;
