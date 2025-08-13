import { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useSelector, useDispatch } from 'react-redux';
import { setCompanyProfile } from '../store/companySlice';
import axiosInstance from '../api/axiosInstance';
import { Box, CircularProgress, Alert, Typography } from '@mui/material';
import CompanyRegistrationForm from '../components/company/CompanyRegistrationForm';
import ProfileCard from '../components/company/ProfileCard';

const fetchCompanyProfile = async () => {
    const { data } = await axiosInstance.get('/company/profile');
    return data.data;
};

const Dashboard = () => {
    const dispatch = useDispatch();
    const { profile } = useSelector((state) => state.company);

    const { data, isLoading, error, isSuccess, refetch } = useQuery({
        queryKey: ['companyProfile'],
        queryFn: fetchCompanyProfile,
        retry: (failureCount, error) => {
            return error.response?.status !== 404;
        },
    });

    useEffect(() => {
        if (isSuccess && data) {
            dispatch(setCompanyProfile(data));
        }
    }, [data, isSuccess, dispatch]);

    if (isLoading) {
        return <Box sx={{ display: 'flex', justifyContent: 'center', p: 5 }}><CircularProgress /></Box>;
    }

    if (error && error.response?.status !== 404) {
        return <Alert severity="error">Could not load company profile: {error.message}</Alert>;
    }

    return (
        <Box>
            {profile ? (
                <ProfileCard profile={profile} />
            ) : (
                <>
                    <Typography variant="h5" gutterBottom>
                        Complete Your Company Registration
                    </Typography>
                    <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                        Please fill out the form below to create your company profile.
                    </Typography>
                    <CompanyRegistrationForm onSuccess={refetch} />
                </>
            )}
        </Box>
    );
};

export default Dashboard;