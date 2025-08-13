import { Grid, Box, Paper, Typography } from '@mui/material';

const AuthLayout = ({ children }) => {
  return (
    <Grid container component="main" sx={{ height: '100vh' }}>
      <Grid
        item
        xs={false}
        sm={4}
        md={7}
        sx={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2832&auto=format&fit=crop)',
          backgroundRepeat: 'no-repeat',
          backgroundColor: (t) =>
            t.palette.mode === 'light' ? t.palette.grey[50] : t.palette.grey[900],
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <Grid item xs={12} sm={8} md={5} component={Paper} elevation={6} square sx={{display: 'flex', alignItems: 'center'}}>
        <Box
          sx={{
            my: 8,
            mx: 4,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            width: '100%'
          }}
        >
            <Typography variant="h5" sx={{mb: 4, fontWeight: 700}}>
                Bluestock Fintech
            </Typography>
            <Box sx={{width: '100%', maxWidth: 450}}>
                {children}
            </Box>
        </Box>
      </Grid>
    </Grid>
  );
};

export default AuthLayout;