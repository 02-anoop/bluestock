import { Paper, Button, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const Settings = () => {
  const navigate = useNavigate();

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Settings
      </Typography>
      <Typography paragraph color="text.secondary">
        This is where user and company settings would be managed. For this assignment, all profile editing is handled directly in the dashboard.
      </Typography>
      <Button variant="contained" onClick={() => navigate('/dashboard')}>
        Back to Dashboard
      </Button>
    </Paper>
  );
};

export default Settings;