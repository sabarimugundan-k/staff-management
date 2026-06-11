import React, { useState, useCallback } from 'react';
import {
  IconButton,
  Badge,
  Popover,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Typography,
  Box,
  Divider,
  Button,
} from '@mui/material';
import NotificationsIcon from '@mui/icons-material/Notifications';
import CircleIcon from '@mui/icons-material/Circle';

const mockNotifications = [
  { id: 1, title: 'New lead assigned', message: 'Lead #1023 assigned to you', read: false, time: '5 min ago' },
  { id: 2, title: 'Batch status updated', message: 'Batch B-045 moved to segregation', read: false, time: '1 hr ago' },
  { id: 3, title: 'Payment approved', message: 'Payment #INV-892 approved', read: true, time: '3 hrs ago' },
  { id: 4, title: 'Compliance task due', message: 'Task "E-Waste Report" due tomorrow', read: true, time: '1 day ago' },
];

const NotificationBell = () => {
  const [anchorEl, setAnchorEl] = useState(null);
  const [notifications, setNotifications] = useState(mockNotifications);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleMarkAllRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const open = Boolean(anchorEl);

  return (
    <>
      <IconButton onClick={handleClick} size="large" color="inherit">
        <Badge badgeContent={unreadCount} color="error">
          <NotificationsIcon />
        </Badge>
      </IconButton>
      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        PaperProps={{
          sx: { width: 360, maxHeight: 480, borderRadius: 2, mt: 1 },
        }}
      >
        <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="subtitle1" fontWeight={600}>
            Notifications
          </Typography>
          {unreadCount > 0 && (
            <Button size="small" onClick={handleMarkAllRead}>
              Mark all read
            </Button>
          )}
        </Box>
        <Divider />
        <List disablePadding>
          {notifications.length === 0 ? (
            <ListItem>
              <ListItemText
                primary={
                  <Typography variant="body2" color="text.secondary" textAlign="center">
                    No notifications
                  </Typography>
                }
              />
            </ListItem>
          ) : (
            notifications.map((notif) => (
              <ListItem key={notif.id} sx={{ py: 1.5, px: 2 }}>
                <ListItemIcon sx={{ minWidth: 24 }}>
                  <CircleIcon
                    sx={{ fontSize: 10, color: notif.read ? 'action.disabled' : 'primary.main' }}
                  />
                </ListItemIcon>
                <ListItemText
                  primary={
                    <Typography variant="body2" fontWeight={notif.read ? 400 : 600}>
                      {notif.title}
                    </Typography>
                  }
                  secondary={
                    <>
                      <Typography variant="caption" color="text.secondary" display="block">
                        {notif.message}
                      </Typography>
                      <Typography variant="caption" color="text.disabled">
                        {notif.time}
                      </Typography>
                    </>
                  }
                />
              </ListItem>
            ))
          )}
        </List>
      </Popover>
    </>
  );
};

export default NotificationBell;
