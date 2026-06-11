import React, { useState } from 'react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions, Box, Typography, Button,
  Grid, Chip, IconButton, Tooltip, TextField, FormControl, InputLabel, Select,
  MenuItem, CircularProgress, Divider, List, ListItem, ListItemText, ListItemIcon,
  Paper, Avatar,
} from '@mui/material';
import {
  Close, CloudUpload, CheckCircle, Image as ImageIcon, PictureAsPdf,
  Link as LinkIcon, History, Schedule, Person, Category, Verified,
} from '@mui/icons-material';
import { useSnackbar } from 'notistack';
import StatusBadge from '../../components/StatusBadge';
import complianceService from '../../services/complianceService';
import { formatDate, formatDateTime } from '../../utils/helpers';

const TaskDetail = ({ open, task, users, onClose, onUpdate }) => {
  const { enqueueSnackbar } = useSnackbar();
  const [uploading, setUploading] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [verifyNotes, setVerifyNotes] = useState('');
  const [statusUpdate, setStatusUpdate] = useState('');
  const [statusNotes, setStatusNotes] = useState('');

  if (!task) return null;

  const getUserName = (userId) => {
    const u = users.find((u) => u._id === userId || u.id === userId);
    return u ? u.name : userId || 'Unknown';
  };

  const getPriorityColor = (p) => {
    switch (p?.toLowerCase()) {
      case 'high': return 'error';
      case 'medium': return 'warning';
      case 'low': return 'success';
      default: return 'default';
    }
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      await complianceService.uploadEvidence(task._id || task.id, formData);
      enqueueSnackbar('Evidence uploaded successfully', { variant: 'success' });
      if (onUpdate) onUpdate();
    } catch (err) {
      enqueueSnackbar(err.response?.data?.message || 'Upload failed', { variant: 'error' });
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleVerify = async () => {
    setVerifying(true);
    try {
      await complianceService.updateTaskStatus(task._id || task.id, 'verified');
      if (verifyNotes) {
        await complianceService.updateTask(task._id || task.id, { verificationNotes: verifyNotes });
      }
      enqueueSnackbar('Task verified successfully', { variant: 'success' });
      setVerifyNotes('');
      if (onUpdate) onUpdate();
    } catch (err) {
      enqueueSnackbar(err.response?.data?.message || 'Verification failed', { variant: 'error' });
    } finally {
      setVerifying(false);
    }
  };

  const handleStatusUpdate = async () => {
    if (!statusUpdate) return;
    try {
      await complianceService.updateTaskStatus(task._id || task.id, statusUpdate);
      if (statusNotes) {
        await complianceService.updateTask(task._id || task.id, { notes: statusNotes });
      }
      enqueueSnackbar('Status updated', { variant: 'success' });
      setStatusUpdate('');
      setStatusNotes('');
      if (onUpdate) onUpdate();
    } catch (err) {
      enqueueSnackbar(err.response?.data?.message || 'Update failed', { variant: 'error' });
    }
  };

  const evidence = task.evidence || [];

  const activityLog = task.activityLog || task.statusHistory || task.timeline || [];

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth scroll="paper">
      <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h6">Task Details</Typography>
        <IconButton onClick={onClose} size="small"><Close /></IconButton>
      </DialogTitle>
      <DialogContent dividers>
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <Typography variant="h5" sx={{ fontWeight: 600, mb: 1 }}>{task.title}</Typography>
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 2 }}>
              <StatusBadge status={task.status} size="medium" />
              <Chip label={task.priority} size="small" color={getPriorityColor(task.priority)} />
            </Box>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
              {task.description || 'No description provided.'}
            </Typography>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
              <Category fontSize="small" color="action" />
              <Typography variant="body2"><strong>Department:</strong> {task.department || 'N/A'}</Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
              <Person fontSize="small" color="action" />
              <Typography variant="body2"><strong>Assigned To:</strong> {getUserName(task.assignedTo)}</Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
              <Person fontSize="small" color="action" />
              <Typography variant="body2"><strong>Created By:</strong> {getUserName(task.createdBy)}</Typography>
            </Box>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
              <Schedule fontSize="small" color="action" />
              <Typography variant="body2"><strong>Due Date:</strong> {formatDate(task.dueDate)}</Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
              <Schedule fontSize="small" color="action" />
              <Typography variant="body2"><strong>Created:</strong> {formatDateTime(task.createdAt)}</Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
              <Schedule fontSize="small" color="action" />
              <Typography variant="body2"><strong>Updated:</strong> {formatDateTime(task.updatedAt)}</Typography>
            </Box>
          </Grid>
        </Grid>

        <Divider sx={{ my: 3 }} />

        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Typography variant="h6" sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
              <CloudUpload fontSize="small" /> Evidence
            </Typography>
            {evidence.length === 0 ? (
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>No evidence uploaded yet.</Typography>
            ) : (
              <List dense sx={{ mb: 2 }}>
                {evidence.map((ev, idx) => (
                  <ListItem key={idx} sx={{ px: 0 }}>
                    <ListItemIcon sx={{ minWidth: 36 }}>
                      {ev.type === 'image' || ev.mimeType?.startsWith('image/') ? (
                        <Avatar src={ev.url} variant="rounded" sx={{ width: 40, height: 40 }}>
                          <ImageIcon />
                        </Avatar>
                      ) : (
                        <PictureAsPdf color="error" />
                      )}
                    </ListItemIcon>
                    <ListItemText
                      primary={
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                          <Typography variant="body2" component="a" href={ev.url} target="_blank" sx={{ color: 'primary.main', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>
                            {ev.name || `Evidence ${idx + 1}`}
                          </Typography>
                          <LinkIcon sx={{ fontSize: 14, color: 'text.secondary' }} />
                        </Box>
                      }
                      secondary={`Uploaded by ${getUserName(ev.uploadedBy)} on ${formatDateTime(ev.createdAt || ev.uploadedAt)}`}
                      secondaryTypographyProps={{ variant: 'caption' }}
                    />
                  </ListItem>
                ))}
              </List>
            )}
            <Button
              variant="outlined" component="label" startIcon={uploading ? <CircularProgress size={16} /> : <CloudUpload />}
              disabled={uploading}
            >
              {uploading ? 'Uploading...' : 'Upload Evidence'}
              <input type="file" hidden onChange={handleFileUpload} accept="image/*,.pdf,.doc,.docx" />
            </Button>
          </Grid>

          <Grid item xs={12} md={6}>
            <Typography variant="h6" sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
              <History fontSize="small" /> Activity Timeline
            </Typography>
            {activityLog.length === 0 ? (
              <Typography variant="body2" color="text.secondary">No activity recorded.</Typography>
            ) : (
              <List dense>
                {activityLog.slice(-5).reverse().map((entry, idx) => (
                  <ListItem key={idx} sx={{ px: 0 }}>
                    <ListItemIcon sx={{ minWidth: 36 }}>
                      <Avatar sx={{ width: 24, height: 24, bgcolor: 'primary.main', fontSize: 12 }}>
                        {entry.action?.[0] || entry.status?.[0] || '?'}
                      </Avatar>
                    </ListItemIcon>
                    <ListItemText
                      primary={
                        <Typography variant="body2">
                          {entry.action ? `${entry.action}: ` : ''}
                          <StatusBadge status={entry.status || entry.newStatus} />
                          {entry.oldStatus && <> (was <StatusBadge status={entry.oldStatus} />)</>}
                        </Typography>
                      }
                      secondary={
                        <Typography variant="caption" color="text.secondary">
                          {formatDateTime(entry.createdAt || entry.timestamp)} {entry.updatedBy ? `by ${getUserName(entry.updatedBy)}` : ''}
                        </Typography>
                      }
                    />
                  </ListItem>
                ))}
              </List>
            )}
          </Grid>
        </Grid>

        <Divider sx={{ my: 3 }} />

        <Typography variant="h6" sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
          <Verified fontSize="small" /> Verification
        </Typography>
        <Paper variant="outlined" sx={{ p: 2, mb: 2, bgcolor: 'background.default' }}>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth size="small">
                <InputLabel>Update Status</InputLabel>
                <Select value={statusUpdate} label="Update Status" onChange={(e) => setStatusUpdate(e.target.value)}>
                  <MenuItem value="open">Open</MenuItem>
                  <MenuItem value="in-progress">In Progress</MenuItem>
                  <MenuItem value="in_progress">In Progress</MenuItem>
                  <MenuItem value="verified">Verified</MenuItem>
                  <MenuItem value="completed">Completed</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Button
                variant="contained" color="primary"
                onClick={handleStatusUpdate}
                disabled={!statusUpdate}
                fullWidth
              >
                Update Status
              </Button>
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth size="small" label="Status update notes"
                value={statusNotes} onChange={(e) => setStatusNotes(e.target.value)}
              />
            </Grid>
          </Grid>
        </Paper>

        <Paper variant="outlined" sx={{ p: 2, bgcolor: 'background.default' }}>
          <Typography variant="subtitle2" sx={{ mb: 1 }}>Mark as Verified</Typography>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                fullWidth size="small" label="Verification notes"
                value={verifyNotes} onChange={(e) => setVerifyNotes(e.target.value)}
                multiline rows={2}
              />
            </Grid>
            <Grid item xs={12}>
              <Button
                variant="contained" color="success"
                startIcon={verifying ? <CircularProgress size={16} /> : <CheckCircle />}
                onClick={handleVerify}
                disabled={verifying}
              >
                {verifying ? 'Verifying...' : 'Mark as Verified'}
              </Button>
            </Grid>
          </Grid>
        </Paper>
      </DialogContent>
      <DialogActions sx={{ px: 3, py: 2 }}>
        <Button onClick={onClose}>Close</Button>
      </DialogActions>
    </Dialog>
  );
};

export default TaskDetail;
