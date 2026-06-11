import React from 'react';
import { Chip } from '@mui/material';

const statusColorMap = {
  active: '#10b981',
  approved: '#10b981',
  completed: '#10b981',
  paid: '#10b981',
  resold: '#10b981',
  passed: '#10b981',
  pending: '#f59e0b',
  'in-progress': '#f59e0b',
  in_progress: '#f59e0b',
  received: '#f59e0b',
  inspecting: '#f59e0b',
  testing: '#f59e0b',
  repairing: '#f59e0b',
  rejected: '#ef4444',
  inactive: '#ef4444',
  cancelled: '#ef4444',
  failed: '#ef4444',
  expired: '#ef4444',
  'quality-check': '#3b82f6',
  quality_check: '#3b82f6',
  segregated: '#8b5cf6',
  'awaiting-parts': '#f97316',
  awaiting_parts: '#f97316',
  'ready-for-resale': '#0d9488',
  ready_for_resale: '#0d9488',
};

const StatusBadge = ({ status, size = 'small' }) => {
  const normalized = status?.toLowerCase().replace(/\s+/g, '-');
  const color = statusColorMap[normalized] || '#6b7280';

  return (
    <Chip
      label={status || 'Unknown'}
      size={size}
      sx={{
        backgroundColor: `${color}20`,
        color,
        fontWeight: 600,
        fontSize: size === 'small' ? '0.75rem' : '0.8125rem',
        borderRadius: '6px',
        border: `1px solid ${color}40`,
      }}
    />
  );
};

export default StatusBadge;
