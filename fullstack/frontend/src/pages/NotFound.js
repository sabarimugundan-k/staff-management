import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Typography, Button } from '@mui/material';
import { Home } from '@mui/icons-material';

const NotFound = () => (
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
    <Typography variant="h1" fontWeight={700} color="primary.main" sx={{ fontSize: { xs: '4rem', md: '6rem' } }}>
      404
    </Typography>
    <Typography variant="h5" color="text.secondary" gutterBottom>
      Page Not Found
    </Typography>
    <Typography variant="body1" color="text.secondary" sx={{ mb: 2, maxWidth: 400 }}>
      The page you are looking for does not exist or has been moved.
    </Typography>
    <Button variant="contained" startIcon={<Home />} onClick={() => window.location.href = '/'}>
      Go to Dashboard
    </Button>
  </Box>
);

export default NotFound;
