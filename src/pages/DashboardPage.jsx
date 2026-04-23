import { useState, useEffect } from 'react';
import {
  Box, Container, Typography, Paper, Button, Dialog, DialogContent, DialogActions,
  List, ListItem, ListItemIcon, ListItemText, Divider,
} from '@mui/material';
import {
  CheckCircle, Description, Logout, PrivacyTip, Gavel, School, PictureAsPdf,
} from '@mui/icons-material';
import { useAuth } from '../auth/AuthContext';
import { useNavigate } from 'react-router-dom';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import SeccionCard from '../components/dashboard/SeccionCard';
import { getEstadoSecciones, descargarFicha } from '../api/aspiranteApi';

// Secciones
import DatosPersonales from '../components/secciones/DatosPersonales';
import DatosPadres from '../components/secciones/DatosPadres';
import DomicilioFamiliar from '../components/secciones/DomicilioFamiliar';
import ContactoEmergencia from '../components/secciones/ContactoEmergencia';
import EscuelaProcedencia from '../components/secciones/EscuelaProcedencia';
import InfoCultural from '../components/secciones/InfoCultural';
import InfoSocioeconomica from '../components/secciones/InfoSocioeconomica';
import ConfirmacionParticipacion from '../components/secciones/ConfirmacionParticipacion';

const SECCIONES = [
  { key: 'datosPersonales', titulo: 'Datos personales del aspirante', component: DatosPersonales },
  { key: 'datosPadres', titulo: 'Datos de los padres', component: DatosPadres },
  { key: 'domicilio', titulo: 'Domicilio familiar', component: DomicilioFamiliar },
  { key: 'contactoEmergencia', titulo: 'Contacto de emergencia', component: ContactoEmergencia },
  { key: 'escuelaProcedencia', titulo: 'Escuela de procedencia', component: EscuelaProcedencia },
  { key: 'infoCultural', titulo: 'Información cultural y de condición funcional', component: InfoCultural },
  { key: 'infoSocioeconomica', titulo: 'Información socioeconómica', component: InfoSocioeconomica },
  { key: 'confirmacion', titulo: 'Confirmación de participación y Selección de sede del examen', component: ConfirmacionParticipacion },
];

const DOCUMENTOS = [
  { label: 'Guía de estudio para licenciatura por Ingreso Regional', icon: <Description color="primary" /> },
  { label: 'Aviso de privacidad', icon: <PrivacyTip color="primary" /> },
  { label: 'Reglamento del Proceso de Admisión', icon: <Gavel color="primary" /> },
  { label: 'Reglamento Académico de Alumnos', icon: <School color="primary" /> },
];

