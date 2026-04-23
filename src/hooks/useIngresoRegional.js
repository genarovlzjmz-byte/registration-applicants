import { useState, useEffect, useCallback } from 'react';
import { validarIngresoRegional } from '../api/catalogoApi';

/**
 * Hook para validar dinámicamente la elegibilidad de ingreso regional.
 * Se invoca cada vez que cambian estado o municipio.
 */
export function useIngresoRegional(estadoId, municipioId) {
  const [elegible, setElegible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const validar = useCallback(async () => {
    if (!estadoId || !municipioId) {
      setElegible(false);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const { data } = await validarIngresoRegional(estadoId, municipioId);
      setElegible(data.data?.elegible ?? false);
    } catch (err) {
      setError('Error al validar elegibilidad regional');
      setElegible(false);
    } finally {
      setLoading(false);
    }
  }, [estadoId, municipioId]);

  useEffect(() => {
    validar();
  }, [validar]);

  return { elegible, loading, error };
}
