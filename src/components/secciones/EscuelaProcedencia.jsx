import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import {
  Grid, TextField, FormControl, InputLabel, Select, MenuItem, Typography,
} from '@mui/material';
import SeccionLayout from '../dashboard/SeccionLayout';
import { getEscuelaProcedencia, guardarEscuelaProcedencia } from '../../api/aspiranteApi';
import { getEstados, getMunicipios, getLocalidades } from '../../api/catalogoApi';

export default function EscuelaProcedencia({ onBack }) {
  const [saving, setSaving] = useState(false);
  const [estados, setEstados] = useState([]);
  const [municipios, setMunicipios] = useState([]);
  const [localidades, setLocalidades] = useState([]);
  const { register, handleSubmit, watch, setValue } = useForm();

  const estadoId = watch('estadoEscuela');
  const municipioId = watch('municipioEscuela');

  useEffect(() => {
    getEstados().then(({ data }) => setEstados(data.data || []));
    getEscuelaProcedencia().then(({ data }) => {
      if (data.data) Object.entries(data.data).forEach(([k, v]) => setValue(k, v));
    }).catch(() => {});
  }, [setValue]);

  useEffect(() => {
    if (estadoId) getMunicipios(estadoId).then(({ data }) => setMunicipios(data.data || []));
  }, [estadoId]);

  useEffect(() => {
    if (municipioId) getLocalidades(municipioId).then(({ data }) => setLocalidades(data.data || []));
  }, [municipioId]);

  const onSave = handleSubmit(async (data) => {
    setSaving(true);
    try {
      await guardarEscuelaProcedencia(data);
      onBack();
    } catch (err) {
      alert(err.response?.data?.message || 'Error al guardar');
    } finally { setSaving(false); }
  });

  return (
    <SeccionLayout titulo="Escuela de procedencia" onBack={onBack} onSave={onSave} saving={saving}>
      <Grid container spacing={2}>
        <Grid item xs={12} sm={6}>
          <FormControl fullWidth>
            <InputLabel>Tipo de sistema educativo</InputLabel>
            <Select label="Tipo de sistema educativo" {...register('tipoSistemaEducativo')}
              value={watch('tipoSistemaEducativo') || ''}>
              <MenuItem value="">Seleccione un opción...</MenuItem>
              <MenuItem value="PUBLICO">Público</MenuItem>
              <MenuItem value="PRIVADO">Privado</MenuItem>
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField fullWidth label="Clave del Centro de Trabajo (CCT)" {...register('claveCCT')}
            value={watch('claveCCT') || ''}
            InputProps={{
              endAdornment: <a href="https://www.siged.sep.gob.mx/SIGED/escuelas.html" target="_blank" rel="noopener noreferrer" style={{ marginLeft: 8, whiteSpace: 'nowrap' }}>Consultar</a>
            }} />
        </Grid>

        <Grid item xs={12}>
          <TextField fullWidth label="Nombre de la escuela" {...register('nombreEscuela')} value={watch('nombreEscuela') || ''} />
        </Grid>

        <Grid item xs={12} sm={4}>
          <FormControl fullWidth>
            <InputLabel>Estado</InputLabel>
            <Select label="Estado" {...register('estadoEscuela')} value={watch('estadoEscuela') || ''}>
              <MenuItem value="">Seleccione una opción...</MenuItem>
              {estados.map(e => <MenuItem key={e.id} value={e.id}>{e.nombre}</MenuItem>)}
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12} sm={4}>
          <FormControl fullWidth>
            <InputLabel>Municipio</InputLabel>
            <Select label="Municipio" {...register('municipioEscuela')} value={watch('municipioEscuela') || ''}>
              <MenuItem value="">Seleccione una opción...</MenuItem>
              {municipios.map(m => <MenuItem key={m.id} value={m.id}>{m.nombre}</MenuItem>)}
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12} sm={4}>
          <FormControl fullWidth>
            <InputLabel>Localidad</InputLabel>
            <Select label="Localidad" {...register('localidadEscuela')} value={watch('localidadEscuela') || ''}>
              {localidades.map(l => <MenuItem key={l.id} value={l.id}>{l.nombre}</MenuItem>)}
            </Select>
          </FormControl>
        </Grid>

        <Grid item xs={12} sm={6}>
          <FormControl fullWidth>
            <InputLabel>Código Postal</InputLabel>
            <Select label="Código Postal" {...register('codigoPostalEscuela')}
              value={watch('codigoPostalEscuela') || ''}>
              <MenuItem value="">Seleccione una opción.</MenuItem>
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField fullWidth label="Colonia" {...register('coloniaEscuela')}
            sx={{ bgcolor: '#fffde7' }} value={watch('coloniaEscuela') || ''} />
        </Grid>

        <Grid item xs={12} sm={8}>
          <TextField fullWidth label="Calle / Avenida" {...register('calleEscuela')} value={watch('calleEscuela') || ''} />
        </Grid>
        <Grid item xs={12} sm={4}>
          <TextField fullWidth label="Núm. ext." {...register('numExtEscuela')} value={watch('numExtEscuela') || ''} />
        </Grid>

        <Grid item xs={12} sm={6}>
          <FormControl fullWidth>
            <InputLabel>Tipo de escuela</InputLabel>
            <Select label="Tipo de escuela" {...register('tipoEscuela')} value={watch('tipoEscuela') || ''}>
              <MenuItem value="">Seleccione...</MenuItem>
              <MenuItem value="SECUNDARIA">Secundaria</MenuItem>
              <MenuItem value="BACHILLERATO">Bachillerato</MenuItem>
              <MenuItem value="PREPARATORIA">Preparatoria</MenuItem>
              <MenuItem value="CONALEP">CONALEP</MenuItem>
              <MenuItem value="CETIS">CETIS</MenuItem>
              <MenuItem value="CBTA">CBTA</MenuItem>
              <MenuItem value="OTRO">Otro</MenuItem>
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12} sm={6}>
          <FormControl fullWidth>
            <InputLabel>Clasificación educativa</InputLabel>
            <Select label="Clasificación educativa" {...register('clasificacionEducativa')}
              value={watch('clasificacionEducativa') || ''}>
              <MenuItem value="">Seleccione...</MenuItem>
              <MenuItem value="RURAL">Rural</MenuItem>
              <MenuItem value="URBANA">Urbana</MenuItem>
              <MenuItem value="SEMIURBANA">Semiurbana</MenuItem>
            </Select>
          </FormControl>
        </Grid>
      </Grid>
    </SeccionLayout>
  );
}
