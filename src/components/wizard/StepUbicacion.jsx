import { useState, useEffect } from 'react';
import {
  Box, Typography, FormControl, InputLabel, Select, MenuItem, Button, CircularProgress,
} from '@mui/material';
import { getEstados, getMunicipios, getLocalidades } from '../../api/catalogoApi';

export default function StepUbicacion({ wizardData, onNext }) {
  const [estados, setEstados] = useState([]);
  const [municipios, setMunicipios] = useState([]);
  const [localidades, setLocalidades] = useState([]);
  const [estadoId, setEstadoId] = useState(wizardData.estadoId || '');
  const [municipioId, setMunicipioId] = useState(wizardData.municipioId || '');
  const [localidadId, setLocalidadId] = useState(wizardData.localidadId || '');
  const [loading, setLoading] = useState(true);

  // Cargar estados al montar
  useEffect(() => {
    getEstados()
      .then(({ data }) => setEstados(data.data || []))
      .finally(() => setLoading(false));
  }, []);

  // Cargar municipios cuando cambia estado
  useEffect(() => {
    if (!estadoId) { setMunicipios([]); return; }
    setMunicipioId('');
    setLocalidadId('');
    getMunicipios(estadoId).then(({ data }) => setMunicipios(data.data || []));
  }, [estadoId]);

  // Cargar localidades cuando cambia municipio
  useEffect(() => {
    if (!municipioId) { setLocalidades([]); return; }
    setLocalidadId('');
    getLocalidades(municipioId).then(({ data }) => setLocalidades(data.data || []));
  }, [municipioId]);

  const handleNext = () => {
    const estadoNombre = estados.find((e) => e.id === estadoId)?.nombre;
    const municipioNombre = municipios.find((m) => m.id === municipioId)?.nombre;
    onNext({ estadoId, municipioId, localidadId: localidadId || null, estadoNombre, municipioNombre });
  };

  if (loading) return <CircularProgress />;

  return (
    <Box sx={{ maxWidth: 500, mx: 'auto' }}>
      <Typography variant="h6" fontWeight={700} gutterBottom>
        Selecciona la ubicación correspondiente a tu domicilio familiar.
      </Typography>

      <FormControl fullWidth sx={{ mt: 3 }}>
        <InputLabel>Estado</InputLabel>
        <Select value={estadoId} label="Estado" onChange={(e) => setEstadoId(e.target.value)}>
          <MenuItem value="">Seleccione Estado...</MenuItem>
          {estados.map((e) => (
            <MenuItem key={e.id} value={e.id}>{e.nombre}</MenuItem>
          ))}
        </Select>
      </FormControl>

      <FormControl fullWidth sx={{ mt: 3 }}>
        <InputLabel>Municipio</InputLabel>
        <Select
          value={municipioId}
          label="Municipio"
          onChange={(e) => setMunicipioId(e.target.value)}
          disabled={!estadoId}
        >
          {municipios.map((m) => (
            <MenuItem key={m.id} value={m.id}>{m.nombre}</MenuItem>
          ))}
        </Select>
      </FormControl>

      <FormControl fullWidth sx={{ mt: 3 }}>
        <InputLabel>Ciudad / Localidad</InputLabel>
        <Select
          value={localidadId}
          label="Ciudad / Localidad"
          onChange={(e) => setLocalidadId(e.target.value)}
          disabled={!municipioId}
        >
          {localidades.map((l) => (
            <MenuItem key={l.id} value={l.id}>{l.nombre}</MenuItem>
          ))}
        </Select>
      </FormControl>

      <Box sx={{ mt: 4, textAlign: 'center' }}>
        <Button
          variant="contained"
          onClick={handleNext}
          disabled={!estadoId || !municipioId}
          sx={{ bgcolor: '#1a73e8', px: 5 }}
        >
          Siguiente
        </Button>
      </Box>

      <Box sx={{ mt: 3, textAlign: 'center' }}>
        <Typography variant="body2" color="text.secondary">
          Olvidaste tu clave de acceso.
        </Typography>
        <Typography variant="body2" color="primary" sx={{ cursor: 'pointer' }}>
          ¿Ya tienes una cuenta? Iniciar Sesión.
        </Typography>
      </Box>
    </Box>
  );
}
