import { useForm } from 'react-hook-form';
import { useMutation } from '@tanstack/react-query';
import { useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { setLogin } from '../store/authSlice';
import axiosInstance from '../api/axiosInstance';
import { Box, TextField, Button, Typography } from '@mui/material';
import AuthLayout from '../components/layout/AuthLayout';

const loginUser = async (credentials) => {
  const { data } = await axiosInstance.post('/auth/login', credentials);
  return data;
};

const Login = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const mutation = useMutation({
    mutationFn: loginUser,
    onSuccess: (data) => {
      toast.success(data.message || 'Logged in successfully!');
      dispatch(setLogin(data.data));
      navigate('/dashboard');
    },
    onError: (error) => {
      const errorMessage = error.response?.data?.message || 'Login failed. Please try again.';
      toast.error(errorMessage);
    },
  });

  const onSubmit = (data) => {
    mutation.mutate(data);
  };

  return (
    <AuthLayout>
        <Typography component="h1" variant="h4" sx={{ mb: 1 }}>
          Welcome Back!
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 4 }}>
          Enter your credentials to access your account.
        </Typography>
        <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
          <TextField
            margin="normal"
            required
            fullWidth
            id="email"
            label="Email Address"
            autoComplete="email"
            autoFocus
            {...register('email', { required: 'Email is required' })}
            error={!!errors.email}
            helperText={errors.email?.message}
          />
          <TextField
            margin="normal"
            required
            fullWidth
            label="Password"
            type="password"
            id="password"
            autoComplete="current-password"
            {...register('password', { required: 'Password is required' })}
            error={!!errors.password}
            helperText={errors.password?.message}
          />
          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{ mt: 3, mb: 2, py: 1.5 }}
            disabled={mutation.isPending}
          >
            {mutation.isPending ? 'Signing In...' : 'Sign In'}
          </Button>
          <Typography variant="body2" align="center" color="text.secondary">
            Don't have an account?{' '}
            <Link to="/register" style={{ color: '#0d6efd', textDecoration: 'none', fontWeight: '600' }}>
                Sign Up
            </Link>
          </Typography>
        </Box>
    </AuthLayout>
  );
};

export default Login;