export default function DashboardPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [seccionActiva, setSeccionActiva] = useState(null);
  const [estadoSecciones, setEstadoSecciones] = useState({});
  const [showCompletadoDialog, setShowCompletadoDialog] = useState(false);
  const [registroCompleto, setRegistroCompleto] = useState(false);

  useEffect(() => { cargarEstados(); }, []);

  const cargarEstados = async () => {
    try {
      const { data } = await getEstadoSecciones();
      setEstadoSecciones(data.data || {});
      const todas = SECCIONES.every((s) => data.data?.[s.key] === 'COMPLETADO');
      setRegistroCompleto(todas);
      if (todas) setShowCompletadoDialog(true);
    } catch { /* defaults a PENDIENTE */ }
  };

  const handleBack = () => { setSeccionActiva(null); cargarEstados(); };

  const handleLogout = () => { logout(); navigate('/login'); };

  const handleDescargarFicha = async () => {
    try {
      const response = await descargarFicha();
      const blob = new Blob([response.data], { type: 'application/pdf' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'ficha-examen-chapingo.pdf';
      link.click();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      alert('Error al descargar la ficha. Completa todas las secciones primero.');
    }
  };

  // Renderizar sección activa
  if (seccionActiva !== null) {
    const seccion = SECCIONES[seccionActiva];
    const SeccionComponent = seccion.component;
    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Header />
        <Container maxWidth="md" sx={{ flex: 1, py: 3 }}>
          <SeccionComponent onBack={handleBack} />
        </Container>
        <Footer />
      </Box>
    );
  }

  // Menú principal
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header />
      <Container maxWidth="md" sx={{ flex: 1, py: 3 }}>
        <Paper sx={{ p: 4 }}>
          <Typography variant="h5" fontWeight={700} gutterBottom>Bienvenido</Typography>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            Para que puedas obtener tu ficha:
          </Typography>
          <Box component="ul" sx={{ mb: 3, pl: 2 }}>
            <li><Typography variant="body2">Debes llenar las secciones que a continuación se enlistan.</Typography></li>
            <li><Typography variant="body2">Las secciones que estén registradas correctamente, cambiarán a color verde.</Typography></li>
          </Box>

          {SECCIONES.map((seccion, index) => (
            <SeccionCard
              key={seccion.key}
              titulo={seccion.titulo}
              estatus={estadoSecciones[seccion.key] || (seccion.key === 'confirmacion' ? 'CONFIRMACION' : 'PENDIENTE')}
              onClick={() => setSeccionActiva(index)}
            />
          ))}

          <Divider sx={{ my: 3 }} />

          <List>
            {DOCUMENTOS.map((doc) => (
              <ListItem key={doc.label} sx={{ cursor: 'pointer', '&:hover': { bgcolor: '#f5f5f5' } }}>
                <ListItemIcon>{doc.icon}</ListItemIcon>
                <ListItemText primary={doc.label} primaryTypographyProps={{ color: 'primary', fontWeight: 500 }} />
              </ListItem>
            ))}
          </List>

          <Divider sx={{ my: 2 }} />

          {/* Botón descargar ficha (solo si registro completo) */}
          {registroCompleto && (
            <Button
              variant="contained" color="success" fullWidth
              startIcon={<PictureAsPdf />}
              onClick={handleDescargarFicha}
              sx={{ mb: 2, py: 1.5 }}
            >
              Descargar Ficha de Examen (PDF)
            </Button>
          )}

          <ListItem sx={{ cursor: 'pointer', '&:hover': { bgcolor: '#ffebee' } }} onClick={handleLogout}>
            <ListItemIcon><Logout color="error" /></ListItemIcon>
            <ListItemText primary="Cerrar sesión" primaryTypographyProps={{ color: 'error', fontWeight: 500 }} />
          </ListItem>
        </Paper>
      </Container>

      {/* Dialog: Registro completado */}
      <Dialog open={showCompletadoDialog} onClose={() => setShowCompletadoDialog(false)} maxWidth="sm">
        <DialogContent sx={{ textAlign: 'center', pt: 4 }}>
          <CheckCircle sx={{ fontSize: 64, color: '#4caf50', mb: 2 }} />
          <Typography variant="h6" fontWeight={700} gutterBottom>
            Has completado satisfactoriamente tu registro.
          </Typography>
          <Box sx={{ textAlign: 'left', mt: 2 }}>
            <Typography variant="body2" fontWeight={700}>Recuerda:</Typography>
            <Typography variant="body2">a. Imprime tu ficha.</Typography>
            <Typography variant="body2">b. Coloca fotografías tamaño infantil a blanco/negro o color, (tamaño 2.5 cm x 3 cm) y fírmala con tinta azul.</Typography>
            <Typography variant="body2">c. Guárdala en un lugar seguro.</Typography>
            <Typography variant="body2">d. Preséntala el día del examen acompañada de una identificación oficial vigente.</Typography>
          </Box>
          <Typography variant="body1" fontWeight={700} fontStyle="italic" sx={{ mt: 3, color: '#1565c0' }}>
            "Esfuerzo, perseverancia y determinación, te llevarán a Chapingo. ¡Mucho éxito!"
          </Typography>
        </DialogContent>
        <DialogActions sx={{ justifyContent: 'center', pb: 3 }}>
          <Button variant="contained" onClick={() => setShowCompletadoDialog(false)}>OK</Button>
        </DialogActions>
      </Dialog>

      <Footer />
    </Box>
  );
}
