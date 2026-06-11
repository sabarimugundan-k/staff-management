import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box, Grid, Typography, Paper, Card, CardContent, CardActions, Button,
  Chip, Skeleton, IconButton, Tooltip,
} from '@mui/material';
import { ArrowForward, Person, Business, AttachMoney, AccessTime } from '@mui/icons-material';
import { useSnackbar } from 'notistack';
import { useAuth } from '../../context/AuthContext';
import StatusBadge from '../../components/StatusBadge';
import leadService from '../../services/leadService';

const PIPELINE_STAGES = ['Lead', 'Contacted', 'Site Visit', 'Assessment', 'Proposal', 'Deal Closed'];

const PipelineView = () => {
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();
  const { user } = useAuth();
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [advancing, setAdvancing] = useState(null);

  const fetchLeads = useCallback(async () => {
    setLoading(true);
    try {
      const res = await leadService.getLeads({ assignedTo: user?._id });
      const data = res.data?.data || res.data;
      const items = data.leads || data.results || data || [];
      setLeads(Array.isArray(items) ? items : []);
    } catch {
      enqueueSnackbar('Failed to load pipeline', { variant: 'error' });
    } finally {
      setLoading(false);
    }
  }, [enqueueSnackbar, user?._id]);

  useEffect(() => { fetchLeads(); }, [fetchLeads]);

  const nextStage = (current) => {
    const idx = PIPELINE_STAGES.indexOf(current);
    return idx >= 0 && idx < PIPELINE_STAGES.length - 1 ? PIPELINE_STAGES[idx + 1] : null;
  };

  const handleAdvance = async (lead) => {
    const next = nextStage(lead.status);
    if (!next) return;
    setAdvancing(lead._id || lead.id);
    try {
      await leadService.updateLeadStatus(lead._id || lead.id, next);
      enqueueSnackbar(`Lead advanced to ${next}`, { variant: 'success' });
      fetchLeads();
    } catch {
      enqueueSnackbar('Failed to advance lead', { variant: 'error' });
    } finally {
      setAdvancing(null);
    }
  };

  const getDaysInStage = (lead) => {
    if (!lead.statusUpdatedAt && !lead.createdAt) return 0;
    const from = lead.statusUpdatedAt ? new Date(lead.statusUpdatedAt) : new Date(lead.createdAt);
    return Math.floor((Date.now() - from.getTime()) / (1000 * 60 * 60 * 24));
  };

  const stageLeads = PIPELINE_STAGES.map((stage) => ({
    stage,
    leads: leads.filter((l) => l.status === stage),
  }));

  if (loading) {
    return (
      <Box>
        <Typography variant="h5" sx={{ mb: 3 }}>Pipeline View</Typography>
        <Grid container spacing={2}>
          {PIPELINE_STAGES.map((stage) => (
            <Grid item xs={12} sm={6} md={4} lg={2} key={stage}>
              <Paper sx={{ p: 2 }}><Skeleton variant="text" width="80%" /><Skeleton variant="rectangular" height={200} sx={{ mt: 1 }} /></Paper>
            </Grid>
          ))}
        </Grid>
      </Box>
    );
  }

  return (
    <Box>
      <Typography variant="h5" sx={{ mb: 3 }}>Pipeline View</Typography>

      <Grid container spacing={2} sx={{ overflowX: 'auto', flexWrap: 'nowrap', pb: 2 }}>
        {stageLeads.map(({ stage, leads: stageItems }) => (
          <Grid item key={stage} xs={12} sm={6} md={4} lg={2} sx={{ minWidth: 260 }}>
            <Paper
              sx={{
                p: 2,
                backgroundColor: stage === 'Deal Closed' ? 'success.light' : 'background.paper',
                minHeight: 400,
              }}
            >
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="subtitle1" fontWeight={600}>{stage}</Typography>
                <Chip label={stageItems.length} size="small" color={stage === 'Deal Closed' ? 'success' : 'default'} />
              </Box>

              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                {stageItems.length === 0 ? (
                  <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', py: 4 }}>
                    No leads
                  </Typography>
                ) : stageItems.map((lead) => {
                  const id = lead._id || lead.id;
                  const daysInStage = getDaysInStage(lead);
                  return (
                    <Card
                      key={id}
                      variant="outlined"
                      sx={{
                        cursor: 'pointer',
                        '&:hover': { boxShadow: 2 },
                        borderLeft: '3px solid',
                        borderLeftColor: stage === 'Deal Closed' ? 'success.main' : 'primary.main',
                      }}
                      onClick={() => navigate(`/bd/leads?id=${id}`)}
                    >
                      <CardContent sx={{ p: 1.5, '&:last-child': { pb: 1.5 } }}>
                        <Typography variant="body2" fontWeight={600} noWrap>
                          {lead.customerName || lead.customer?.name || 'Unknown'}
                        </Typography>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 0.5 }}>
                          <Business sx={{ fontSize: 14, color: 'text.secondary' }} />
                          <Typography variant="caption" color="text.secondary" noWrap>{lead.company || '-'}</Typography>
                        </Box>
                        {lead.proposal?.estValue && (
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 0.5 }}>
                            <AttachMoney sx={{ fontSize: 14, color: 'text.secondary' }} />
                            <Typography variant="caption" color="text.secondary">
                              ${Number(lead.proposal.estValue).toLocaleString()}
                            </Typography>
                          </Box>
                        )}
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 0.5 }}>
                          <AccessTime sx={{ fontSize: 14, color: 'text.secondary' }} />
                          <Typography variant="caption" color="text.secondary">{daysInStage}d in stage</Typography>
                        </Box>
                      </CardContent>
                      <CardActions sx={{ p: 1, pt: 0 }}>
                        {nextStage(stage) && (
                          <Button
                            size="small"
                            fullWidth
                            variant="text"
                            endIcon={<ArrowForward />}
                            onClick={(e) => { e.stopPropagation(); handleAdvance(lead); }}
                            disabled={advancing === id}
                          >
                            Move to {nextStage(stage)}
                          </Button>
                        )}
                      </CardActions>
                    </Card>
                  );
                })}
              </Box>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default PipelineView;
