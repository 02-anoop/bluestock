import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import axiosInstance from '../../api/axiosInstance';
import { IconButton, CircularProgress, Tooltip, Box } from '@mui/material';
import PhotoCameraIcon from '@mui/icons-material/PhotoCamera';

const uploadImage = async ({ type, image }) => {
    const endpoint = type === 'logo' ? '/company/upload-logo' : '/company/upload-banner';
    const { data } = await axiosInstance.post(endpoint, { image });
    return data;
};

const ImageUploader = ({ type }) => {
    const queryClient = useQueryClient();

    const mutation = useMutation({
        mutationFn: uploadImage,
        onSuccess: () => {
            toast.success(`${type.charAt(0).toUpperCase() + type.slice(1)} uploaded successfully!`);
            queryClient.invalidateQueries({ queryKey: ['companyProfile'] });
        },
        onError: (error) => {
            toast.error(error.response?.data?.message || 'Upload failed.');
        }
    });

    const handleFileChange = (event) => {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onloadend = () => {
                const base64String = reader.result;
                mutation.mutate({ type, image: base64String });
            };
        }
    };

    const positionStyles = type === 'logo'
        ? { position: 'absolute', bottom: 10, left: 120 }
        : { position: 'absolute', top: 16, right: 16 };

    return (
        <Box sx={positionStyles}>
            <Tooltip title={`Upload ${type}`}>
                <IconButton
                    color="primary"
                    component="label"
                    sx={{ backgroundColor: 'rgba(255, 255, 255, 0.9)', '&:hover': { backgroundColor: '#fff' } }}
                    disabled={mutation.isPending}
                >
                    {mutation.isPending ? <CircularProgress size={24} /> : <PhotoCameraIcon />}
                    <input type="file" hidden accept="image/*" onChange={handleFileChange} />
                </IconButton>
            </Tooltip>
        </Box>
    );
};

export default ImageUploader;