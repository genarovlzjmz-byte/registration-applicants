import api from './axiosConfig';

export const getEstados = () => api.get('/catalogos/estados');

export const getMunicipios = (estadoId) =>
  api.get('/catalogos/municipios', { params: { estadoId } });

export const getLocalidades = (municipioId) =>
  api.get('/catalogos/localidades', { params: { municipioId } });

export const getModalidades = () => api.get('/catalogos/modalidades');

export const validarIngresoRegional = (estadoId, municipioId) =>
  api.get('/ingreso-regional/valida', { params: { estadoId, municipioId } });

export const autocompleteCodigoPostal = (codigo) =>
  api.get('/catalogos/codigo-postal/autocomplete', { params: { codigo } });
