import { Card, CardContent, Typography, Box, Avatar, Grid, Chip } from '@mui/material';
import ImageUploader from '../common/ImageUploader';
import BusinessIcon from '@mui/icons-material/Business';
import LanguageIcon from '@mui/icons-material/Language';

const ProfileCard = ({ profile }) => {
    return (
        <Card>
            <Box
                sx={{
                    height: 250,
                    background: profile.banner_url ? `url(${profile.banner_url})` : 'linear-gradient(45deg, #1976d2 30%, #42a5f5 90%)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    position: 'relative',
                    borderTopLeftRadius: (theme) => theme.shape.borderRadius,
                    borderTopRightRadius: (theme) => theme.shape.borderRadius,
                }}
            >
                <ImageUploader type="banner" />
            </Box>
            <CardContent sx={{ pt: 0, position: 'relative' }}>
                <Box sx={{ display: 'flex', alignItems: 'flex-end', mt: -10, mb: 2 }}>
                    <Avatar
                        src={profile.logo_url}
                        alt={`${profile.company_name} logo`}
                        sx={{ width: 140, height: 140, border: '5px solid white', backgroundColor: '#e0e0e0' }}
                    />
                     <ImageUploader type="logo" />
                </Box>
                <Typography variant="h4" component="div">
                    {profile.company_name}
                </Typography>
                <Chip label={profile.industry} color="primary" variant="outlined" sx={{ my: 1 }} />
                
                <Typography variant="body1" color="text.secondary" sx={{ mt: 2, mb: 4 }}>
                    {profile.description || 'No description provided.'}
                </Typography>

                <Grid container spacing={3}>
                    <Grid item xs={12} md={6}>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <BusinessIcon color="action" sx={{ mr: 1.5 }} />
                            <Box>
                                <Typography variant="subtitle2" color="text.secondary">Address</Typography>
                                <Typography fontWeight={500}>
                                    {profile.address}, {profile.city}, {profile.state}
                                </Typography>
                            </Box>
                        </Box>
                    </Grid>
                     <Grid item xs={12} md={6}>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <LanguageIcon color="action" sx={{ mr: 1.5 }} />
                            <Box>
                                <Typography variant="subtitle2" color="text.secondary">Website</Typography>
                                <Typography fontWeight={500} component="a" href={profile.website} target="_blank" rel="noopener noreferrer" sx={{textDecoration: 'none', color: 'primary.main'}}>
                                    {profile.website || 'Not available'}
                                </Typography>
                            </Box>
                        </Box>
                    </Grid>
                </Grid>
            </CardContent>
        </Card>
    );
};

export default ProfileCard;