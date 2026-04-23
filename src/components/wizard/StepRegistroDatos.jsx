import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import {
  Box, Typography, TextField, Grid, Button, Alert, InputAdornment, IconButton, Chip,
} from '@mui/material';
import { Visibility, VisibilityOff, Warning } from '@mui/icons-material';
import { useState } from 'react';
import { registroSchema } from '../../utils/validators';

export default function StepRegistroDatos({ wizardData, onNext, onBack }) {
  const [showPassword, setShowPassword] = useState(false);
  const [showPasswordConfirm, setShowPasswordConfirm] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(registroSchema),
    defaultValues: {
      curp: wizardData.curp || '',
      nombre: wizardData.nombre || '',
      apellidoPaterno: wizardData.apellidoPaterno || '',
      apellidoMaterno: wizardData.apellidoMaterno || '',
      email: wizardData.email || '',
      emailConfirmacion: wizardData.emailConfirmacion || '',
      password: '',
      passwordConfirmacion: '',
    },
  });

  const onSubmit = (data) => {
    onNext(data);
  };

  return (
    <Box sx={{ maxWidth: 700, mx: 'auto' }}>
      <Box sx={{ textAlign: 'center', mb: 3 }}>
        <Typography variant="h6" fontWeight={700}>
          ASPIRANTE PARA INGRESAR A
        </Typography>
        <Chip
          label={wizardData.modalidadNombre?.toUpperCase() || 'PREPARATORIA'}
          color="primary"
          sx={{ fontSize: '1.1rem', fontWeight: 700, mt: 1 }}
        />
      </Box>

      <Alert severity="info" sx={{ mb: 3 }}>
        Verifica que tu elección de presentación del examen sea la correcta.
      </Alert>

      <Typography variant="subtitle1" fontWeight={600} sx={{ mb: 2, textAlign: 'center' }}>
        👤 Registrar datos de usuario
      </Typography>

      <form onSubmit={handleSubmit(onSubmit)}>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="CURP"
              {...register('curp')}
              error={!!errors.curp}
              helperText={errors.curp?.message || '(Consulta aquí tu CURP)'}
              inputProps={{ maxLength: 18, style: { textTransform: 'uppercase' } }}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Nombre(s)"
              {...register('nombre')}
              error={!!errors.nombre}
              helperText={errors.nombre?.message}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Primer apellido"
              {...register('apellidoPaterno')}
              error={!!errors.apellidoPaterno}
              helperText={errors.apellidoPaterno?.message}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Segundo apellido"
              {...register('apellidoMaterno')}
              error={!!errors.apellidoMaterno}
              helperText={errors.apellidoMaterno?.message}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Correo electrónico"
              type="email"
              {...register('email')}
              error={!!errors.email}
              helperText={errors.email?.message}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Confirmar correo electrónico"
              type="email"
              {...register('emailConfirmacion')}
              error={!!errors.emailConfirmacion}
              helperText={errors.emailConfirmacion?.message}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Contraseña"
              type={showPassword ? 'text' : 'password'}
              {...register('password')}
              error={!!errors.password}
              helperText={errors.password?.message}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Confirmar contraseña"
              type={showPasswordConfirm ? 'text' : 'password'}
              {...register('passwordConfirmacion')}
              error={!!errors.passwordConfirmacion}
              helperText={errors.passwordConfirmacion?.message}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShowPasswordConfirm(!showPasswordConfirm)} edge="end">
                      {showPasswordConfirm ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
          </Grid>
        </Grid>

        <Alert severity="warning" icon={<Warning />} sx={{ mt: 3 }}>
          <Typography variant="subtitle2" fontWeight={700}>IMPORTANTE:</Typography>
          <Typography variant="body2">
            Anota y guarda en un lugar seguro el correo, CURP y la contraseña que acabas de registrar,
            tal y como los escribiste en esta sección. Estos datos te servirán para ingresar al portal.
          </Typography>
        </Alert>

        <Box sx={{ mt: 4, display: 'flex', gap: 2, justifyContent: 'center' }}>
          <Button variant="outlined" onClick={onBack} sx={{ px: 4 }}>
            Regresar
          </Button>
          <Button type="submit" variant="contained" sx={{ bgcolor: '#1a73e8', px: 4 }}>
            Crear cuenta
          </Button>
        </Box>
      </form>
    </Box>
  );
}
