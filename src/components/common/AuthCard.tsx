import React, { useState } from 'react';
import { Box, Button, TextField, Typography, Paper } from '@mui/material';
import { useFormik } from 'formik';
import * as yup from 'yup';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch } from '../../store/hooks';
import { setCredentials } from '../../store/slices/authSlice';
import './auth-card.css';

const loginSchema = yup.object({
  email: yup.string().email('Enter a valid email').required('Email is required'),
  password: yup.string().min(6, 'Minimum 6 characters').required('Password is required'),
});

const signupSchema = yup.object({
  name: yup.string().required('Name is required'),
  email: yup.string().email('Enter a valid email').required('Email is required'),
  password: yup.string().min(6, 'Minimum 6 characters').required('Password is required'),
});

const AuthCard: React.FC = () => {
  const [isSignup, setIsSignup] = useState(false);
  const [flipping, setFlipping] = useState(false);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const loginFormik = useFormik({
    initialValues: { email: '', password: '' },
    validationSchema: loginSchema,
    onSubmit: (values) => {
      dispatch(
        setCredentials({
          user: { id: '1', name: 'Demo User', email: values.email, role: 'user' },
          token: 'mock-token-xyz',
        })
      );
      navigate('/home');
    },
  });

  const signupFormik = useFormik({
    initialValues: { name: '', email: '', password: '' },
    validationSchema: signupSchema,
    onSubmit: (values) => {
      dispatch(
        setCredentials({
          user: { id: '2', name: values.name, email: values.email, role: 'user' },
          token: 'mock-token-signup',
        })
      );
      navigate('/home');
    },
  });

  return (
    <div className="auth-page">
      <div className={`auth-card ${isSignup ? 'signup' : 'login'} ${flipping ? 'flipping' : ''}`}>
        <div className="panel panel-text">
          <div className="inner">
            <Typography variant="h4" sx={{ fontWeight: 700, mb: 2 , textAlign:'left'}}>
              {isSignup ? 'Join Us' : 'Welcome Back'}
            </Typography>
            <Typography sx={{ mb: 3, opacity: 0.95, textAlign:'left' }}>
              {isSignup
                ? 'Create an account to get full access to the dashboard and features.'
                : 'Sign in with your account to continue to the dashboard.'}
            </Typography>
            <Button
              variant="outlined"
              onClick={() => {
                if (flipping) return;
                const duration = 700;
                setFlipping(true);
                setTimeout(() => setIsSignup((s) => !s), duration / 2);
                setTimeout(() => setFlipping(false), duration);
              }}
              sx={{ textAlign: 'left' }}
            >
              {isSignup ? 'Have an account? Sign In' : "Don't have an account? Sign Up"}
            </Button>
          </div>
        </div>

        <div className="panel panel-form">
          <Paper elevation={0} sx={{ width: '100%', p: 4 }}>
            {!isSignup ? (
              <Box component="form" onSubmit={loginFormik.handleSubmit}>
                <Typography variant="h5" sx={{ mb: 2, fontWeight: 600 }}>
                  Sign In
                </Typography>
                <TextField
                  fullWidth
                  margin="normal"
                  id="email"
                  label="Email"
                  name="email"
                  value={loginFormik.values.email}
                  onChange={loginFormik.handleChange}
                  error={Boolean(loginFormik.touched.email && loginFormik.errors.email)}
                  helperText={loginFormik.touched.email && loginFormik.errors.email}
                />
                <TextField
                  fullWidth
                  margin="normal"
                  id="password"
                  label="Password"
                  name="password"
                  type="password"
                  value={loginFormik.values.password}
                  onChange={loginFormik.handleChange}
                  error={Boolean(loginFormik.touched.password && loginFormik.errors.password)}
                  helperText={loginFormik.touched.password && loginFormik.errors.password}
                />
                <Button type="submit" variant="contained" fullWidth sx={{ mt: 3 }}>
                  Sign In
                </Button>
              </Box>
            ) : (
              <Box component="form" onSubmit={signupFormik.handleSubmit}>
                <Typography variant="h5" sx={{ mb: 2, fontWeight: 600 }}>
                  Create Account
                </Typography>
                <TextField
                  fullWidth
                  margin="normal"
                  id="name"
                  label="Full Name"
                  name="name"
                  value={signupFormik.values.name}
                  onChange={signupFormik.handleChange}
                  error={Boolean(signupFormik.touched.name && signupFormik.errors.name)}
                  helperText={signupFormik.touched.name && signupFormik.errors.name}
                />
                <TextField
                  fullWidth
                  margin="normal"
                  id="email"
                  label="Email"
                  name="email"
                  value={signupFormik.values.email}
                  onChange={signupFormik.handleChange}
                  error={Boolean(signupFormik.touched.email && signupFormik.errors.email)}
                  helperText={signupFormik.touched.email && signupFormik.errors.email}
                />
                <TextField
                  fullWidth
                  margin="normal"
                  id="password"
                  label="Password"
                  name="password"
                  type="password"
                  value={signupFormik.values.password}
                  onChange={signupFormik.handleChange}
                  error={Boolean(signupFormik.touched.password && signupFormik.errors.password)}
                  helperText={signupFormik.touched.password && signupFormik.errors.password}
                />
                <Button type="submit" variant="contained" fullWidth sx={{ mt: 3 }}>
                  Sign Up
                </Button>
              </Box>
            )}
          </Paper>
        </div>
      </div>
    </div>
  );
};

export default AuthCard;
