import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import {
  Box, Container, Typography, TextField, Button, Alert, Paper,
  InputAdornment, IconButton, Grid,
} from '@mui/material';
import { Visibility, VisibilityOff, Login, PersonAdd, Home } from '@mui/icons-material';
import { useAuth } from '../auth/AuthContext';
import { loginSchema } from '../utils/validators';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(loginSchema),
  });

  const onSubmit = async (data) => {
    setLoading(true);
    setError(null);
    try {
      await login(data);
      navigate('/dashboard');
    } catch (err) {
      const msg = err.response?.data?.message || 'Error al iniciar sesión';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header />

      <Container maxWidth="md" sx={{ flex: 1, py: 6 }}>
        <Grid container spacing={0} sx={{ boxShadow: 3, borderRadius: 2, overflow: 'hidden' }}>
          {/* Left: Background image placeholder */}
          <Grid
            item xs={12} md={5}
            sx={{
              bgcolor: '#1a3a5c',
              backgroundImage: 'linear-gradient(135deg, #1a3a5c 0%, #2196f3 100%)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              minHeight: 400,
            }}
          >
            <Typography variant="h4" color="white" fontWeight={700} textAlign="center" p={3}>
              Universidad Autónoma Chapingo
            </Typography>
          </Grid>

          {/* Right: Login form */}
          <Grid item xs={12} md={7}>
            <Paper sx={{ p: 4, height: '100%' }} elevation={0}>
              <Typography variant="h5" color="primary" textAlign="center">
                ¡Bienvenida, bienvenido!
              </Typography>
              <Typography variant="h6" fontWeight={700} textAlign="center" sx={{ mt: 1 }}>
                ASPIRANTES AL PROCESO 2026
              </Typography>
              <Typography variant="body2" textAlign="center" color="text.secondary" sx={{ mb: 3 }}>
                Teclee los datos que se le piden para iniciar sesión
              </Typography>

              {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

              <form onSubmit={handleSubmit(onSubmit)}>
                <TextField
                  fullWidth
                  label="Correo electrónico"
                  type="email"
                  {...register('email')}
                  error={!!errors.email}
                  helperText={errors.email?.message}
                  sx={{ mb: 2 }}
                />
                <TextField
                  fullWidth
                  label="Clave Única de Registro de Población (CURP)"
                  {...register('curp')}
                  error={!!errors.curp}
                  helperText={errors.curp?.message}
                  inputProps={{ maxLength: 18, style: { textTransform: 'uppercase' } }}
                  sx={{ mb: 2 }}
                />
                <TextField
                  fullWidth
                  label="Contraseña de acceso"
                  type={showPassword ? 'text' : 'password'}
                  {...register('password')}
                  error={!!errors.password}
                  helperText={errors.password?.message}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton onClick={() => setShowPassword(!showPassword)}>
                          {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                  sx={{ mb: 3 }}
                />

                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  disabled={loading}
                  endIcon={<Login />}
                  sx={{ bgcolor: '#1a73e8', py: 1.5, mb: 2 }}
                >
                  {loading ? 'Iniciando sesión...' : 'Iniciar sesión'}
                </Button>
              </form>

              <Typography
                variant="body2"
                color="primary"
                textAlign="center"
                sx={{ cursor: 'pointer', mb: 3 }}
              >
                ¿Has olvidado tu contraseña?
              </Typography>

              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <Button
                    fullWidth
                    variant="contained"
                    startIcon={<Home />}
                    sx={{ bgcolor: '#1a73e8' }}
                    href="/"
                  >
                    Página de inicio
                  </Button>
                </Grid>
                <Grid item xs={6}>
                  <Button
                    fullWidth
                    variant="outlined"
                    color="warning"
                    startIcon={<PersonAdd />}
                    onClick={() => navigate('/registro')}
                  >
                    Crear cuenta
                  </Button>
                </Grid>
              </Grid>

              <Typography variant="caption" display="block" textAlign="center" sx={{ mt: 3, opacity: 0.6 }}>
                © 2019 - 2026 Subdirección de Administración Escolar.
              </Typography>
            </Paper>
          </Grid>
        </Grid>
      </Container>

      <Footer />
    </Box>
  );
}
