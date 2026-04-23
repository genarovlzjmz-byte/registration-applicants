import { Box, Typography, Link } from '@mui/material';

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: '#1a3a5c',
        color: 'white',
        py: 3,
        px: 4,
        mt: 'auto',
        textAlign: 'center',
      }}
    >
      <Typography variant="body2" fontWeight={700}>
        DAPyB
      </Typography>
      <Typography variant="body2" sx={{ mt: 1 }}>
        <Link href="https://www.chapingo.mx" color="inherit" underline="hover">
          Universidad Autónoma Chapingo
        </Link>
      </Typography>
      <Typography variant="caption" display="block" sx={{ mt: 1, opacity: 0.8 }}>
        Km. 38.5 Carretera México - Texcoco, Chapingo, Texcoco, Estado de México CP 56230
      </Typography>
      <Typography variant="caption" display="block" sx={{ opacity: 0.8 }}>
        📞 +52 595 21500 &bull; ✉ admonescolar@chapingo.mx
      </Typography>
      <Typography variant="caption" display="block" sx={{ mt: 1, opacity: 0.6 }}>
        SAE - SIANI - Sistema de Registro e Inscripción para Alumnos de Nuevo Ingreso 2026
        &bull; © 2019 - 2026 Todos los derechos reservados.
      </Typography>
    </Box>
  );
}
