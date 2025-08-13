import { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import axiosInstance from '../../api/axiosInstance';
import { Box, TextField, Button, Stepper, Step, StepLabel, Typography, Paper, Grid } from '@mui/material';

const steps = ['Basic Information', 'Contact & Location', 'Additional Details'];

const registerCompany = async (companyData) => {
    const { data } = await axiosInstance.post('/company/register', companyData);
    return data;
};

const CompanyRegistrationForm = ({ onSuccess }) => {
    const [activeStep, setActiveStep] = useState(0);
    const { control, handleSubmit, formState: { errors } } = useForm();
    const queryClient = useQueryClient();

    const mutation = useMutation({
        mutationFn: registerCompany,
        onSuccess: (data) => {
            toast.success(data.message);
            queryClient.invalidateQueries(['companyProfile']);
            if (onSuccess) onSuccess();
        },
        onError: (error) => {
            const errorMessage = error.response?.data?.message || 'Failed to register company.';
            toast.error(errorMessage);
        }
    });

    const handleNext = () => setActiveStep((prev) => prev + 1);
    const handleBack = () => setActiveStep((prev) => prev - 1);
    const onSubmit = (data) => mutation.mutate(data);

    const getStepContent = (step) => {
        switch (step) {
            case 0:
                return (
                    <Grid container spacing={2}>
                        <Grid item xs={12} sm={6}>
                            <Controller name="company_name" control={control} defaultValue="" rules={{ required: 'Company name is required' }} render={({ field }) => <TextField {...field} label="Company Name" fullWidth error={!!errors.company_name} helperText={errors.company_name?.message} />} />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <Controller name="industry" control={control} defaultValue="" rules={{ required: 'Industry is required' }} render={({ field }) => <TextField {...field} label="Industry" fullWidth error={!!errors.industry} helperText={errors.industry?.message} />} />
                        </Grid>
                    </Grid>
                );
            case 1:
                return (
                     <Grid container spacing={2}>
                        <Grid item xs={12}>
                            <Controller name="address" control={control} defaultValue="" rules={{ required: 'Address is required' }} render={({ field }) => <TextField {...field} label="Address" fullWidth error={!!errors.address} helperText={errors.address?.message} />} />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <Controller name="city" control={control} defaultValue="" rules={{ required: 'City is required' }} render={({ field }) => <TextField {...field} label="City" fullWidth error={!!errors.city} helperText={errors.city?.message} />} />
                        </Grid>
                         <Grid item xs={12} sm={6}>
                            <Controller name="state" control={control} defaultValue="" rules={{ required: 'State is required' }} render={({ field }) => <TextField {...field} label="State" fullWidth error={!!errors.state} helperText={errors.state?.message} />} />
                        </Grid>
                         <Grid item xs={12} sm={6}>
                            <Controller name="country" control={control} defaultValue="" rules={{ required: 'Country is required' }} render={({ field }) => <TextField {...field} label="Country" fullWidth error={!!errors.country} helperText={errors.country?.message} />} />
                        </Grid>
                         <Grid item xs={12} sm={6}>
                            <Controller name="postal_code" control={control} defaultValue="" rules={{ required: 'Postal code is required' }} render={({ field }) => <TextField {...field} label="Postal Code" fullWidth error={!!errors.postal_code} helperText={errors.postal_code?.message} />} />
                        </Grid>
                    </Grid>
                );
            case 2:
                return (
                     <Grid container spacing={2}>
                        <Grid item xs={12}>
                            <Controller name="website" control={control} defaultValue="" render={({ field }) => <TextField {...field} label="Website (Optional)" fullWidth />} />
                        </Grid>
                         <Grid item xs={12}>
                            <Controller name="description" control={control} defaultValue="" render={({ field }) => <TextField {...field} label="Company Description (Optional)" multiline rows={4} fullWidth />} />
                        </Grid>
                    </Grid>
                );
            default:
                return 'Unknown step';
        }
    };

    return (
        <Paper sx={{ p: 4, width: '100%' }}>
            <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
                {steps.map((label) => (
                    <Step key={label}>
                        <StepLabel>{label}</StepLabel>
                    </Step>
                ))}
            </Stepper>
            <form onSubmit={handleSubmit(onSubmit)}>
                <Box sx={{minHeight: 200, mt: 4, mb: 4}}>
                    {getStepContent(activeStep)}
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 2 }}>
                    <Button variant="outlined" disabled={activeStep === 0} onClick={handleBack} sx={{ mr: 1 }}>
                        Back
                    </Button>
                    {activeStep === steps.length - 1 ? (
                        <Button type="submit" variant="contained" disabled={mutation.isPending}>
                            {mutation.isPending ? 'Submitting...' : 'Finish Registration'}
                        </Button>
                    ) : (
                        <Button variant="contained" onClick={handleSubmit(handleNext)}>
                            Next
                        </Button>
                    )}
                </Box>
            </form>
        </Paper>
    );
};

export default CompanyRegistrationForm;