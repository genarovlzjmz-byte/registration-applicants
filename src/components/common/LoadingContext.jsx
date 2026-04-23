import { createContext, useContext, useState, useCallback, useEffect, useRef } from 'react';
import { Backdrop, Box, Typography } from '@mui/material';
import { keyframes } from '@mui/system';

const LoadingContext = createContext();

const pulse = keyframes`
  0%, 80%, 100% { transform: scale(0); opacity: 0.5; }
  40% { transform: scale(1); opacity: 1; }
`;

const rotate = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(10px); }
  to   { opacity: 1; transform: translateY(0); }
`;

function LoadingOverlay({ open, message }) {
  return (
    <Backdrop
      open={open}
      sx={{
        zIndex: (theme) => theme.zIndex.modal + 100,
        backgroundColor: 'rgba(10, 20, 40, 0.75)',
        backdropFilter: 'blur(4px)',
        flexDirection: 'column',
        gap: 3,
      }}
    >
      {/* Spinner ring */}
      <Box
        sx={{
          width: 64,
          height: 64,
          borderRadius: '50%',
          border: '4px solid rgba(255,255,255,0.15)',
          borderTopColor: '#42a5f5',
          animation: `${rotate} 0.9s linear infinite`,
        }}
      />

      {/* Bouncing dots */}
      <Box sx={{ display: 'flex', gap: 1 }}>
        {[0, 1, 2].map((i) => (
          <Box
            key={i}
            sx={{
              width: 10,
              height: 10,
              borderRadius: '50%',
              backgroundColor: '#42a5f5',
              animation: `${pulse} 1.4s ease-in-out infinite`,
              animationDelay: `${i * 0.16}s`,
            }}
          />
        ))}
      </Box>

      {/* Message */}
      <Typography
        variant="body1"
        sx={{
          color: '#fff',
          fontWeight: 500,
          letterSpacing: 0.5,
          animation: `${fadeIn} 0.4s ease-out`,
          mt: 1,
          userSelect: 'none',
        }}
      >
        {message}
      </Typography>
    </Backdrop>
  );
}

export function LoadingProvider({ children }) {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState('Cargando...');
  const countRef = useRef(0);

  const showLoading = useCallback((msg = 'Cargando...') => {
    countRef.current += 1;
    setMessage(msg);
    setOpen(true);
  }, []);

  const hideLoading = useCallback(() => {
    countRef.current = Math.max(countRef.current - 1, 0);
    if (countRef.current === 0) {
      setOpen(false);
    }
  }, []);

  // Escuchar eventos globales de loading (disparados por axios interceptors)
  useEffect(() => {
    const handleStart = (e) => showLoading(e.detail || 'Cargando...');
    const handleEnd = () => hideLoading();

    window.addEventListener('loading-start', handleStart);
    window.addEventListener('loading-end', handleEnd);
    return () => {
      window.removeEventListener('loading-start', handleStart);
      window.removeEventListener('loading-end', handleEnd);
    };
  }, [showLoading, hideLoading]);

  return (
    <LoadingContext.Provider value={{ showLoading, hideLoading }}>
      {children}
      <LoadingOverlay open={open} message={message} />
    </LoadingContext.Provider>
  );
}

export const useLoading = () => useContext(LoadingContext);
