import React, { useState, useEffect, useCallback } from 'react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions, Button, Grid, Typography,
  Box, Paper, Chip, Stepper, Step, StepLabel, StepContent, LinearProgress,
  Card, CardContent, CardHeader, IconButton, Tooltip, Skeleton, Divider,
} from '@mui/material';
import {
  Close, Edit, Delete, CheckCircle, Cancel, Send,
} from '@mui/icons-material';
import { useSnackbar } from 'notistack';
import { useAuth } from '../../context/AuthContext';
import StatusBadge from '../../components/StatusBadge';
import leadService from '../../services/leadService';
import LeadForm from './LeadForm';

const WORKFLOW_STAGES = [
  'Lead Created', 'Contacted', 'Site Visit Scheduled', 'Site Visit Completed',
  'Assessment', 'Proposal Sent', 'Negotiation', 'Deal Closed',
  'Contract Signed', 'Forwarded to OSCM',
];

const STATUS_MAP = {
  'Lead': 0, 'Contacted': 1, 'Site Visit': 3, 'Assessment': 4,
  'Proposal': 5, 'Deal Closed': 7,
};

const LeadDetail = ({ open, onClose, leadId, onUpdated }) => {
  const { enqueueSnackbar } = useSnackbar();
  const { user } = useAuth();
  const [lead, setLead] = useState(null);
  const [loading, setLoading] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [statusUpdating, setStatusUpdating] = useState(false);

  const fetchLead = useCallback(async () => {
    if (!leadId) return;
    setLoading(true);
    try {
      const res = await leadService.getLead(leadId);
      setLead(res.data?.data || res.data || {});
    } catch {
      enqueueSnackbar('Failed to load lead details', { variant: 'error' });
    } finally {
      setLoading(false);
    }
  }, [leadId, enqueueSnackbar]);

  useEffect(() => { if (open) fetchLead(); }, [open, fetchLead]);

  const handleStatusUpdate = async (newStatus) => {
    setStatusUpdating(true);
    try {
      await leadService.updateLeadStatus(leadId, newStatus);
      enqueueSnackbar(`Status updated to ${newStatus}`, { variant: 'success' });
      fetchLead();
      if (onUpdated) onUpdated();
    } catch {
      enqueueSnackbar('Failed to update status', { variant: 'error' });
    } finally {
      setStatusUpdating(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this lead?')) return;
    try {
      await leadService.deleteLead(leadId);
      enqueueSnackbar('Lead deleted', { variant: 'success' });
      if (onUpdated) onUpdated();
      onClose();
    } catch {
      enqueueSnackbar('Failed to delete lead', { variant: 'error' });
    }
  };

  const currentStep = lead ? STATUS_MAP[lead.status] ?? 0 : 0;

  const nextStatuses = {
    'Lead': 'Contacted',
    'Contacted': 'Site Visit',
    'Site Visit': 'Assessment',
    'Assessment': 'Proposal',
    'Proposal': 'Deal Closed',
  };

  return (
    <>
      <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
        <DialogTitle>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Typography variant="h6">
                Lead: {lead?.customerName || lead?.customer?.name || 'Loading...'}
              </Typography>
              {lead && <StatusBadge status={lead.status} size="medium" />}
            </Box>
            <Box>
              <Tooltip title="Edit"><IconButton size="small" onClick={() => setFormOpen(true)}><Edit /></IconButton></Tooltip>
              {user?.role === 'SUPER_ADMIN' && (
                <Tooltip title="Delete"><IconButton size="small" color="error" onClick={handleDelete}><Delete /></IconButton></Tooltip>
              )}
              <IconButton size="small" onClick={onClose}><Close /></IconButton>
            </Box>
          </Box>
        </DialogTitle>
        <DialogContent dividers>
          {loading || !lead ? (
            <Box sx={{ p: 3 }}><Skeleton variant="text" width="80%" height={30} /><Skeleton variant="rectangular" height={200} sx={{ mt: 2 }} /></Box>
          ) : (
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <Stepper activeStep={currentStep} alternativeLabel>
                  {WORKFLOW_STAGES.map((label, i) => (
                    <Step key={label} completed={i <= currentStep}>
                      <StepLabel>{label}</StepLabel>
                    </Step>
                  ))}
                </Stepper>
              </Grid>

              <Grid item xs={12}>
                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                  {Object.entries(nextStatuses).map(([from, to]) =>
                    lead.status === from ? (
                      <Button
                        key={to}
                        variant="contained"
                        size="small"
                        startIcon={<Send />}
                        onClick={() => handleStatusUpdate(to)}
                        disabled={statusUpdating}
                      >
                        Advance to {to}
                      </Button>
                    ) : null
                  )}
                  {['Deal Closed', 'Lost'].includes(lead.status) ? null : (
                    <Button
                      variant="outlined"
                      size="small"
                      color="error"
                      startIcon={<Cancel />}
                      onClick={() => handleStatusUpdate('Lost')}
                      disabled={statusUpdating}
                    >
                      Mark as Lost
                    </Button>
                  )}
                </Box>
              </Grid>

              <Grid item xs={12} md={6}>
                <Card variant="outlined">
                  <CardHeader title="Customer Information" titleTypographyProps={{ variant: 'subtitle2' }} />
                  <CardContent sx={{ pt: 0 }}>
                    <Typography variant="body2"><strong>Name:</strong> {lead.customerName || lead.customer?.name || '-'}</Typography>
                    <Typography variant="body2"><strong>Company:</strong> {lead.company || '-'}</Typography>
                    <Typography variant="body2"><strong>Contact:</strong> {lead.contact || '-'}</Typography>
                    <Typography variant="body2"><strong>Email:</strong> {lead.email || '-'}</Typography>
                    <Typography variant="body2"><strong>Address:</strong> {lead.address || '-'}</Typography>
                    <Typography variant="body2"><strong>Source:</strong> {lead.source || '-'}</Typography>
                  </CardContent>
                </Card>
              </Grid>

              <Grid item xs={12} md={6}>
                <Card variant="outlined">
                  <CardHeader title="Proposal" titleTypographyProps={{ variant: 'subtitle2' }} />
                  <CardContent sx={{ pt: 0 }}>
                    {lead.proposal ? (
                      <>
                        <Typography variant="body2"><strong>Date:</strong> {lead.proposal.date ? new Date(lead.proposal.date).toLocaleDateString() : '-'}</Typography>
                        <Typography variant="body2"><strong>Est Value:</strong> ${lead.proposal.estValue ? Number(lead.proposal.estValue).toLocaleString() : '-'}</Typography>
                        <Typography variant="body2"><strong>Status:</strong> <StatusBadge status={lead.proposal.status || 'Draft'} /></Typography>
                        <Typography variant="body2"><strong>Notes:</strong> {lead.proposal.notes || '-'}</Typography>
                      </>
                    ) : <Typography variant="body2" color="text.secondary">No proposal yet</Typography>}
                  </CardContent>
                </Card>
              </Grid>

              {(lead.materials?.length > 0) && (
                <Grid item xs={12}>
                  <Card variant="outlined">
                    <CardHeader title="Material Assessment" titleTypographyProps={{ variant: 'subtitle2' }} />
                    <CardContent sx={{ pt: 0 }}>
                      {lead.materials.map((mat, i) => (
                        <Box key={i} sx={{ mb: 2 }}>
                          <Typography variant="body2" fontWeight={600}>Item #{i + 1}: {mat.category || 'N/A'} - {mat.deviceType || 'N/A'}</Typography>
                          <Typography variant="body2">Qty: {mat.qty || '-'} | Est Weight: {mat.estWeight || '-'} kg</Typography>
                          <Box sx={{ mt: 1 }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                              <Typography variant="caption" sx={{ minWidth: 60 }}>Refurb:</Typography>
                              <LinearProgress variant="determinate" value={Number(mat.refurbPct) || 0} sx={{ flex: 1, height: 8, borderRadius: 4 }} />
                              <Typography variant="caption">{mat.refurbPct || 0}%</Typography>
                            </Box>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                              <Typography variant="caption" sx={{ minWidth: 60 }}>Reuse:</Typography>
                              <LinearProgress variant="determinate" value={Number(mat.reusePct) || 0} sx={{ flex: 1, height: 8, borderRadius: 4 }} color="secondary" />
                              <Typography variant="caption">{mat.reusePct || 0}%</Typography>
                            </Box>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              <Typography variant="caption" sx={{ minWidth: 60 }}>Scrap:</Typography>
                              <LinearProgress variant="determinate" value={Number(mat.scrapPct) || 0} sx={{ flex: 1, height: 8, borderRadius: 4 }} color="warning" />
                              <Typography variant="caption">{mat.scrapPct || 0}%</Typography>
                            </Box>
                          </Box>
                          {mat.notes && <Typography variant="caption" color="text.secondary">Notes: {mat.notes}</Typography>}
                          {i < lead.materials.length - 1 && <Divider sx={{ mt: 1 }} />}
                        </Box>
                      ))}
                    </CardContent>
                  </Card>
                </Grid>
              )}

              {(lead.siteVisits?.length > 0) && (
                <Grid item xs={12}>
                  <Card variant="outlined">
                    <CardHeader title="Site Visit History" titleTypographyProps={{ variant: 'subtitle2' }} />
                    <CardContent sx={{ pt: 0 }}>
                      {lead.siteVisits.map((sv, i) => (
                        <Box key={i} sx={{ display: 'flex', gap: 2, mb: 2 }}>
                          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                            <CheckCircle fontSize="small" color="primary" />
                            {i < lead.siteVisits.length - 1 && <Box sx={{ width: 1, flex: 1, bgcolor: 'divider', my: 0.5 }} />}
                          </Box>
                          <Box>
                            <Typography variant="body2"><strong>{sv.date ? new Date(sv.date).toLocaleDateString() : 'N/A'}</strong> - {sv.location || 'N/A'}</Typography>
                            <Typography variant="body2">Contact: {sv.contactPerson || '-'}</Typography>
                            <Typography variant="body2" color="text.secondary">{sv.findings || '-'}</Typography>
                          </Box>
                        </Box>
                      ))}
                    </CardContent>
                  </Card>
                </Grid>
              )}

              {lead.contract && (
                <Grid item xs={12}>
                  <Card variant="outlined" sx={{ borderColor: 'success.main' }}>
                    <CardHeader
                      title="Contract"
                      titleTypographyProps={{ variant: 'subtitle2' }}
                      action={<Chip label="Closed" color="success" size="small" />}
                    />
                    <CardContent sx={{ pt: 0 }}>
                      <Typography variant="body2"><strong>Contract ID:</strong> {lead.contract.contractId || lead.contract._id || '-'}</Typography>
                      <Typography variant="body2"><strong>Value:</strong> ${lead.contract.value ? Number(lead.contract.value).toLocaleString() : '-'}</Typography>
                      <Typography variant="body2"><strong>Signed Date:</strong> {lead.contract.signedDate ? new Date(lead.contract.signedDate).toLocaleDateString() : '-'}</Typography>
                      <Typography variant="body2"><strong>Forwarded to OSCM:</strong> {lead.contract.forwardedToOSCM ? 'Yes' : 'No'}</Typography>
                    </CardContent>
                  </Card>
                </Grid>
              )}
            </Grid>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose}>Close</Button>
        </DialogActions>
      </Dialog>

      <LeadForm
        open={formOpen}
        onClose={() => setFormOpen(false)}
        lead={lead}
        onSaved={() => { setFormOpen(false); fetchLead(); if (onUpdated) onUpdated(); }}
      />
    </>
  );
};

export default LeadDetail;
