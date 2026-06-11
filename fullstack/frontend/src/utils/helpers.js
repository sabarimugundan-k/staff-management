import jsPDF from 'jspdf';
import * as XLSX from 'xlsx';

export const formatCurrency = (amount) => {
  if (amount === null || amount === undefined) return '$0.00';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(amount);
};

export const formatDate = (date) => {
  if (!date) return '';
  const d = new Date(date);
  if (isNaN(d.getTime())) return '';
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

export const formatDateTime = (date) => {
  if (!date) return '';
  const d = new Date(date);
  if (isNaN(d.getTime())) return '';
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
};

export const getStatusColor = (status) => {
  const map = {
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
  };
  return map[status?.toLowerCase()] || '#6b7280';
};

export const getInitials = (name) => {
  if (!name) return '?';
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0][0]?.toUpperCase() || '?';
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

export const truncate = (str, len = 50) => {
  if (!str) return '';
  if (str.length <= len) return str;
  return str.substring(0, len).trimEnd() + '...';
};

export const exportToPdf = (elementId, filename = 'export.pdf') => {
  const doc = new jsPDF('p', 'mm', 'a4');
  const element = document.getElementById(elementId);
  if (!element) return;
  doc.html(element, {
    callback: (docRef) => docRef.save(filename),
    x: 10,
    y: 10,
    width: 190,
    windowWidth: 1000,
  });
};

export const exportToExcel = (data, filename = 'export.xlsx') => {
  const ws = XLSX.utils.json_to_sheet(data);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');
  XLSX.writeFile(wb, filename);
};
