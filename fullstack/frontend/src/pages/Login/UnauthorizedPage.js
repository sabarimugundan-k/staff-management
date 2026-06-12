import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Typography, Button } from '@mui/material';
import { Lock } from '@mui/icons-material';

const UnauthorizedPage = () => {
  const navigate = useNavigate();
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '80vh',
        gap: 2,
        textAlign: 'center',
        px: 2,
      }}
    >
      <Lock sx={{ fontSize: 80, color: 'error.main' }} />
      <Typography variant="h4" fontWeight={700} gutterBottom>
        Unauthorized
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 2, maxWidth: 400 }}>
        You do not have permission to access this page. Please contact your administrator.
      </Typography>
      <Button variant="contained" onClick={() => navigate('/')}>
        Go to Dashboard
      </Button>
    </Box>
  );
};

export default UnauthorizedPage;
