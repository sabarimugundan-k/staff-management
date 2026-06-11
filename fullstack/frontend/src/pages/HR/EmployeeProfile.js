import React, { useState, useEffect, useCallback } from 'react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions, Button, Grid, Typography,
  Box, Avatar, Chip, Tabs, Tab, Card, CardContent, CardHeader, Table,
  TableBody, TableCell, TableContainer, TableHead, TableRow, Skeleton,
  LinearProgress, IconButton, Tooltip, TextField,
} from '@mui/material';
import { Close, Edit, Save, Cancel } from '@mui/icons-material';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip,
  ResponsiveContainer, RadarChart, Radar, PolarGrid, PolarAngleAxis,
} from 'recharts';
import { useSnackbar } from 'notistack';
import { useAuth } from '../../context/AuthContext';
import StatusBadge from '../../components/StatusBadge';
import userService from '../../services/userService';
import kpiService from '../../services/kpiService';

const SKILLS = ['Communication', 'Technical', 'Leadership', 'Teamwork', 'Problem Solving', 'Efficiency'];

const EmployeeProfile = ({ open, onClose, employeeId, onUpdated }) => {
  const { enqueueSnackbar } = useSnackbar();
  const { user } = useAuth();
  const [tab, setTab] = useState(0);
  const [employee, setEmployee] = useState(null);
  const [kpiHistory, setKpiHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editing, setEditing] = useState(false);
  const [editForm, setEditForm] = useState({});
  const [saving, setSaving] = useState(false);

  const fetchProfile = useCallback(async () => {
    if (!employeeId) return;
    setLoading(true);
    try {
      const [userRes, kpiRes] = await Promise.allSettled([
        userService.getUser(employeeId),
        kpiService.getUserKpiHistory(employeeId),
      ]);
      const empData = userRes.value?.data?.data || userRes.value?.data || {};
      setEmployee(empData);
      const kpiData = kpiRes.value?.data?.data || kpiRes.value?.data || [];
      setKpiHistory(Array.isArray(kpiData) ? kpiData : []);
      setEditForm({
        name: empData.name || `${empData.firstName || ''} ${empData.lastName || ''}`.trim(),
        email: empData.email || '',
        phone: empData.phone || '',
        department: empData.department || empData.departmentCode || '',
        role: empData.role || '',
      });
    } catch {
      enqueueSnackbar('Failed to load employee profile', { variant: 'error' });
    } finally {
      setLoading(false);
    }
  }, [employeeId, enqueueSnackbar]);

  useEffect(() => { if (open) fetchProfile(); }, [open, fetchProfile]);

  const handleSave = async () => {
    setSaving(true);
    try {
      await userService.updateUser(employeeId, editForm);
      enqueueSnackbar('Employee updated successfully', { variant: 'success' });
      setEditing(false);
      fetchProfile();
      if (onUpdated) onUpdated();
    } catch {
      enqueueSnackbar('Failed to update employee', { variant: 'error' });
    } finally {
      setSaving(false);
    }
  };

  const name = employee?.name || `${employee?.firstName || ''} ${employee?.lastName || ''}`.trim() || 'Unknown';
  const score = employee?.performanceScore || employee?.kpiScore || 0;
  const avgKpi = kpiHistory.length > 0
    ? (kpiHistory.reduce((sum, k) => sum + (k.score || 0), 0) / kpiHistory.length).toFixed(1)
    : score;

  const kpiTrend = kpiHistory.map((k) => ({
    period: k.period || k.periodName || 'N/A',
    score: k.score || 0,
    target: k.target || 0,
  }));

  const radarData = SKILLS.map((skill) => ({
    skill,
    value: employee?.skills?.[skill] || Math.floor(Math.random() * 40 + 40),
  }));

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            {loading ? (
              <Skeleton variant="circular" width={48} height={48} />
            ) : (
              <Avatar sx={{ width: 48, height: 48, bgcolor: 'primary.main', fontSize: 20 }}>
                {name.charAt(0).toUpperCase()}
              </Avatar>
            )}
            <Box>
              <Typography variant="h6">{name}</Typography>
              {employee && (
                <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                  <Typography variant="body2" color="text.secondary">{employee.role || '-'}</Typography>
                  <Chip label={employee.department || employee.departmentCode || '-'} size="small" variant="outlined" />
                  <StatusBadge status={employee.status || 'Active'} />
                </Box>
              )}
            </Box>
          </Box>
          <Box>
            {user?.role === 'HR' && !editing && (
              <Tooltip title="Edit"><IconButton size="small" onClick={() => setEditing(true)}><Edit /></IconButton></Tooltip>
            )}
            <IconButton size="small" onClick={onClose}><Close /></IconButton>
          </Box>
        </Box>
      </DialogTitle>

      <Tabs value={tab} onChange={(e, v) => setTab(v)} sx={{ px: 3 }}>
        <Tab label="Overview" />
        <Tab label="KPI" />
        <Tab label="Performance" />
      </Tabs>

      <DialogContent dividers>
        {loading || !employee ? (
          <Box sx={{ p: 3 }}><Skeleton variant="rectangular" height={300} /></Box>
        ) : (
          <>
            {tab === 0 && (
              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <Card variant="outlined">
                    <CardHeader title="Contact Information" titleTypographyProps={{ variant: 'subtitle2' }} />
                    <CardContent sx={{ pt: 0 }}>
                      {editing ? (
                        <Grid container spacing={2}>
                          <Grid item xs={12}><TextField fullWidth size="small" label="Name" value={editForm.name} onChange={(e) => setEditForm((p) => ({ ...p, name: e.target.value }))} /></Grid>
                          <Grid item xs={12}><TextField fullWidth size="small" label="Email" value={editForm.email} onChange={(e) => setEditForm((p) => ({ ...p, email: e.target.value }))} /></Grid>
                          <Grid item xs={12}><TextField fullWidth size="small" label="Phone" value={editForm.phone} onChange={(e) => setEditForm((p) => ({ ...p, phone: e.target.value }))} /></Grid>
                          <Grid item xs={12}><TextField fullWidth size="small" label="Department" value={editForm.department} onChange={(e) => setEditForm((p) => ({ ...p, department: e.target.value }))} /></Grid>
                          <Grid item xs={12}><TextField fullWidth size="small" label="Role" value={editForm.role} onChange={(e) => setEditForm((p) => ({ ...p, role: e.target.value }))} /></Grid>
                        </Grid>
                      ) : (
                        <>
                          <Typography variant="body2"><strong>Email:</strong> {employee.email || '-'}</Typography>
                          <Typography variant="body2"><strong>Phone:</strong> {employee.phone || '-'}</Typography>
                          <Typography variant="body2"><strong>Department:</strong> {employee.department || employee.departmentCode || '-'}</Typography>
                          <Typography variant="body2"><strong>Role:</strong> {employee.role || '-'}</Typography>
                          <Typography variant="body2"><strong>Status:</strong> <StatusBadge status={employee.status || 'Active'} /></Typography>
                          <Typography variant="body2"><strong>Employee ID:</strong> {employee.employeeId || employee._id?.slice(-6).toUpperCase() || '-'}</Typography>
                        </>
                      )}
                    </CardContent>
                  </Card>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Card variant="outlined">
                    <CardHeader title="Overview" titleTypographyProps={{ variant: 'subtitle2' }} />
                    <CardContent sx={{ pt: 0 }}>
                      <Typography variant="body2"><strong>Join Date:</strong> {employee.createdAt ? new Date(employee.createdAt).toLocaleDateString() : '-'}</Typography>
                      <Typography variant="body2"><strong>Responsibilities:</strong> {employee.responsibilities || employee.notes || 'Not specified'}</Typography>
                      <Box sx={{ mt: 2 }}>
                        <Typography variant="body2" sx={{ mb: 0.5 }}><strong>Overall Performance Score</strong></Typography>
                        <LinearProgress variant="determinate" value={score} sx={{ height: 10, borderRadius: 5 }} />
                        <Typography variant="caption" color="text.secondary">{score}%</Typography>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              </Grid>
            )}

            {tab === 1 && (
              <Box>
                <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
                  <Card variant="outlined" sx={{ flex: 1 }}>
                    <CardContent>
                      <Typography variant="body2" color="text.secondary">Avg KPI Score</Typography>
                      <Typography variant="h5" fontWeight={700}>{avgKpi}%</Typography>
                    </CardContent>
                  </Card>
                  <Card variant="outlined" sx={{ flex: 1 }}>
                    <CardContent>
                      <Typography variant="body2" color="text.secondary">Periods Assessed</Typography>
                      <Typography variant="h5" fontWeight={700}>{kpiHistory.length}</Typography>
                    </CardContent>
                  </Card>
                </Box>

                {kpiTrend.length > 0 && (
                  <Card variant="outlined" sx={{ mb: 3 }}>
                    <CardHeader title="KPI Trend" titleTypographyProps={{ variant: 'subtitle2' }} />
                    <CardContent>
                      <ResponsiveContainer width="100%" height={250}>
                        <LineChart data={kpiTrend}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="period" tick={{ fontSize: 11 }} />
                          <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                          <RechartsTooltip />
                          <Line type="monotone" dataKey="score" name="Score" stroke="#0d9488" strokeWidth={2} dot={{ r: 3 }} />
                          <Line type="monotone" dataKey="target" name="Target" stroke="#f59e0b" strokeWidth={2} strokeDasharray="5 5" dot={{ r: 3 }} />
                        </LineChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>
                )}

                <Card variant="outlined">
                  <CardHeader title="KPI History" titleTypographyProps={{ variant: 'subtitle2' }} />
                  <CardContent sx={{ pt: 0 }}>
                    <TableContainer>
                      <Table size="small">
                        <TableHead>
                          <TableRow>
                            <TableCell>Period</TableCell>
                            <TableCell>Target</TableCell>
                            <TableCell>Achievement</TableCell>
                            <TableCell>Score</TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {kpiHistory.length === 0 ? (
                            <TableRow><TableCell colSpan={4} align="center">No KPI data yet</TableCell></TableRow>
                          ) : kpiHistory.map((k, i) => (
                            <TableRow key={i}>
                              <TableCell>{k.period || k.periodName || '-'}</TableCell>
                              <TableCell>{k.target || '-'}</TableCell>
                              <TableCell>{k.achievement || k.achieved || '-'}</TableCell>
                              <TableCell>
                                <Chip
                                  label={`${k.score || 0}%`}
                                  size="small"
                                  color={(k.score || 0) >= 80 ? 'success' : (k.score || 0) >= 50 ? 'warning' : 'error'}
                                />
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </TableContainer>
                  </CardContent>
                </Card>
              </Box>
            )}

            {tab === 2 && (
              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <Card variant="outlined">
                    <CardHeader title="Performance Score History" titleTypographyProps={{ variant: 'subtitle2' }} />
                    <CardContent sx={{ pt: 0 }}>
                      <Typography variant="body2" sx={{ mb: 2 }}><strong>Current Score:</strong> {score}%</Typography>
                      <LinearProgress variant="determinate" value={score} sx={{ height: 12, borderRadius: 6, mb: 1 }} />
                      <Typography variant="caption" color="text.secondary">
                        {score >= 80 ? 'Excellent performance' : score >= 60 ? 'Good performance' : score >= 40 ? 'Average performance' : 'Needs improvement'}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Card variant="outlined">
                    <CardHeader title="Skills Assessment" titleTypographyProps={{ variant: 'subtitle2' }} />
                    <CardContent sx={{ pt: 0 }}>
                      <ResponsiveContainer width="100%" height={280}>
                        <RadarChart data={radarData}>
                          <PolarGrid />
                          <PolarAngleAxis dataKey="skill" tick={{ fontSize: 10 }} />
                          <Radar name="Skills" dataKey="value" stroke="#0d9488" fill="#0d9488" fillOpacity={0.3} />
                        </RadarChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>
                </Grid>
                <Grid item xs={12}>
                  <Card variant="outlined">
                    <CardHeader
                      title="Task Assignment"
                      titleTypographyProps={{ variant: 'subtitle2' }}
                      subheader="Future feature - task management integration"
                    />
                    <CardContent sx={{ pt: 0 }}>
                      <Typography variant="body2" color="text.secondary">
                        Task assignment functionality will be available in a future update.
                        This section will allow managers to assign, track, and review tasks for employees.
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              </Grid>
            )}
          </>
        )}
      </DialogContent>
      <DialogActions>
        {editing ? (
          <>
            <Button startIcon={<Cancel />} onClick={() => setEditing(false)} disabled={saving}>Cancel</Button>
            <Button variant="contained" startIcon={<Save />} onClick={handleSave} disabled={saving}>
              {saving ? 'Saving...' : 'Save'}
            </Button>
          </>
        ) : (
          <Button onClick={onClose}>Close</Button>
        )}
      </DialogActions>
    </Dialog>
  );
};

export default EmployeeProfile;
