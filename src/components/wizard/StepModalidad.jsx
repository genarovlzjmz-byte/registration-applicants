import { useState, useEffect } from 'react';
import {
  Box, Typography, RadioGroup, FormControlLabel, Radio, Button, CircularProgress, Alert,
} from '@mui/material';
import { getModalidades } from '../../api/catalogoApi';
import { useIngresoRegional } from '../../hooks/useIngresoRegional';
import { MODALIDAD_INGRESO_REGIONAL } from '../../utils/constants';

/**
 * Paso 2: Selección de modalidad de examen.
 * 
 * REGLA DE NEGOCIO CLAVE:
 * La opción "INGRESO_REGIONAL" solo se muestra si el hook
 * useIngresoRegional determina que el estado/municipio seleccionado
 * es elegible. El backend valida esto de nuevo al registrar.
 */
export default function StepModalidad({ wizardData, onNext, onBack }) {
  const [modalidades, setModalidades] = useState([]);
  const [selectedId, setSelectedId] = useState(wizardData.modalidadId || '');
  const [loading, setLoading] = useState(true);

  // Validar elegibilidad regional con base en ubicación del paso anterior
  const { elegible: elegibleRegional, loading: validandoRegional } = useIngresoRegional(
    wizardData.estadoId,
    wizardData.municipioId
  );

  useEffect(() => {
    getModalidades()
      .then(({ data }) => setModalidades(data.data || []))
      .finally(() => setLoading(false));
  }, []);

  // Si la modalidad seleccionada es regional y ya no es elegible, limpiar selección
  useEffect(() => {
    if (!elegibleRegional && selectedId) {
      const selected = modalidades.find((m) => m.id === selectedId);
      if (selected?.clave === MODALIDAD_INGRESO_REGIONAL) {
        setSelectedId('');
      }
    }
  }, [elegibleRegional, selectedId, modalidades]);

  const handleNext = () => {
    const modalidad = modalidades.find((m) => m.id === Number(selectedId));
    const tipoIngreso = modalidad?.clave === MODALIDAD_INGRESO_REGIONAL ? 'REGIONAL' : 'REGULAR';
    onNext({
      modalidadId: Number(selectedId),
      modalidadClave: modalidad?.clave,
      modalidadNombre: modalidad?.nombre,
      tipoIngreso,
    });
  };

  if (loading || validandoRegional) return <CircularProgress />;

  // Filtrar modalidades: ocultar INGRESO_REGIONAL si no es elegible
  const modalidadesVisibles = modalidades.filter((m) => {
    if (m.requiereValidacionRegional && !elegibleRegional) return false;
    return true;
  });

  return (
    <Box sx={{ maxWidth: 600, mx: 'auto' }}>
      <Typography variant="h6" fontWeight={700} gutterBottom>
        Selecciona una opción de examen de admisión de acuerdo con tu perfil académico,
        recuerda que solo se puede realizar un registro por aspirante.
      </Typography>

      {elegibleRegional && (
        <Alert severity="info" sx={{ mb: 2 }}>
          Tu ubicación es elegible para Ingreso Regional. Se muestra la opción adicional.
        </Alert>
      )}

      <RadioGroup value={selectedId} onChange={(e) => setSelectedId(e.target.value)}>
        {modalidadesVisibles.map((m) => (
          <Box key={m.id} sx={{ mb: 2, p: 2, border: '1px solid #e0e0e0', borderRadius: 2 }}>
            <FormControlLabel
              value={m.id}
              control={<Radio />}
              label={
                <Box>
                  <Typography
                    fontWeight={700}
                    color={m.clave === MODALIDAD_INGRESO_REGIONAL ? 'primary' : 'inherit'}
                  >
                    {m.nombre.toUpperCase()}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                    {m.descripcion}
                  </Typography>
                </Box>
              }
            />
          </Box>
        ))}
      </RadioGroup>

      {modalidadesVisibles.some((m) => m.clave === MODALIDAD_INGRESO_REGIONAL) && (
        <Typography variant="body2" color="primary" sx={{ cursor: 'pointer', mb: 2 }}>
          Consulta las generalidades de esta modalidad aquí.
        </Typography>
      )}

      <Box sx={{ mt: 3, display: 'flex', gap: 2, justifyContent: 'center' }}>
        <Button variant="outlined" onClick={onBack} sx={{ px: 4 }}>
          Regresar
        </Button>
        <Button
          variant="contained"
          onClick={handleNext}
          disabled={!selectedId}
          sx={{ bgcolor: '#1a73e8', px: 4 }}
        >
          Siguiente
        </Button>
      </Box>
    </Box>
  );
}
