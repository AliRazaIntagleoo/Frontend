import { createTheme, responsiveFontSizes } from '@mui/material/styles';

// Premium Color Palette
const palette = {
    mode: 'dark' as const,
    primary: {
        main: '#6366f1', // Indigo
        light: '#818cf8',
        dark: '#4f46e5',
        contrastText: '#ffffff',
    },
    secondary: {
        main: '#ec4899', // Pink
        light: '#f472b6',
        dark: '#db2777',
        contrastText: '#ffffff',
    },
    background: {
        default: '#0f172a', // Slate 900
        paper: '#1e293b',   // Slate 800
        // default: 'white', // Slate 900
        // paper: '#f8f9fa',
    },
    text: {
        primary: '#f8fafc',
        secondary: '#94a3b8',
    },
    success: {
        main: '#10b981',
    },
    error: {
        main: '#ef4444',
    },
    warning: {
        main: '#f59e0b',
    },
    info: {
        main: '#3b82f6',
    },
};

let theme = createTheme({
    palette,
    typography: {
        fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
        h1: {
            fontWeight: 700,
            fontSize: '2.5rem',
            letterSpacing: '-0.025em',
        },
        h2: {
            fontWeight: 700,
            fontSize: '2rem',
            letterSpacing: '-0.025em',
        },
        h3: {
            fontWeight: 600,
            fontSize: '1.75rem',
        },
        button: {
            textTransform: 'none',
            fontWeight: 600,
        },
    },
    shape: {
        borderRadius: 12,
    },
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: 8,
                    boxShadow: 'none',
                    '&:hover': {
                        boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
                    },
                },
                contained: {
                    backgroundImage: 'linear-gradient(to bottom right, #6366f1, #4f46e5)',
                },
            },
        },
        MuiPaper: {
            styleOverrides: {
                root: {
                    backgroundImage: 'none',
                },
            },
        },
        MuiCard: {
            styleOverrides: {
                root: {
                    borderRadius: 16,
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                },
            },
        },
    },
});

theme = responsiveFontSizes(theme);

export default theme;
