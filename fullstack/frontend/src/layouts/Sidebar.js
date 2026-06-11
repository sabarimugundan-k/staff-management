import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Box,
  Typography,
  Divider,
  IconButton,
  Avatar,
} from '@mui/material';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import DashboardIcon from '@mui/icons-material/Dashboard';
import PeopleIcon from '@mui/icons-material/People';
import BarChartIcon from '@mui/icons-material/BarChart';
import AssignmentIcon from '@mui/icons-material/Assignment';
import PaymentIcon from '@mui/icons-material/Payment';
import ReceiptIcon from '@mui/icons-material/Receipt';
import DescriptionIcon from '@mui/icons-material/Description';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import InventoryIcon from '@mui/icons-material/Inventory';
import WarehouseIcon from '@mui/icons-material/Warehouse';
import BuildIcon from '@mui/icons-material/Build';
import DevicesIcon from '@mui/icons-material/Devices';
import BugReportIcon from '@mui/icons-material/BugReport';
import VerifiedIcon from '@mui/icons-material/Verified';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import HandshakeIcon from '@mui/icons-material/Handshake';
import SchoolIcon from '@mui/icons-material/School';
import GavelIcon from '@mui/icons-material/Gavel';
import LogoutIcon from '@mui/icons-material/Logout';
import RecyclingIcon from '@mui/icons-material/Recycling';
import { useAuth } from '../context/AuthContext';

const DRAWER_WIDTH = 280;

const roleNavItems = {
  SUPER_ADMIN: [
    { text: 'Dashboard', icon: <DashboardIcon />, path: '/admin/dashboard' },
    { text: 'User Management', icon: <PeopleIcon />, path: '/admin/users' },
    { text: 'KPI Management', icon: <BarChartIcon />, path: '/admin/kpis' },
    { text: 'Leads', icon: <HandshakeIcon />, path: '/admin/leads' },
    { text: 'Compliance', icon: <GavelIcon />, path: '/admin/compliance' },
    { text: 'Accounts', icon: <PaymentIcon />, path: '/admin/accounts' },
    { text: 'OSCM', icon: <LocalShippingIcon />, path: '/admin/oscm' },
    { text: 'Refurbishment', icon: <BuildIcon />, path: '/admin/refurb' },
    { text: 'Reports', icon: <DescriptionIcon />, path: '/reports' },
  ],
  BD: [
    { text: 'Dashboard', icon: <DashboardIcon />, path: '/bd/dashboard' },
    { text: 'Leads', icon: <HandshakeIcon />, path: '/bd/leads' },
    { text: 'Proposals', icon: <DescriptionIcon />, path: '/bd/proposals' },
    { text: 'Contracts', icon: <AssignmentIcon />, path: '/bd/contracts' },
    { text: 'Pipeline', icon: <BarChartIcon />, path: '/bd/pipeline' },
    { text: 'Reports', icon: <DescriptionIcon />, path: '/reports' },
  ],
  HR: [
    { text: 'Dashboard', icon: <DashboardIcon />, path: '/hr/dashboard' },
    { text: 'Employee Directory', icon: <PeopleIcon />, path: '/hr/employees' },
    { text: 'KPI Monitoring', icon: <BarChartIcon />, path: '/hr/kpis' },
    { text: 'Training', icon: <SchoolIcon />, path: '/hr/training' },
    { text: 'Reports', icon: <DescriptionIcon />, path: '/reports' },
  ],
  COMPLIANCE: [
    { text: 'Dashboard', icon: <DashboardIcon />, path: '/compliance/dashboard' },
    { text: 'Tasks', icon: <AssignmentIcon />, path: '/compliance/tasks' },
    { text: 'Waste Intake', icon: <RecyclingIcon />, path: '/compliance/waste-intake' },
    { text: 'KPI Status', icon: <BarChartIcon />, path: '/compliance/kpis' },
    { text: 'Reports', icon: <DescriptionIcon />, path: '/reports' },
  ],
  ACCOUNTS: [
    { text: 'Dashboard', icon: <DashboardIcon />, path: '/accounts/dashboard' },
    { text: 'Payments', icon: <PaymentIcon />, path: '/accounts/payments' },
    { text: 'Invoices', icon: <ReceiptIcon />, path: '/accounts/invoices' },
    { text: 'Reports', icon: <DescriptionIcon />, path: '/accounts/reports' },
  ],
  OSCM: [
    { text: 'Dashboard', icon: <DashboardIcon />, path: '/oscm/dashboard' },
    { text: 'Collection', icon: <LocalShippingIcon />, path: '/oscm/collection' },
    { text: 'Receiving', icon: <InventoryIcon />, path: '/oscm/receiving' },
    { text: 'Inspection', icon: <BugReportIcon />, path: '/oscm/inspection' },
    { text: 'Inventory', icon: <InventoryIcon />, path: '/oscm/inventory' },
    { text: 'Warehouse', icon: <WarehouseIcon />, path: '/oscm/warehouse' },
    { text: 'Production', icon: <BuildIcon />, path: '/oscm/production' },
    { text: 'Reports', icon: <DescriptionIcon />, path: '/reports' },
  ],
  REFURB: [
    { text: 'Dashboard', icon: <DashboardIcon />, path: '/refurb/dashboard' },
    { text: 'Device Intake', icon: <DevicesIcon />, path: '/refurb/devices' },
    { text: 'Testing', icon: <BugReportIcon />, path: '/refurb/testing' },
    { text: 'Repairs', icon: <BuildIcon />, path: '/refurb/repairs' },
    { text: 'Quality', icon: <VerifiedIcon />, path: '/refurb/quality' },
    { text: 'Inventory', icon: <InventoryIcon />, path: '/refurb/inventory' },
    { text: 'Resale', icon: <ShoppingCartIcon />, path: '/refurb/resale' },
    { text: 'Reports', icon: <DescriptionIcon />, path: '/reports' },
  ],
};

