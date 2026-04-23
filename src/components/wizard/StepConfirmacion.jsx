import { useState, useEffect } from 'react';
import {
  Box, Typography, Paper, CircularProgress, Alert, Button, Divider, Grid,
} from '@mui/material';
import { CheckCircle } from '@mui/icons-material';
import { registrarAlumno } from '../../api/alumnoApi';

export default function StepConfirmacion({ wizardData }) {
  const [loading, setLoading] = useState(true);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const registrar = async () => {
      try {
        const payload = {
          curp: wizardData.curp?.toUpperCase(),
          nombre: wizardData.nombre,
          apellidoPaterno: wizardData.apellidoPaterno,
          apellidoMaterno: wizardData.apellidoMaterno || null,
          email: wizardData.email,
          emailConfirmacion: wizardData.emailConfirmacion,
          password: wizardData.password,
          passwordConfirmacion: wizardData.passwordConfirmacion,
          modalidadId: wizardData.modalidadId,
          tipoIngreso: wizardData.tipoIngreso || 'REGULAR',
          estadoId: wizardData.estadoId,
          municipioId: wizardData.municipioId,
          localidadId: wizardData.localidadId || null,
          aceptaTerminos: true,
        };

        const { data } = await registrarAlumno(payload);
        setResult(data.data);
      } catch (err) {
        const msg = err.response?.data?.message || 'Error al registrar. Intenta de nuevo.';
        setError(msg);
      } finally {
        setLoading(false);
      }
    };

    registrar();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  if (loading) {
    return (
      <Box sx={{ textAlign: 'center', py: 8 }}>
        <CircularProgress size={60} />
        <Typography sx={{ mt: 2 }}>Registrando tu información...</Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ maxWidth: 600, mx: 'auto' }}>
        <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>
        <Button variant="contained" onClick={() => window.location.reload()}>
          Intentar de nuevo
        </Button>
      </Box>
    );
  }

  return (
    <Box sx={{ maxWidth: 700, mx: 'auto' }}>
      <Alert icon={<CheckCircle />} severity="success" sx={{ mb: 3 }}>
        <Typography fontWeight={700}>¡Registro exitoso!</Typography>
        Tu cuenta ha sido creada. Guarda tu folio de registro.
      </Alert>

      <Paper sx={{ p: 4 }}>
        <Box sx={{ textAlign: 'center', mb: 3 }}>
          <Typography variant="caption" fontWeight={700}>
            UNIVERSIDAD AUTÓNOMA CHAPINGO
          </Typography>
          <Typography variant="caption" display="block">
            DIRECCIÓN GENERAL ACADÉMICA
          </Typography>
          <Typography variant="caption" display="block">
            SUBDIRECCIÓN DE ADMINISTRACIÓN ESCOLAR
          </Typography>
          <Typography variant="caption" display="block">
            DEPARTAMENTO DE ADMISIÓN PROMOCIÓN Y BECAS
          </Typography>
          <Typography variant="subtitle1" fontWeight={700} sx={{ mt: 1 }}>
            CONCURSO DE SELECCIÓN 2026
          </Typography>
        </Box>

        <Divider sx={{ my: 2 }} />

        <Typography variant="subtitle2" fontWeight={700} color="primary" gutterBottom>
          FICHA DE REGISTRO
        </Typography>

        <Grid container spacing={2}>
          <Grid item xs={4}><Typography variant="body2" color="text.secondary">FOLIO:</Typography></Grid>
          <Grid item xs={8}><Typography fontWeight={700}>{result?.folio}</Typography></Grid>

          <Grid item xs={4}><Typography variant="body2" color="text.secondary">NOMBRE(S):</Typography></Grid>
          <Grid item xs={8}><Typography fontWeight={700}>{result?.nombre}</Typography></Grid>

          <Grid item xs={4}><Typography variant="body2" color="text.secondary">APELLIDO PATERNO:</Typography></Grid>
          <Grid item xs={8}><Typography fontWeight={700}>{result?.apellidoPaterno}</Typography></Grid>

          <Grid item xs={4}><Typography variant="body2" color="text.secondary">APELLIDO MATERNO:</Typography></Grid>
          <Grid item xs={8}><Typography fontWeight={700}>{result?.apellidoMaterno}</Typography></Grid>

          <Grid item xs={4}><Typography variant="body2" color="text.secondary">CURP:</Typography></Grid>
          <Grid item xs={8}><Typography fontWeight={700}>{result?.curp}</Typography></Grid>

          <Grid item xs={4}><Typography variant="body2" color="text.secondary">EXAMEN PARA:</Typography></Grid>
          <Grid item xs={8}>
            <Typography fontWeight={700} color="primary">
              {result?.modalidadNombre?.toUpperCase()}
            </Typography>
          </Grid>

          <Grid item xs={4}><Typography variant="body2" color="text.secondary">ESTADO:</Typography></Grid>
          <Grid item xs={8}><Typography>{result?.estadoNombre}</Typography></Grid>

          <Grid item xs={4}><Typography variant="body2" color="text.secondary">MUNICIPIO:</Typography></Grid>
          <Grid item xs={8}><Typography>{result?.municipioNombre}</Typography></Grid>
        </Grid>

        <Divider sx={{ my: 3 }} />

        <Box sx={{ textAlign: 'center' }}>
          <Button variant="contained" color="primary" onClick={() => window.print()}>
            Imprimir Ficha
          </Button>
          <Button variant="outlined" sx={{ ml: 2 }} href="/login">
            Ir a Iniciar Sesión
          </Button>
        </Box>
      </Paper>
    </Box>
  );
}
