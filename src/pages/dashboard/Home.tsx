import { Typography, Grid, Paper, Box } from '@mui/material';

const Home = () => {
    return (
        <Box>
            <Typography variant="h4" sx={{ mb: 4, fontWeight: 'bold' }}>
                Dashboard
            </Typography>
            <Grid container spacing={3}>
                {[1, 2, 3, 4].map((item) => (
                    <Grid size={{ xs: 12, md: 6, lg: 3 }} key={item}>
                        <Paper
                            sx={{
                                p: 3,
                                display: 'flex',
                                flexDirection: 'column',
                                height: 140,
                                justifyContent: 'space-between',
                            }}
                        >
                            <Typography color="text.secondary" gutterBottom>
                                Stat {item}
                            </Typography>
                            <Typography variant="h4" component="div">
                                {item * 1234}
                            </Typography>
                        </Paper>
                    </Grid>
                ))}
            </Grid>
        </Box>
    );
};

export default Home;
