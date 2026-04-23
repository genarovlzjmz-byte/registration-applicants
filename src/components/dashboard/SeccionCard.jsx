import { Box, Typography } from '@mui/material';
import { CheckCircle, Cancel, Warning, LocationOn } from '@mui/icons-material';

const STATUS_CONFIG = {
  COMPLETADO: { color: '#e8f5e9', border: '#4caf50', icon: CheckCircle, iconColor: '#4caf50' },
  PENDIENTE: { color: '#ffebee', border: '#ef5350', icon: Cancel, iconColor: '#ef5350' },
  PARCIAL: { color: '#fff3e0', border: '#ff9800', icon: Warning, iconColor: '#ff9800' },
  CONFIRMACION: { color: '#fce4ec', border: '#e91e63', icon: LocationOn, iconColor: '#e91e63' },
};

export default function SeccionCard({ titulo, estatus = 'PENDIENTE', onClick }) {
  const config = STATUS_CONFIG[estatus] || STATUS_CONFIG.PENDIENTE;
  const IconComponent = config.icon;

  return (
    <Box
      onClick={onClick}
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 2,
        p: 2,
        mb: 1.5,
        bgcolor: config.color,
        border: `1px solid ${config.border}`,
        borderRadius: 2,
        cursor: 'pointer',
        transition: 'all 0.2s',
        '&:hover': { boxShadow: 2, transform: 'translateX(4px)' },
      }}
    >
      <IconComponent sx={{ color: config.iconColor, fontSize: 28 }} />
      <Typography fontWeight={500} sx={{ flex: 1 }}>
        {titulo}
      </Typography>
    </Box>
  );
}
