import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import {
  Box,
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Avatar,
  Tooltip,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import Sidebar, { DRAWER_WIDTH } from './Sidebar';
import NotificationBell from '../components/NotificationBell';
import SearchBar from '../components/SearchBar';
import { useAuth } from '../context/AuthContext';
import { useThemeMode } from '../context/ThemeContext';
import { SnackbarProvider } from 'notistack';

const MainLayout = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user } = useAuth();
  const { mode, toggleTheme } = useThemeMode();

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const getPageTitle = () => {
    const role = user?.role || '';
    const titles = {
      SUPER_ADMIN: 'Admin Dashboard',
      BD: 'Business Development',
      HR: 'Human Resources',
      COMPLIANCE: 'Compliance',
      ACCOUNTS: 'Accounts',
      OSCM: 'Operations & Supply Chain',
      REFURB: 'Refurbishment',
    };
    return titles[role] || 'Dashboard';
  };

  return (
    <SnackbarProvider
      maxSnack={3}
      anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      autoHideDuration={4000}
      dense
    >
      <Box sx={{ display: 'flex', minHeight: '100vh' }}>
        <Sidebar
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
        />
        <Box
          sx={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            ml: { xs: 0, md: `${DRAWER_WIDTH}px` },
            width: { xs: '100%', md: `calc(100% - ${DRAWER_WIDTH}px)` },
          }}
        >
          <AppBar
            position="sticky"
            color="inherit"
            sx={{
              backgroundColor: 'background.paper',
              borderBottom: '1px solid',
              borderColor: 'divider',
            }}
          >
            <Toolbar>
              <IconButton
                edge="start"
                onClick={handleDrawerToggle}
                sx={{ mr: 2, display: { md: 'none' } }}
              >
                <MenuIcon />
              </IconButton>
              <Typography variant="h6" fontWeight={600} sx={{ mr: 3 }}>
                {getPageTitle()}
              </Typography>
              <Box sx={{ flex: 1 }} />
              <SearchBar placeholder="Search..." onSearch={(v) => console.log('Search:', v)} />
              <Box sx={{ ml: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
                <NotificationBell />
                <Tooltip title={`Switch to ${mode === 'light' ? 'dark' : 'light'} mode`}>
                  <IconButton onClick={toggleTheme} color="inherit">
                    {mode === 'light' ? <Brightness4Icon /> : <Brightness7Icon />}
                  </IconButton>
                </Tooltip>
                <Tooltip title={user?.name || 'User'}>
                  <Avatar
                    sx={{
                      width: 36,
                      height: 36,
                      bgcolor: 'primary.main',
                      cursor: 'pointer',
                      fontSize: '0.875rem',
                    }}
                  >
                    {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
                  </Avatar>
                </Tooltip>
              </Box>
            </Toolbar>
          </AppBar>
          <Box
            component="main"
            sx={{
              flex: 1,
              p: 3,
              backgroundColor: 'background.default',
              overflow: 'auto',
            }}
          >
            <Outlet />
          </Box>
        </Box>
      </Box>
    </SnackbarProvider>
  );
};

export default MainLayout;
