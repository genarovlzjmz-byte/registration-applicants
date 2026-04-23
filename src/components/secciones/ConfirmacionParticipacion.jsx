import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import {
  Box, Typography, RadioGroup, FormControlLabel, Radio, Button, Alert, Grid,
  FormControl, InputLabel, Select, MenuItem, Dialog, DialogTitle, DialogContent,
  DialogActions,
} from '@mui/material';
import { Warning } from '@mui/icons-material';
import SeccionLayout from '../dashboard/SeccionLayout';
import {
  getConfirmacionParticipacion, confirmarParticipacion, cancelarParticipacion, getSedesDisponibles,
} from '../../api/aspiranteApi';
import { getEstados } from '../../api/catalogoApi';

export default function ConfirmacionParticipacion({ onBack, modalidadNombre }) {
  const [paso, setPaso] = useState(1); // 1 = confirmar, 2 = selección sede
  const [confirmacion, setConfirmacion] = useState('');
  const [showCancelDialog, setShowCancelDialog] = useState(false);
  const [saving, setSaving] = useState(false);
  const [estados, setEstados] = useState([]);
  const [sedes, setSedes] = useState([]);
  const { register, handleSubmit, watch, setValue } = useForm();

  const estadoSede = watch('estadoSede');

  useEffect(() => {
    getEstados().then(({ data }) => setEstados(data.data || []));
  }, []);

  useEffect(() => {
    if (estadoSede) {
      getSedesDisponibles(estadoSede).then(({ data }) => setSedes(data.data || []));
    }
  }, [estadoSede]);

  const handleSiguiente = () => {
    if (confirmacion === 'CANCELAR') {
      setShowCancelDialog(true);
    } else if (confirmacion === 'CONFIRMAR') {
      setPaso(2);
    }
  };

  const handleCancelDefinitivo = async () => {
    try {
      await cancelarParticipacion();
      setShowCancelDialog(false);
      alert('Tu participación ha sido cancelada definitivamente.');
      onBack();
    } catch (err) {
      alert(err.response?.data?.message || 'Error al cancelar');
    }
  };

  const onSave = handleSubmit(async (data) => {
    setSaving(true);
    try {
      await confirmarParticipacion({ ...data, confirmado: true });
      onBack();
    } catch (err) {
      alert(err.response?.data?.message || 'Error al guardar');
    } finally { setSaving(false); }
  });

  return (
    <SeccionLayout
      titulo="Confirmación de participación y Selección de sede del examen"
      onBack={onBack}
      onSave={paso === 2 ? onSave : undefined}
      showSave={paso === 2}
      saving={saving}
    >
      {/* Subtítulo */}
      <Typography variant="body2" color="text.secondary" gutterBottom>
        Elige la sede más cercana a tu domicilio
      </Typography>
      <Typography variant="caption" color="text.secondary">Examen seleccionado</Typography>
      <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
        {modalidadNombre || 'LICENCIATURA POR INGRESO REGIONAL'}
      </Typography>

      <Alert severity="warning" icon={<Warning />} sx={{ mb: 3 }}>
        <Typography variant="body2" fontWeight={700}>IMPORTANTE:</Typography>
        <Typography variant="body2">
          {paso === 1
            ? 'ÚNICAMENTE PODRÁN PRESENTAR EL EXAMEN DE ADMISIÓN QUIENES HAYAN CONFIRMADO PREVIAMENTE SU PARTICIPACIÓN.'
            : 'SELECCIONE CUIDADOSAMENTE LA SEDE DE APLICACIÓN, YA QUE UNA VEZ ELEGIDA NO SERÁ POSIBLE REALIZAR CAMBIOS BAJO NINGUNA CIRCUNSTANCIA.'}
        </Typography>
      </Alert>

      {/* ===== PASO 1: Confirmación ===== */}
      {paso === 1 && (
        <Box>
          <Typography variant="subtitle1" fontWeight={700} gutterBottom>
            Paso 1: Confirmación de participación
          </Typography>
          <Typography variant="body2" sx={{ mb: 2 }}>
            ¿Confirmas tu participación en el Examen de Admisión 2026 de la Universidad Autónoma Chapingo?
          </Typography>

          <RadioGroup value={confirmacion} onChange={(e) => setConfirmacion(e.target.value)}>
            <FormControlLabel value="CONFIRMAR" control={<Radio />}
              label="Sí, confirmo mi participación" />
            <FormControlLabel value="CANCELAR" control={<Radio />}
              label="Cancelo definitivamente mi participación" />
          </RadioGroup>

          <Button
            variant="contained"
            onClick={handleSiguiente}
            disabled={!confirmacion}
            sx={{ mt: 2, bgcolor: '#ff9800' }}
          >
            Siguiente
          </Button>
        </Box>
      )}

      {/* ===== PASO 2: Selección de sede ===== */}
      {paso === 2 && (
        <Box>
          <Typography variant="subtitle1" fontWeight={700} gutterBottom>
            Paso 2: Selección de sede del examen
          </Typography>

          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel>Entidad Federativa</InputLabel>
                <Select label="Entidad Federativa" {...register('estadoSede')}
                  value={watch('estadoSede') || ''}>
                  <MenuItem value="">Seleccione Estado...</MenuItem>
                  {estados.map(e => <MenuItem key={e.id} value={e.id}>{e.nombre}</MenuItem>)}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel>Sedes de aplicación disponibles</InputLabel>
                <Select label="Sedes de aplicación disponibles" {...register('sedeId')}
                  value={watch('sedeId') || ''}>
                  {sedes.map(s => <MenuItem key={s.id} value={s.id}>{s.nombre}</MenuItem>)}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12}>
              <TextField fullWidth label="Escuela" {...register('escuelaSede')}
                InputProps={{ readOnly: true }} sx={{ bgcolor: '#f5f5f5' }} />
            </Grid>
          </Grid>

          <Box sx={{ mt: 2, display: 'flex', gap: 2 }}>
            <Button variant="outlined" onClick={() => setPaso(1)}>Anterior</Button>
          </Box>
        </Box>
      )}

      {/* ===== DIALOG DE CANCELACIÓN ===== */}
      <Dialog open={showCancelDialog} onClose={() => setShowCancelDialog(false)} maxWidth="sm">
        <DialogTitle sx={{ textAlign: 'center' }}>
          <Typography variant="h4" color="text.secondary">?</Typography>
        </DialogTitle>
        <DialogContent sx={{ textAlign: 'center' }}>
          <Typography variant="h6" fontWeight={700} gutterBottom>
            ¿Estás de acuerdo que deseas cancelar definitivamente tu participación en el Proceso
            de Admisión 2026 de la Universidad Autónoma Chapingo?
          </Typography>
          <Typography color="primary" fontWeight={600}>
            Esta acción es irreversible, definitiva y no podrás reactivar tu participación
          </Typography>
        </DialogContent>
        <DialogActions sx={{ justifyContent: 'center', pb: 3 }}>
          <Button variant="contained" color="error" onClick={handleCancelDefinitivo}>
            Sí, cancelar definitivamente
          </Button>
          <Button variant="contained" sx={{ bgcolor: '#616161' }}
            onClick={() => setShowCancelDialog(false)}>
            Regresar a la página anterior
          </Button>
        </DialogActions>
      </Dialog>
    </SeccionLayout>
  );
}
