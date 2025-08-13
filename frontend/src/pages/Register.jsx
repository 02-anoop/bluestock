import { useForm, Controller } from 'react-hook-form';
import { useMutation } from '@tanstack/react-query';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import axiosInstance from '../api/axiosInstance';
import { Box, TextField, Button, Typography, MenuItem, FormControl, InputLabel, Select } from '@mui/material';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';
import AuthLayout from '../components/layout/AuthLayout';

const registerUser = async (userData) => {
  const { data } = await axiosInstance.post('/auth/register', userData);
  return data;
};

const Register = () => {
  const { register, handleSubmit, control, formState: { errors } } = useForm();
  const navigate = useNavigate();

  const mutation = useMutation({
    mutationFn: registerUser,
    onSuccess: (data) => {
      toast.success(data.message);
      navigate('/login');
    },
    onError: (error) => {
      const errorMessage = error.response?.data?.message || 'Registration failed. Please try again.';
      toast.error(errorMessage);
    },
  });

  const onSubmit = (data) => {
    const mobileNumber = data.mobile_no.startsWith('+') ? data.mobile_no : `+${data.mobile_no}`;
    mutation.mutate({ ...data, mobile_no: mobileNumber });
  };
  
  return (
    <AuthLayout>
        <Typography component="h1" variant="h4" sx={{ mb: 1 }}>
          Create an Account
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 4 }}>
          Let's get started with your 30-day free trial.
        </Typography>
        <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
          <TextField
            margin="normal"
            required
            fullWidth
            id="full_name"
            label="Full Name"
            autoFocus
            {...register('full_name', { required: 'Full name is required' })}
            error={!!errors.full_name}
            helperText={errors.full_name?.message}
          />
          <TextField
            margin="normal"
            required
            fullWidth
            id="email"
            label="Email Address"
            autoComplete="email"
            {...register('email', { required: 'Email is required', pattern: { value: /^\S+@\S+$/i, message: 'Invalid email address' } })}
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
            {...register('password', { required: 'Password is required', minLength: { value: 8, message: 'Password must be at least 8 characters' } })}
            error={!!errors.password}
            helperText={errors.password?.message}
          />
          <FormControl fullWidth margin="normal" required error={!!errors.gender}>
              <InputLabel id="gender-label">Gender</InputLabel>
              <Select
                  labelId="gender-label"
                  id="gender"
                  defaultValue=""
                  label="Gender"
                  {...register('gender', { required: 'Gender is required' })}
              >
                  <MenuItem value="m">Male</MenuItem>
                  <MenuItem value="f">Female</MenuItem>
                  <MenuItem value="o">Other</MenuItem>
              </Select>
               {errors.gender && <Typography color="error" variant="caption" sx={{ pl: 2 }}>{errors.gender.message}</Typography>}
          </FormControl>
           <Box mt={2} mb={1} className="phone-input-container">
              <Controller
                  name="mobile_no"
                  control={control}
                  rules={{ required: 'Mobile number is required' }}
                  render={({ field }) => <PhoneInput {...field} country={'in'} />}
              />
               {errors.mobile_no && <Typography color="error" variant="caption" sx={{ pl: 2 }}>{errors.mobile_no.message}</Typography>}
           </Box>

          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{ mt: 3, mb: 2, py: 1.5 }}
            disabled={mutation.isPending}
          >
            {mutation.isPending ? 'Creating Account...' : 'Create Account'}
          </Button>
          <Typography variant="body2" align="center" color="text.secondary">
            Already have an account?{' '}
            <Link to="/login" style={{ color: '#0d6efd', textDecoration: 'none', fontWeight: '600' }}>
                Sign In
            </Link>
          </Typography>
        </Box>
    </AuthLayout>
  );
};

export default Register;