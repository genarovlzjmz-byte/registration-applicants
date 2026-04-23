import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { Grid, TextField, FormControl, InputLabel, Select, MenuItem, Typography, Divider } from '@mui/material';
import SeccionLayout from '../dashboard/SeccionLayout';
import { getDatosPadres, guardarDatosPadres } from '../../api/aspiranteApi';

function BloqueProgenitor({ titulo, prefix, register, watch, icon }) {
  return (
    <>
      <Grid item xs={12}>
        <Typography variant="subtitle1" fontWeight={700} textAlign="center" sx={{ mt: 1 }}>
          {icon} {titulo}
        </Typography>
      </Grid>
      <Grid item xs={12} sm={4}>
        <FormControl fullWidth>
          <InputLabel>Labora</InputLabel>
          <Select label="Labora" {...register(`${prefix}Labora`)} value={watch(`${prefix}Labora`) || ''}>
            <MenuItem value="">Seleccione...</MenuItem>
            <MenuItem value="SI">Sí</MenuItem>
            <MenuItem value="NO">No</MenuItem>
            <MenuItem value="FINADO">Finado(a)</MenuItem>
          </Select>
        </FormControl>
      </Grid>
      <Grid item xs={12} sm={8} />
      <Grid item xs={12} sm={4}>
        <TextField fullWidth label="Nombre" {...register(`${prefix}Nombre`)} value={watch(`${prefix}Nombre`) || ''} />
      </Grid>
      <Grid item xs={12} sm={4}>
        <TextField fullWidth label="Primer apellido" {...register(`${prefix}ApellidoPaterno`)} value={watch(`${prefix}ApellidoPaterno`) || ''} />
      </Grid>
      <Grid item xs={12} sm={4}>
        <TextField fullWidth label="Segundo apellido" {...register(`${prefix}ApellidoMaterno`)} value={watch(`${prefix}ApellidoMaterno`) || ''} />
      </Grid>
      <Grid item xs={12} sm={6}>
        <TextField fullWidth label="Ocupación" {...register(`${prefix}Ocupacion`)} value={watch(`${prefix}Ocupacion`) || ''} />
      </Grid>
      <Grid item xs={12} sm={6}>
        <TextField fullWidth label="Ingreso Mensual" {...register(`${prefix}IngresoMensual`)}
          type="number" helperText="Teclear el ingreso mensual con centavos." value={watch(`${prefix}IngresoMensual`) || ''} />
      </Grid>
    </>
  );
}

export default function DatosPadres({ onBack }) {
  const [saving, setSaving] = useState(false);
  const { register, handleSubmit, watch, setValue } = useForm();

  useEffect(() => {
    getDatosPadres().then(({ data }) => {
      if (data.data) Object.entries(data.data).forEach(([k, v]) => setValue(k, v));
    }).catch(() => {});
  }, [setValue]);

  const onSave = handleSubmit(async (data) => {
    setSaving(true);
    try {
      await guardarDatosPadres(data);
      onBack();
    } catch (err) {
      alert(err.response?.data?.message || 'Error al guardar');
    } finally { setSaving(false); }
  });

  return (
    <SeccionLayout titulo="Datos de los padres" onBack={onBack} onSave={onSave} saving={saving}>
      <Grid container spacing={2}>
        <BloqueProgenitor titulo="Datos del Padre" prefix="padre" icon="♂"
          register={register} watch={watch} />

        <Grid item xs={12}><Divider sx={{ my: 2 }} /></Grid>

        <BloqueProgenitor titulo="Datos de la Madre" prefix="madre" icon="♀"
          register={register} watch={watch} />
      </Grid>
    </SeccionLayout>
  );
}
