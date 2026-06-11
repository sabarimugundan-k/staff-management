import React, { useState, useEffect } from 'react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField,
  Grid, Typography, Select, MenuItem, InputLabel, FormControl, Box,
  IconButton, Accordion, AccordionSummary, AccordionDetails, CircularProgress,
} from '@mui/material';
import { ExpandMore, Add, Delete } from '@mui/icons-material';
import { useSnackbar } from 'notistack';
import { useAuth } from '../../context/AuthContext';
import leadService from '../../services/leadService';

const STATUSES = ['Lead', 'Contacted', 'Site Visit', 'Assessment', 'Proposal', 'Deal Closed', 'Lost'];
const SOURCES = ['Website', 'Referral', 'Social Media', 'Direct', 'Other'];

const emptyMaterial = { category: '', deviceType: '', qty: '', estWeight: '', refurbPct: '', reusePct: '', scrapPct: '', notes: '' };
const emptySiteVisit = { date: '', location: '', contactPerson: '', findings: '', images: [] };
const emptyProposal = { date: '', estValue: '', notes: '', status: 'Draft' };

const LeadForm = ({ open, onClose, lead, onSaved }) => {
  const { enqueueSnackbar } = useSnackbar();
  const { user } = useAuth();
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    leadId: '',
    customerName: '',
    company: '',
    contact: '',
    email: '',
    address: '',
    source: 'Website',
    status: 'Lead',
    assignedTo: user?._id || '',
    materials: [],
    siteVisits: [],
    proposal: null,
    notes: '',
  });

  const isEdit = !!lead;

  useEffect(() => {
    if (lead) {
      setForm({
        leadId: lead.leadId || '',
        customerName: lead.customerName || lead.customer?.name || '',
        company: lead.company || '',
        contact: lead.contact || '',
        email: lead.email || '',
        address: lead.address || '',
        source: lead.source || 'Website',
        status: lead.status || 'Lead',
        assignedTo: lead.assignedTo?._id || lead.assignedTo || user?._id || '',
        materials: lead.materials?.length > 0 ? lead.materials.map(m => ({ ...m })) : [{ ...emptyMaterial }],
        siteVisits: lead.siteVisits?.length > 0 ? lead.siteVisits.map(s => ({ ...s })) : [{ ...emptySiteVisit }],
        proposal: lead.proposal ? { ...lead.proposal } : null,
        notes: lead.notes || '',
      });
    } else {
      setForm({
        leadId: `LID-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`,
        customerName: '',
        company: '',
        contact: '',
        email: '',
        address: '',
        source: 'Website',
        status: 'Lead',
        assignedTo: user?._id || '',
        materials: [{ ...emptyMaterial }],
        siteVisits: [{ ...emptySiteVisit }],
        proposal: null,
        notes: '',
      });
    }
  }, [lead, user?._id]);

  const handleChange = (field) => (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleMaterialChange = (index, field) => (e) => {
    const updated = [...form.materials];
    updated[index] = { ...updated[index], [field]: e.target.value };
    setForm((prev) => ({ ...prev, materials: updated }));
  };

  const addMaterial = () => setForm((prev) => ({ ...prev, materials: [...prev.materials, { ...emptyMaterial }] }));
  const removeMaterial = (index) => setForm((prev) => ({ ...prev, materials: prev.materials.filter((_, i) => i !== index) }));

  const handleSiteVisitChange = (index, field) => (e) => {
    const updated = [...form.siteVisits];
    updated[index] = { ...updated[index], [field]: e.target.value };
    setForm((prev) => ({ ...prev, siteVisits: updated }));
  };

  const addSiteVisit = () => setForm((prev) => ({ ...prev, siteVisits: [...prev.siteVisits, { ...emptySiteVisit }] }));
  const removeSiteVisit = (index) => setForm((prev) => ({ ...prev, siteVisits: prev.siteVisits.filter((_, i) => i !== index) }));

  const handleProposalChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, proposal: { ...(prev.proposal || emptyProposal), [field]: e.target.value } }));
  };

  const handleSubmit = async () => {
    if (!form.customerName) {
      enqueueSnackbar('Customer name is required', { variant: 'warning' });
      return;
    }
    setSaving(true);
    try {
      const payload = {
        ...form,
        customer: { name: form.customerName },
        materials: form.materials.filter((m) => m.category || m.deviceType),
        siteVisits: form.siteVisits.filter((s) => s.date || s.location),
        proposal: form.proposal?.date || form.proposal?.estValue ? form.proposal : undefined,
      };
      if (isEdit) {
        await leadService.updateLead(lead._id || lead.id, payload);
        enqueueSnackbar('Lead updated successfully', { variant: 'success' });
      } else {
        await leadService.createLead(payload);
        enqueueSnackbar('Lead created successfully', { variant: 'success' });
      }
      if (onSaved) onSaved();
    } catch {
      enqueueSnackbar(`Failed to ${isEdit ? 'update' : 'create'} lead`, { variant: 'error' });
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>{isEdit ? 'Edit Lead' : 'Create New Lead'}</DialogTitle>
      <DialogContent dividers>
        <Grid container spacing={2} sx={{ mt: 0.5 }}>
          <Grid item xs={12} sm={4}>
            <TextField fullWidth size="small" label="Lead ID" value={form.leadId} disabled />
          </Grid>
          <Grid item xs={12} sm={4}>
            <FormControl fullWidth size="small">
              <InputLabel>Status</InputLabel>
              <Select value={form.status} label="Status" onChange={handleChange('status')}>
                {STATUSES.map((s) => <MenuItem key={s} value={s}>{s}</MenuItem>)}
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={4}>
            <FormControl fullWidth size="small">
              <InputLabel>Source</InputLabel>
              <Select value={form.source} label="Source" onChange={handleChange('source')}>
                {SOURCES.map((s) => <MenuItem key={s} value={s}>{s}</MenuItem>)}
              </Select>
            </FormControl>
          </Grid>
        </Grid>

        <Typography variant="subtitle1" sx={{ mt: 3, mb: 1, fontWeight: 600 }}>Customer Information</Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <TextField fullWidth size="small" label="Customer Name" value={form.customerName} onChange={handleChange('customerName')} required />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField fullWidth size="small" label="Company" value={form.company} onChange={handleChange('company')} />
          </Grid>
          <Grid item xs={12} sm={4}>
            <TextField fullWidth size="small" label="Contact Number" value={form.contact} onChange={handleChange('contact')} />
          </Grid>
          <Grid item xs={12} sm={4}>
            <TextField fullWidth size="small" label="Email" type="email" value={form.email} onChange={handleChange('email')} />
          </Grid>
          <Grid item xs={12} sm={4}>
            <TextField fullWidth size="small" label="Address" value={form.address} onChange={handleChange('address')} />
          </Grid>
        </Grid>

        <Accordion sx={{ mt: 2 }} defaultExpanded>
          <AccordionSummary expandIcon={<ExpandMore />}>Material Assessment</AccordionSummary>
          <AccordionDetails>
            {form.materials.map((mat, i) => (
              <Box key={i} sx={{ mb: 2, p: 2, border: '1px solid', borderColor: 'divider', borderRadius: 1 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2" fontWeight={600}>Item #{i + 1}</Typography>
                  {form.materials.length > 1 && (
                    <IconButton size="small" color="error" onClick={() => removeMaterial(i)}><Delete fontSize="small" /></IconButton>
                  )}
                </Box>
                <Grid container spacing={1}>
                  <Grid item xs={6} sm={3}>
                    <TextField fullWidth size="small" label="Category" value={mat.category} onChange={handleMaterialChange(i, 'category')} />
                  </Grid>
                  <Grid item xs={6} sm={3}>
                    <TextField fullWidth size="small" label="Device Type" value={mat.deviceType} onChange={handleMaterialChange(i, 'deviceType')} />
                  </Grid>
                  <Grid item xs={4} sm={2}>
                    <TextField fullWidth size="small" label="Qty" type="number" value={mat.qty} onChange={handleMaterialChange(i, 'qty')} />
                  </Grid>
                  <Grid item xs={4} sm={2}>
                    <TextField fullWidth size="small" label="Est Weight (kg)" type="number" value={mat.estWeight} onChange={handleMaterialChange(i, 'estWeight')} />
                  </Grid>
                  <Grid item xs={4} sm={2}>
                    <TextField fullWidth size="small" label="Refurb %" type="number" value={mat.refurbPct} onChange={handleMaterialChange(i, 'refurbPct')} />
                  </Grid>
                  <Grid item xs={4} sm={2}>
                    <TextField fullWidth size="small" label="Reuse %" type="number" value={mat.reusePct} onChange={handleMaterialChange(i, 'reusePct')} />
                  </Grid>
                  <Grid item xs={4} sm={2}>
                    <TextField fullWidth size="small" label="Scrap %" type="number" value={mat.scrapPct} onChange={handleMaterialChange(i, 'scrapPct')} />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField fullWidth size="small" label="Notes" value={mat.notes} onChange={handleMaterialChange(i, 'notes')} />
                  </Grid>
                </Grid>
              </Box>
            ))}
            <Button size="small" startIcon={<Add />} onClick={addMaterial}>Add Material Item</Button>
          </AccordionDetails>
        </Accordion>

        <Accordion>
          <AccordionSummary expandIcon={<ExpandMore />}>Site Visit</AccordionSummary>
          <AccordionDetails>
            {form.siteVisits.map((sv, i) => (
              <Box key={i} sx={{ mb: 2, p: 2, border: '1px solid', borderColor: 'divider', borderRadius: 1 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2" fontWeight={600}>Visit #{i + 1}</Typography>
                  {form.siteVisits.length > 1 && (
                    <IconButton size="small" color="error" onClick={() => removeSiteVisit(i)}><Delete fontSize="small" /></IconButton>
                  )}
                </Box>
                <Grid container spacing={1}>
                  <Grid item xs={6} sm={3}>
                    <TextField fullWidth size="small" type="date" label="Date" value={sv.date} onChange={handleSiteVisitChange(i, 'date')} InputLabelProps={{ shrink: true }} />
                  </Grid>
                  <Grid item xs={6} sm={3}>
                    <TextField fullWidth size="small" label="Location" value={sv.location} onChange={handleSiteVisitChange(i, 'location')} />
                  </Grid>
                  <Grid item xs={6} sm={3}>
                    <TextField fullWidth size="small" label="Contact Person" value={sv.contactPerson} onChange={handleSiteVisitChange(i, 'contactPerson')} />
                  </Grid>
                  <Grid item xs={6} sm={3}>
                    <TextField fullWidth size="small" label="Findings" value={sv.findings} onChange={handleSiteVisitChange(i, 'findings')} />
                  </Grid>
                </Grid>
              </Box>
            ))}
            <Button size="small" startIcon={<Add />} onClick={addSiteVisit}>Add Site Visit</Button>
          </AccordionDetails>
        </Accordion>

        <Accordion>
          <AccordionSummary expandIcon={<ExpandMore />}>Proposal</AccordionSummary>
          <AccordionDetails>
            <Grid container spacing={2}>
              <Grid item xs={6} sm={4}>
                <TextField fullWidth size="small" type="date" label="Proposal Date" value={form.proposal?.date || ''} onChange={handleProposalChange('date')} InputLabelProps={{ shrink: true }} />
              </Grid>
              <Grid item xs={6} sm={4}>
                <TextField fullWidth size="small" label="Est Value ($)" type="number" value={form.proposal?.estValue || ''} onChange={handleProposalChange('estValue')} />
              </Grid>
              <Grid item xs={12} sm={4}>
                <FormControl fullWidth size="small">
                  <InputLabel>Proposal Status</InputLabel>
                  <Select value={form.proposal?.status || 'Draft'} label="Proposal Status" onChange={handleProposalChange('status')}>
                    <MenuItem value="Draft">Draft</MenuItem>
                    <MenuItem value="Sent">Sent</MenuItem>
                    <MenuItem value="Accepted">Accepted</MenuItem>
                    <MenuItem value="Rejected">Rejected</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <TextField fullWidth size="small" label="Proposal Notes" multiline rows={2} value={form.proposal?.notes || ''} onChange={handleProposalChange('notes')} />
              </Grid>
            </Grid>
          </AccordionDetails>
        </Accordion>

        <Grid item xs={12} sx={{ mt: 2 }}>
          <TextField fullWidth size="small" label="General Notes" multiline rows={2} value={form.notes} onChange={handleChange('notes')} />
        </Grid>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} disabled={saving}>Cancel</Button>
        <Button variant="contained" onClick={handleSubmit} disabled={saving}>
          {saving ? <CircularProgress size={20} sx={{ mr: 1 }} /> : null}
          {isEdit ? 'Update Lead' : 'Create Lead'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default LeadForm;
