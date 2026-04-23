import api from './axiosConfig';

// ---- Datos personales del aspirante ----
export const getDatosPersonales = () => api.get('/aspirante/datos-personales');
export const guardarDatosPersonales = (data) => api.put('/aspirante/datos-personales', data);

// ---- Datos de los padres ----
export const getDatosPadres = () => api.get('/aspirante/datos-padres');
export const guardarDatosPadres = (data) => api.put('/aspirante/datos-padres', data);

// ---- Domicilio familiar ----
export const getDomicilio = () => api.get('/aspirante/domicilio');
export const guardarDomicilio = (data) => api.put('/aspirante/domicilio', data);

// ---- Contacto de emergencia ----
export const getContactoEmergencia = () => api.get('/aspirante/contacto-emergencia');
export const guardarContactoEmergencia = (data) => api.put('/aspirante/contacto-emergencia', data);

// ---- Escuela de procedencia ----
export const getEscuelaProcedencia = () => api.get('/aspirante/escuela-procedencia');
export const guardarEscuelaProcedencia = (data) => api.put('/aspirante/escuela-procedencia', data);

// ---- Información cultural y condición funcional ----
export const getInfoCultural = () => api.get('/aspirante/info-cultural');
export const guardarInfoCultural = (data) => api.put('/aspirante/info-cultural', data);

// ---- Información socioeconómica ----
export const getInfoSocioeconomica = () => api.get('/aspirante/info-socioeconomica');
export const guardarInfoSocioeconomica = (data) => api.put('/aspirante/info-socioeconomica', data);

// ---- Confirmación de participación y sede ----
export const getConfirmacionParticipacion = () => api.get('/aspirante/confirmacion');
export const confirmarParticipacion = (data) => api.put('/aspirante/confirmacion', data);
export const cancelarParticipacion = () => api.delete('/aspirante/confirmacion');
export const getSedesDisponibles = (estadoId) =>
  api.get('/aspirante/sedes', { params: { estadoId } });

// ---- Estado general de secciones ----
export const getEstadoSecciones = () => api.get('/aspirante/estado-secciones');

// ---- Catálogos adicionales ----
export const getCodigosPostales = (municipioId) =>
  api.get('/catalogos/codigos-postales', { params: { municipioId } });
export const getColonias = (codigoPostalId) =>
  api.get('/catalogos/colonias', { params: { codigoPostalId } });
export const getPueblosIndigenas = () => api.get('/catalogos/pueblos-indigenas');
export const getTiposSistemaEducativo = () => api.get('/catalogos/tipos-sistema-educativo');
export const getTiposEscuela = () => api.get('/catalogos/tipos-escuela');

// ---- Ficha PDF ----
export const descargarFicha = () =>
  api.get('/aspirante/ficha', { responseType: 'blob' });