const Sidebar = ({ open, onClose }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();

  const role = user?.role || 'SUPER_ADMIN';
  const navItems = roleNavItems[role] || roleNavItems.SUPER_ADMIN;

  const isActive = (path) => {
    return location.pathname.startsWith(path);
  };

  const handleNavigate = (path) => {
    navigate(path);
    if (onClose) onClose();
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <Drawer
      variant="permanent"
      open={open}
      sx={{
        width: DRAWER_WIDTH,
        flexShrink: 0,
        display: { xs: 'none', md: 'block' },
        '& .MuiDrawer-paper': {
          width: DRAWER_WIDTH,
          boxSizing: 'border-box',
          backgroundColor: 'background.paper',
          borderRight: '1px solid',
          borderColor: 'divider',
        },
      }}
    >
      <Drawer
        variant="temporary"
        open={open}
        onClose={onClose}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': {
            width: DRAWER_WIDTH,
            boxSizing: 'border-box',
          },
        }}
      >
        <SidebarContent
          user={user}
          navItems={navItems}
          isActive={isActive}
          handleNavigate={handleNavigate}
          handleLogout={handleLogout}
          onClose={onClose}
        />
      </Drawer>
      <SidebarContent
        user={user}
        navItems={navItems}
        isActive={isActive}
        handleNavigate={handleNavigate}
        handleLogout={handleLogout}
        onClose={onClose}
      />
    </Drawer>
  );
};

const SidebarContent = ({ user, navItems, isActive, handleNavigate, handleLogout }) => (
  <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
    <Box
      sx={{
        p: 2.5,
        display: 'flex',
        alignItems: 'center',
        gap: 1.5,
        borderBottom: '1px solid',
        borderColor: 'divider',
      }}
    >
      <RecyclingIcon sx={{ color: 'primary.main', fontSize: 32 }} />
      <Box>
        <Typography variant="subtitle1" fontWeight={700} sx={{ lineHeight: 1.2 }}>
          Green Era
        </Typography>
        <Typography variant="caption" color="text.secondary">
          Recyclers Platform
        </Typography>
      </Box>
    </Box>

    <Box sx={{ px: 2, py: 1.5 }}>
      <Typography variant="caption" color="text.secondary" fontWeight={600} textTransform="uppercase">
        Main Menu
      </Typography>
    </Box>

    <List sx={{ flex: 1, px: 1 }} disablePadding>
      {navItems.map((item) => (
        <ListItem key={item.text} disablePadding sx={{ mb: 0.5 }}>
          <ListItemButton
            selected={isActive(item.path)}
            onClick={() => handleNavigate(item.path)}
            sx={{
              borderRadius: 2,
              '&.Mui-selected': {
                backgroundColor: 'primary.main',
                color: '#fff',
                '&:hover': { backgroundColor: 'primary.dark' },
                '& .MuiListItemIcon-root': { color: '#fff' },
              },
            }}
          >
            <ListItemIcon sx={{ minWidth: 40 }}>{item.icon}</ListItemIcon>
            <ListItemText primary={item.text} primaryTypographyProps={{ fontSize: '0.875rem', fontWeight: 500 }} />
          </ListItemButton>
        </ListItem>
      ))}
    </List>

    <Divider />

    <Box sx={{ p: 2 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
        <Avatar sx={{ width: 36, height: 36, bgcolor: 'primary.main', fontSize: '0.875rem' }}>
          {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
        </Avatar>
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Typography variant="body2" fontWeight={600} noWrap>
            {user?.name || 'User'}
          </Typography>
          <Typography variant="caption" color="text.secondary" noWrap>
            {user?.role || 'N/A'}
          </Typography>
        </Box>
      </Box>
      <ListItemButton
        onClick={handleLogout}
        sx={{ borderRadius: 2, color: 'error.main' }}
      >
        <ListItemIcon sx={{ minWidth: 40, color: 'error.main' }}>
          <LogoutIcon />
        </ListItemIcon>
        <ListItemText
          primary="Logout"
          primaryTypographyProps={{ fontSize: '0.875rem', fontWeight: 500 }}
        />
      </ListItemButton>
    </Box>
  </Box>
);

export default Sidebar;
export { DRAWER_WIDTH };
