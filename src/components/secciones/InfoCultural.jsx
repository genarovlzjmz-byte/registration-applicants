import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import {
  Grid, FormControl, InputLabel, Select, MenuItem, Typography, Divider,
  FormGroup, FormControlLabel, Checkbox,
} from '@mui/material';
import SeccionLayout from '../dashboard/SeccionLayout';
import { getInfoCultural, guardarInfoCultural } from '../../api/aspiranteApi';

export default function InfoCultural({ onBack }) {
  const [saving, setSaving] = useState(false);
  const { register, handleSubmit, watch, setValue } = useForm();

  useEffect(() => {
    getInfoCultural().then(({ data }) => {
      if (data.data) Object.entries(data.data).forEach(([k, v]) => setValue(k, v));
    }).catch(() => {});
  }, [setValue]);

  const onSave = handleSubmit(async (data) => {
    setSaving(true);
    try {
      await guardarInfoCultural(data);
      onBack();
    } catch (err) {
      alert(err.response?.data?.message || 'Error al guardar');
    } finally { setSaving(false); }
  });

  return (
    <SeccionLayout titulo="Información cultural y de condición funcional" onBack={onBack} onSave={onSave} saving={saving}>
      {/* === ORIGEN INDÍGENA === */}
      <Typography variant="h6" fontWeight={700} gutterBottom>
        Origen y pertenencia indígena.
      </Typography>
      <Grid container spacing={2}>
        <Grid item xs={12} sm={4}>
          <FormControl fullWidth>
            <InputLabel>¿Perteneces a algún pueblo indígena?</InputLabel>
            <Select label="¿Perteneces a algún pueblo indígena?"
              {...register('pertencePuebloIndigena')} value={watch('pertencePuebloIndigena') || ''}>
              <MenuItem value="">Seleccione...</MenuItem>
              <MenuItem value="SI">Sí</MenuItem>
              <MenuItem value="NO">No</MenuItem>
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12} sm={4}>
          <FormControl fullWidth disabled={watch('pertencePuebloIndigena') !== 'SI'}>
            <InputLabel>¿A qué pueblo indígena perteneces?</InputLabel>
            <Select label="¿A qué pueblo indígena perteneces?"
              {...register('puebloIndigena')} value={watch('puebloIndigena') || ''}>
              <MenuItem value="">Seleccione...</MenuItem>
              <MenuItem value="NAHUATL">Náhuatl</MenuItem>
              <MenuItem value="MAYA">Maya</MenuItem>
              <MenuItem value="ZAPOTECO">Zapoteco</MenuItem>
              <MenuItem value="MIXTECO">Mixteco</MenuItem>
              <MenuItem value="PUREPECHA">Purépecha</MenuItem>
              <MenuItem value="OTRO">Otro</MenuItem>
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12} sm={4}>
          <Typography variant="body2" fontWeight={600} gutterBottom>
            Dominio de lengua materna (originaria). Puedes seleccionar más de una opción.
          </Typography>
          <FormGroup>
            {['Hablas', 'Escribes', 'Comprendes', 'Ninguna de las anteriores'].map((opt) => (
              <FormControlLabel key={opt} control={<Checkbox {...register(`lenguaMaterna_${opt}`)} />}
                label={opt} />
            ))}
          </FormGroup>
        </Grid>

        <Grid item xs={12} sm={6}>
          <FormControl fullWidth>
            <InputLabel>¿Algún integrante de tu familia es indígena?</InputLabel>
            <Select label="¿Algún integrante de tu familia es indígena?"
              {...register('familiarIndigena')} value={watch('familiarIndigena') || ''}>
              <MenuItem value="">Seleccione...</MenuItem>
              <MenuItem value="SI">Sí</MenuItem>
              <MenuItem value="NO">No</MenuItem>
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12} sm={6}>
          <Typography variant="body2" fontWeight={600} gutterBottom>
            ¿Quién? Puedes elegir más de una opción.
          </Typography>
          <FormGroup row>
            {['Padre', 'Madre', 'Abuelos'].map((opt) => (
              <FormControlLabel key={opt} control={<Checkbox {...register(`familiarIndigenaQuien_${opt}`)} />}
                label={opt} />
            ))}
          </FormGroup>
        </Grid>
      </Grid>

      <Divider sx={{ my: 3 }} />

      {/* === PERTENENCIA AFROMEXICANA === */}
      <Typography variant="h6" fontWeight={700} gutterBottom>
        Origen y pertenencia afromexicana.
      </Typography>
      <Grid container spacing={2}>
        <Grid item xs={12} sm={6}>
          <FormControl fullWidth>
            <InputLabel>¿Te reconoces como persona afromexicana(o)?</InputLabel>
            <Select label="¿Te reconoces como persona afromexicana(o)?"
              {...register('afromexicano')} value={watch('afromexicano') || ''}>
              <MenuItem value="">Seleccione...</MenuItem>
              <MenuItem value="SI">Sí</MenuItem>
              <MenuItem value="NO">No</MenuItem>
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12} sm={6}>
          <FormControl fullWidth>
            <InputLabel>¿Qué tan identificado(a) te sientes con la cultura afromexicana?</InputLabel>
            <Select label="Identificación afromexicana"
              {...register('identificacionAfromexicana')} value={watch('identificacionAfromexicana') || ''}>
              <MenuItem value="">Seleccione...</MenuItem>
              <MenuItem value="MUCHO">Mucho</MenuItem>
              <MenuItem value="POCO">Poco</MenuItem>
              <MenuItem value="NADA">Nada</MenuItem>
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12} sm={6}>
          <FormControl fullWidth>
            <InputLabel>¿Tienes vínculos familiares con poblaciones afromexicanas?</InputLabel>
            <Select label="Vínculos familiares afromexicanos"
              {...register('vinculosAfromexicanos')} value={watch('vinculosAfromexicanos') || ''}>
              <MenuItem value="">Seleccione...</MenuItem>
              <MenuItem value="SI">Sí</MenuItem>
              <MenuItem value="NO">No</MenuItem>
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12} sm={6}>
          <FormControl fullWidth>
            <InputLabel>¿Tu familia proviene de región con población afromexicana?</InputLabel>
            <Select label="Región afromexicana"
              {...register('regionAfromexicana')} value={watch('regionAfromexicana') || ''}>
              <MenuItem value="">Seleccione...</MenuItem>
              <MenuItem value="SI">Sí</MenuItem>
              <MenuItem value="NO">No</MenuItem>
            </Select>
          </FormControl>
        </Grid>
      </Grid>

      <Divider sx={{ my: 3 }} />

      {/* === CONDICIÓN FUNCIONAL === */}
      <Typography variant="h6" fontWeight={700} gutterBottom>
        Condición funcional.
      </Typography>
      <Grid container spacing={2}>
        <Grid item xs={12} sm={6}>
          <FormControl fullWidth>
            <InputLabel>¿Tienes algún tipo de discapacidad?</InputLabel>
            <Select label="¿Tienes algún tipo de discapacidad?"
              {...register('tieneDiscapacidad')} value={watch('tieneDiscapacidad') || ''}>
              <MenuItem value="">Seleccione...</MenuItem>
              <MenuItem value="SI">Sí</MenuItem>
              <MenuItem value="NO">No</MenuItem>
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12} sm={6}>
          <Typography variant="body2" fontWeight={600} gutterBottom>
            Tipo de discapacidad (Puedes seleccionar más de una opción)
          </Typography>
          <FormGroup>
            {[
              'Física/Motriz', 'Intelectual', 'Auditiva Hipoacusia',
              'Auditiva Sordera', 'Visual/Baja Visión', 'Visual/Ceguera',
              'Ninguna de las anteriores',
            ].map((opt) => (
              <FormControlLabel key={opt}
                control={<Checkbox {...register(`discapacidad_${opt.replace(/[\/\s]/g, '_')}`)} />}
                label={opt} />
            ))}
          </FormGroup>
        </Grid>
      </Grid>
    </SeccionLayout>
  );
}
