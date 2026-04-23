import { useState, useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import {
  Grid, TextField, FormControl, InputLabel, Select, MenuItem, Typography, Divider,
} from '@mui/material';
import SeccionLayout from '../dashboard/SeccionLayout';
import { guardarDatosPersonales } from '../../api/aspiranteApi';
import { getAlumnoDatosPersonalesPorUsuario } from '../../api/alumnoApi';
import { getEstados, getMunicipios } from '../../api/catalogoApi';


export default function DatosPersonales({ onBack }) {
  const [saving, setSaving] = useState(false);
  const [estados, setEstados] = useState([]);
  const [municipios, setMunicipios] = useState([]);
  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm();
  const initialized = useRef(false);

  const entidadNacimiento = watch('entidadNacimientoId');

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    getEstados().then(({ data }) => setEstados(data.data || [])).catch(() => {});
    getAlumnoDatosPersonalesPorUsuario().then(({ data }) => {
      if (data.data) {
        let tieneFechaNacimiento = false;
        Object.entries(data.data).forEach(([key, value]) => {
          if (value !== null) {
            setValue(key, value);
            if (key === 'fechaNacimiento') tieneFechaNacimiento = true;
          }
        });
        // Si no tiene fecha de nacimiento, establecer 10 años atrás
        if (!tieneFechaNacimiento) {
          const fecha10AnosAtras = new Date();
          fecha10AnosAtras.setFullYear(fecha10AnosAtras.getFullYear() - 10);
          setValue('fechaNacimiento', fecha10AnosAtras.toISOString().split('T')[0]);
        }
      }
    }).catch(() => {});
  }, [setValue]);

  useEffect(() => {
    if (entidadNacimiento) {
      getMunicipios(entidadNacimiento).then(({ data }) => setMunicipios(data.data || []));
    }
  }, [entidadNacimiento]);

  const onSave = handleSubmit(async (data) => {
    setSaving(true);
    try {
      // Si no fue alumno de Chapingo, limpiar campos relacionados
      if (data.fueAlumnoChapingo !== 'SI') {
        data.matriculaChapingo = null;
        data.nivelChapingo = null;
        data.gradoChapingo = null;
      }
      await guardarDatosPersonales(data);
      onBack();
    } catch (err) {
      alert(err.response?.data?.message || 'Error al guardar');
    } finally {
      setSaving(false);
    }
  });

  return (
    <SeccionLayout titulo="Datos personales del aspirante" onBack={onBack} onSave={onSave} saving={saving}>
      <Grid container spacing={2}>
        {/* Fila 1: CURP y Correo (readonly, vienen del registro) */}
        <Grid item xs={12} sm={6}>
          <TextField fullWidth label="CURP" {...register('curp')}
            InputProps={{ readOnly: true }} InputLabelProps={{ shrink: true }} sx={{ bgcolor: '#f5f5f5' }} />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField fullWidth label="Correo electrónico" {...register('email')}
            InputProps={{ readOnly: true }} InputLabelProps={{ shrink: true }} sx={{ bgcolor: '#f5f5f5' }} />
        </Grid>

        {/* Fila 2: Nombre, Primer apellido, Segundo apellido */}
        <Grid item xs={12} sm={4}>
          <TextField fullWidth label="Nombre" {...register('nombre')}
            InputProps={{ readOnly: true }} InputLabelProps={{ shrink: true }} sx={{ bgcolor: '#f5f5f5' }} />
        </Grid>
        <Grid item xs={12} sm={4}>
          <TextField fullWidth label="Primer apellido" {...register('apellidoPaterno')}
            InputProps={{ readOnly: true }} InputLabelProps={{ shrink: true }} sx={{ bgcolor: '#f5f5f5' }} />
        </Grid>
        <Grid item xs={12} sm={4}>
          <TextField fullWidth label="Segundo apellido" {...register('apellidoMaterno')}
            InputProps={{ readOnly: true }} InputLabelProps={{ shrink: true }} sx={{ bgcolor: '#f5f5f5' }} />
        </Grid>

        {/* Fila 3: Fecha nacimiento, Entidad nacimiento, Municipio/Alcaldía */}
        <Grid item xs={12} sm={4}>
          <TextField fullWidth label="Fecha de nacimiento" type="date"
            {...register('fechaNacimiento')} InputLabelProps={{ shrink: true }} />
        </Grid>
        <Grid item xs={12} sm={4}>
          <FormControl fullWidth>
            <InputLabel>Entidad de nacimiento</InputLabel>
            <Select label="Entidad de nacimiento" {...register('entidadNacimientoId')}
              value={watch('entidadNacimientoId') || ''}>
              <MenuItem value="">Seleccione una opción...</MenuItem>
              {estados.map((e) => (
                <MenuItem key={e.id} value={e.id}>{e.nombre}</MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12} sm={4}>
          <FormControl fullWidth>
            <InputLabel>Municipio / Alcaldía</InputLabel>
            <Select label="Municipio / Alcaldía" {...register('municipioNacimientoId')}
              value={watch('municipioNacimientoId') || ''}>
              <MenuItem value="">Seleccione una opción...</MenuItem>
              {municipios.map((m) => (
                <MenuItem key={m.id} value={m.id}>{m.nombre}</MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>

        {/* Fila 4: Sexo, Teléfono fijo, Teléfono celular */}
        <Grid item xs={12} sm={4}>
          <FormControl fullWidth>
            <InputLabel>Sexo</InputLabel>
            <Select label="Sexo" {...register('sexo')} value={watch('sexo') || ''}>
              <MenuItem value="M">Masculino</MenuItem>
              <MenuItem value="F">Femenino</MenuItem>
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12} sm={4}>
          <TextField fullWidth label="Teléfono fijo" {...register('telefonoFijo')}
            placeholder="000-000-00-00" value={watch('telefonoFijo') || ''} />
        </Grid>
        <Grid item xs={12} sm={4}>
          <TextField fullWidth label="Teléfono celular" {...register('telefonoCelular')}
            placeholder="00-0000-0000" value={watch('telefonoCelular') || ''} />
        </Grid>

        {/* Divider y pregunta ex-alumno */}
        <Grid item xs={12}>
          <Divider sx={{ my: 1 }} />
        </Grid>

        <Grid item xs={12} sm={4}>
          <FormControl fullWidth>
            <InputLabel>¿Fuiste alumno de la Universidad Autónoma Chapingo?</InputLabel>
            <Select label="¿Fuiste alumno de la Universidad Autónoma Chapingo?"
              {...register('fueAlumnoChapingo')} value={watch('fueAlumnoChapingo') || ''}>
              <MenuItem value="">Seleccione...</MenuItem>
              <MenuItem value="SI">Sí</MenuItem>
              <MenuItem value="NO">No</MenuItem>
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12} sm={3}>
          <TextField fullWidth label="Matrícula" {...register('matriculaChapingo')}
            placeholder="0000000-0" value={watch('matriculaChapingo') || ''} disabled={watch('fueAlumnoChapingo') !== 'SI'} />
        </Grid>
        <Grid item xs={12} sm={3}>
          <FormControl fullWidth disabled={watch('fueAlumnoChapingo') !== 'SI'}>
            <InputLabel>Nivel</InputLabel>
            <Select label="Nivel" {...register('nivelChapingo')} value={watch('nivelChapingo') || ''}>
              <MenuItem value="">Seleccione Nivel</MenuItem>
              <MenuItem value="PREPARATORIA">Preparatoria</MenuItem>
              <MenuItem value="PROPEDEUTICO">Propedéutico</MenuItem>
              <MenuItem value="LICENCIATURA">Licenciatura</MenuItem>
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12} sm={2}>
          <FormControl fullWidth disabled={watch('fueAlumnoChapingo') !== 'SI'}>
            <InputLabel>Grado</InputLabel>
            <Select label="Grado" {...register('gradoChapingo')} value={watch('gradoChapingo') || ''}>
              <MenuItem value="">Seleccione Grado</MenuItem>
              {[1,2,3,4,5,6].map(g => (
                <MenuItem key={g} value={g}>{g}°</MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
      </Grid>
    </SeccionLayout>
  );
}
