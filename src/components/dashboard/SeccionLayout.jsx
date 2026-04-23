import { Box, Typography, Alert, Button, Paper } from '@mui/material';
import { ArrowBack, Save } from '@mui/icons-material';

/**
 * Layout reutilizable para cada sección del formulario post-login.
 * Incluye: banner de ayuda, título, contenido, botones regresar/guardar.
 */
export default function SeccionLayout({
  titulo,
  children,
  onBack,
  onSave,
  saving = false,
  showSave = true,
}) {
  return (
    <Box>
      {/* Banner de ayuda telefónica */}
      <Alert severity="warning" sx={{ mb: 3, borderRadius: 0 }}>
        <Typography variant="body2">
          Si tienes alguna duda relacionada al llenado de sección, comunícate al teléfono{' '}
          <strong>595 952 1500</strong>
        </Typography>
        <Typography variant="body2">
          Extensiones 1677, 1575 y 6247
        </Typography>
        <Typography variant="body2">
          Lunes a viernes de 9:00 a 13:00 horas.
        </Typography>
      </Alert>

      {/* Título de sección */}
      <Typography
        variant="h6"
        sx={{
          color: '#1565c0',
          borderLeft: '4px solid #1565c0',
          pl: 2,
          mb: 3,
          fontWeight: 700,
        }}
      >
        {titulo}
      </Typography>

      {/* Contenido del formulario */}
      <Paper sx={{ p: 3, mb: 3 }}>
        {children}
      </Paper>

      {/* Botones de acción */}
      <Box sx={{ display: 'flex', gap: 2, justifyContent: 'space-between' }}>
        <Button
          variant="contained"
          color="success"
          startIcon={<ArrowBack />}
          onClick={onBack}
        >
          Regresar al menú principal
        </Button>
        {showSave && (
          <Button
            variant="contained"
            startIcon={<Save />}
            onClick={onSave}
            disabled={saving}
            sx={{ bgcolor: '#1565c0' }}
          >
            {saving ? 'Guardando...' : 'Guardar datos'}
          </Button>
        )}
      </Box>
    </Box>
  );
}
