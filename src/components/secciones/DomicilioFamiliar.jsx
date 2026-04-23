import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import {
  Grid, TextField, FormControl, InputLabel, Select, MenuItem, Typography, Autocomplete,
} from '@mui/material';
import SeccionLayout from '../dashboard/SeccionLayout';
import { getDomicilio, guardarDomicilio } from '../../api/aspiranteApi';
import { getAlumnoPorUsuario } from '../../api/alumnoApi';
import { autocompleteCodigoPostal } from '../../api/catalogoApi';

export default function DomicilioFamiliar({ onBack, wizardData }) {
  const [saving, setSaving] = useState(false);
  const [codigosPostales, setCodigosPostales] = useState([]);
  const [colonias, setColonias] = useState([]);
  const [cpInputValue, setCpInputValue] = useState('');
  const [selectedCP, setSelectedCP] = useState(null);
  const { register, handleSubmit, watch, setValue } = useForm();

  const coloniaId = watch('coloniaId');

  useEffect(() => {
    // Cargar datos del domicilio
    getDomicilio().then(({ data }) => {
      if (data.data) {
        Object.entries(data.data).forEach(([k, v]) => setValue(k, v));
        // Pre-llenar el Autocomplete de código postal si ya existe
        const { codigoPostal, colonia } = data.data;
        if (codigoPostal) {
          setCpInputValue(codigoPostal);
          autocompleteCodigoPostal(codigoPostal).then(({ data: cpData }) => {
            const opciones = cpData.data || [];
            setCodigosPostales(opciones);
            const cpMatch = opciones.find(cp => cp.codigo === codigoPostal);
            if (cpMatch) {
              setSelectedCP(cpMatch);
              const listaColonias = cpMatch.colonias || [];
              setColonias(listaColonias);
              // La colonia viene como nombre, buscar su ID para pre-seleccionar
              if (colonia) {
                const colMatch = listaColonias.find(c => c.nombre === colonia);
                if (colMatch) {
                  setValue('coloniaId', colMatch.id);
                }
              }
            }
          }).catch(() => {});
        }
      }
    }).catch(() => {});
    
    // Cargar estadoNombre, municipioNombre y localidadNombre desde alumno
    getAlumnoPorUsuario().then(({ data }) => {
      if (data.data) {
        const { estadoNombre, municipioNombre, localidadNombre } = data.data;
        if (estadoNombre) setValue('estadoNombre', estadoNombre);
        if (municipioNombre) setValue('municipioNombre', municipioNombre);
        if (localidadNombre) setValue('localidadNombre', localidadNombre);
      }
    }).catch(() => {});
  }, [setValue]);

  // Buscar códigos postales mientras escribe
  useEffect(() => {
    if (cpInputValue.length >= 3) {
      autocompleteCodigoPostal(cpInputValue).then(({ data }) => {
        setCodigosPostales(data.data || []);
      }).catch(() => setCodigosPostales([]));
    } else {
      setCodigosPostales([]);
    }
  }, [cpInputValue]);

  // Cuando selecciona un CP, cargar sus colonias
  const handleCPChange = (event, newValue) => {
    setSelectedCP(newValue);
    if (newValue) {
      setValue('codigoPostalId', newValue.id);
      setValue('codigoPostal', newValue.codigo);
      setColonias(newValue.colonias || []);
      setValue('coloniaId', ''); // Limpiar colonia seleccionada
    } else {
      setValue('codigoPostalId', '');
      setColonias([]);
    }
  };

  // Cuando selecciona una colonia, mostrar el nombre
  const handleColoniaChange = (e) => {
    const coloniaIdSelected = e.target.value;
    setValue('coloniaId', coloniaIdSelected);
    const coloniaSeleccionada = colonias.find(c => c.id === coloniaIdSelected);
    if (coloniaSeleccionada) {
      setValue('colonia', coloniaSeleccionada.nombre);
    }
  };

  const onSave = handleSubmit(async (data) => {
    setSaving(true);
    try {
      await guardarDomicilio(data);
      onBack();
    } catch (err) {
      alert(err.response?.data?.message || 'Error al guardar');
    } finally { setSaving(false); }
  });

  return (
    <SeccionLayout titulo="Domicilio familiar" onBack={onBack} onSave={onSave} saving={saving}>
      <Grid container spacing={2}>
        {/* Estado, Municipio, Localidad - readonly, vienen del registro */}
        <Grid item xs={12} sm={4}>
          <TextField fullWidth label="Estado" {...register('estadoNombre')}
            InputProps={{ readOnly: true }} sx={{ bgcolor: '#e3f2fd' }} value={watch('estadoNombre') || ''} />
        </Grid>
        <Grid item xs={12} sm={4}>
          <TextField fullWidth label="Municipio" {...register('municipioNombre')}
            InputProps={{ readOnly: true }} sx={{ bgcolor: '#e3f2fd' }} value={watch('municipioNombre') || ''} />
        </Grid>
        <Grid item xs={12} sm={4}>
          <TextField fullWidth label="Ciudad / Localidad" {...register('localidadNombre')}
            InputProps={{ readOnly: true }} sx={{ bgcolor: '#e3f2fd' }} value={watch('localidadNombre') || ''} />
        </Grid>

        {/* Código postal y Colonia */}
        <Grid item xs={12} sm={4}>
          <Autocomplete
            options={codigosPostales}
            getOptionLabel={(option) => option.codigo || ''}
            value={selectedCP}
            onChange={handleCPChange}
            inputValue={cpInputValue}
            onInputChange={(event, newInputValue) => setCpInputValue(newInputValue)}
            isOptionEqualToValue={(option, value) => option.id === value?.id}
            noOptionsText={cpInputValue.length < 3 ? "Escribe al menos 3 dígitos" : "Sin resultados"}
            renderInput={(params) => (
              <TextField {...params} label="Código Postal" placeholder="Ej: 56304" />
            )}
          />
        </Grid>
        <Grid item xs={12} sm={8}>
          <FormControl fullWidth>
            <InputLabel>Colonia</InputLabel>
            <Select 
              label="Colonia" 
              value={coloniaId || ''}
              onChange={handleColoniaChange}
              disabled={colonias.length === 0}
            >
              <MenuItem value="">-- Selecciona colonia --</MenuItem>
              {colonias.map((col) => (
                <MenuItem key={col.id} value={col.id}>{col.nombre}</MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>

        {/* Calle / Avenida */}
        <Grid item xs={12}>
          <TextField fullWidth label="Calle / Avenida" {...register('calle')} value={watch('calle') || ''} />
        </Grid>

        {/* Núm ext, Núm int, Manzana, Lote */}
        <Grid item xs={3}>
          <TextField fullWidth label="Núm. ext." {...register('numExterior')} value={watch('numExterior') || ''} />
        </Grid>
        <Grid item xs={3}>
          <TextField fullWidth label="Núm. int." {...register('numInterior')} value={watch('numInterior') || ''} />
        </Grid>
        <Grid item xs={3}>
          <TextField fullWidth label="Manzana" {...register('manzana')} value={watch('manzana') || ''} />
        </Grid>
        <Grid item xs={3}>
          <TextField fullWidth label="Lote" {...register('lote')} value={watch('lote') || ''} />
        </Grid>

        {/* Entre calles */}
        <Grid item xs={12}>
          <TextField fullWidth label="Entre Calle 1" {...register('entreCalle1')} value={watch('entreCalle1') || ''} />
        </Grid>
        <Grid item xs={12}>
          <TextField fullWidth label="Entre Calle 2" {...register('entreCalle2')} value={watch('entreCalle2') || ''} />
        </Grid>

        {/* Referencia */}
        <Grid item xs={12}>
          <TextField fullWidth label="Referencia" multiline rows={3}
            {...register('referencia')}
            placeholder="Escribe una breve referencia de como es tu casa (máximo 500 caracteres)."
            inputProps={{ maxLength: 500 }} value={watch('referencia') || ''} />
          <Typography variant="caption" color="text.secondary">
            {(watch('referencia') || '').length}/500
          </Typography>
        </Grid>
      </Grid>
    </SeccionLayout>
  );
}
