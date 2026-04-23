import { useState, useCallback } from 'react';

/**
 * Hook reutilizable para llamadas API con estados de loading/error.
 * 
 * Uso:
 *   const { loading, error, execute } = useApi();
 *   const data = await execute(() => getDatosPersonales());
 */
export default function useApi() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const execute = useCallback(async (apiCall) => {
    setLoading(true);
    setError(null);
    try {
      const result = await apiCall();
      return result;
    } catch (err) {
      const message = err.response?.data?.message || err.message || 'Error inesperado';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const clearError = useCallback(() => setError(null), []);

  return { loading, error, execute, clearError };
}
