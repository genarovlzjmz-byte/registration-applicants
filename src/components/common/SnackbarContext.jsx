import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { Snackbar, Alert } from '@mui/material';

const SnackbarContext = createContext();

export function SnackbarProvider({ children }) {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [severity, setSeverity] = useState('info'); // success, error, warning, info

  const showMessage = useCallback((msg, sev = 'info') => {
    setMessage(msg);
    setSeverity(sev);
    setOpen(true);
  }, []);

  // Escuchar errores globales de API
  useEffect(() => {
    const handleApiError = (event) => {
      showMessage(event.detail, 'error');
    };
    window.addEventListener('api-error', handleApiError);
    return () => window.removeEventListener('api-error', handleApiError);
  }, [showMessage]);

  const showSuccess = useCallback((msg) => showMessage(msg, 'success'), [showMessage]);
  const showError = useCallback((msg) => showMessage(msg, 'error'), [showMessage]);
  const showWarning = useCallback((msg) => showMessage(msg, 'warning'), [showMessage]);

  return (
    <SnackbarContext.Provider value={{ showMessage, showSuccess, showError, showWarning }}>
      {children}
      <Snackbar
        open={open}
        autoHideDuration={4000}
        onClose={() => setOpen(false)}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert onClose={() => setOpen(false)} severity={severity} variant="filled" sx={{ width: '100%' }}>
          {message}
        </Alert>
      </Snackbar>
    </SnackbarContext.Provider>
  );
}

export const useSnackbar = () => useContext(SnackbarContext);
