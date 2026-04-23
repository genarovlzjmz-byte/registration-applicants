import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { Grid, TextField, Alert, Typography } from '@mui/material';
import { Warning } from '@mui/icons-material';
import SeccionLayout from '../dashboard/SeccionLayout';
import { getContactoEmergencia, guardarContactoEmergencia } from '../../api/aspiranteApi';

export default function ContactoEmergencia({ onBack }) {
  const [saving, setSaving] = useState(false);
  const { register, handleSubmit, setValue, watch } = useForm();

  useEffect(() => {
    getContactoEmergencia().then(({ data }) => {
      if (data.data) Object.entries(data.data).forEach(([k, v]) => setValue(k, v));
    }).catch(() => {});
  }, [setValue]);

  const onSave = handleSubmit(async (data) => {
    setSaving(true);
    try {
      await guardarContactoEmergencia(data);
      onBack();
    } catch (err) {
      alert(err.response?.data?.message || 'Error al guardar');
    } finally { setSaving(false); }
  });

  return (
    <SeccionLayout titulo="Contacto de emergencia" onBack={onBack} onSave={onSave} saving={saving}>
      <Alert severity="warning" icon={<Warning />} sx={{ mb: 3 }}>
        <Typography variant="subtitle2" fontWeight={700}>IMPORTANTE:</Typography>
        <Typography variant="body2">
          Proporciona los datos de la persona que estará al pendiente en el horario en que apliques el examen.
        </Typography>
        <Typography variant="body2">
          En caso de alguna situación emergente.
        </Typography>
        <Typography variant="body2">
          Preferentemente que esté cerca de tu <strong>SEDE de examen</strong>.
        </Typography>
      </Alert>

      <Grid container spacing={2}>
        <Grid item xs={12} sm={4}>
          <TextField fullWidth label="Nombre" {...register('nombre', { required: true })} value={watch('nombre') || ''} />
        </Grid>
        <Grid item xs={12} sm={4}>
          <TextField fullWidth label="Apellido Paterno" {...register('apellidoPaterno', { required: true })} value={watch('apellidoPaterno') || ''} />
        </Grid>
        <Grid item xs={12} sm={4}>
          <TextField fullWidth label="Apellido Materno" {...register('apellidoMaterno')} value={watch('apellidoMaterno') || ''} />
        </Grid>
        <Grid item xs={12} sm={4}>
          <TextField fullWidth label="Teléfono celular" {...register('telefonoCelular', { required: true })}
            placeholder="00-0000-0000"
            value={(watch('telefonoCelular') || '').replace(/(\d{2})(\d{0,4})(\d{0,4})/, (_, a, b, c) => [a, b, c].filter(Boolean).join('-'))}
            inputProps={{ maxLength: 12, inputMode: 'numeric' }}
            onChange={(e) => {
              const digits = e.target.value.replace(/\D/g, '').slice(0, 10);
              setValue('telefonoCelular', digits);
            }} />
        </Grid>
      </Grid>
    </SeccionLayout>
  );
}
