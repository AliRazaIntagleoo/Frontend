import { Typography, Paper, Box } from '@mui/material';

const About = () => {
    return (
        <Box>
            <Typography variant="h4" sx={{ mb: 4, fontWeight: 'bold' }}>
                About Us
            </Typography>
            <Paper sx={{ p: 4 }}>
                <Typography variant="h6" gutterBottom>
                    Modern Dashboard Project
                </Typography>
                <Typography paragraph color="text.secondary">
                    This project demonstrates a modern React application architecture using Vite, TypeScript, Redux Toolkit, and Material UI.
                </Typography>
                <Typography paragraph color="text.secondary">
                    Features include:
                </Typography>
                <ul>
                    <li><Typography color="text.secondary">Authentication (Login/Signup)</Typography></li>
                    <li><Typography color="text.secondary">Protected Routes</Typography></li>
                    <li><Typography color="text.secondary">RTK Query for API Management</Typography></li>
                    <li><Typography color="text.secondary">Premium Dark Theme</Typography></li>
                </ul>
            </Paper>
        </Box>
    );
};

export default About;
