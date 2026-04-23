import api from './axiosConfig';

export const registrarAlumno = (data) => api.post('/alumnos', data);

export const getAlumnos = () => api.get('/alumnos');

export const getAlumnoById = (id) => api.get(`/alumnos/${id}`);

export const getAlumnoByCurp = (curp) => api.get(`/alumnos/curp/${curp}`);

export const getAlumnoDatosPersonalesPorUsuario = () => api.get('/alumnos/datos-por-usuario').then(res => {
  console.log('getAlumnosPorUsuario response:', res);
  return res;
});

export const getAlumnoPorUsuario = () => api.get('/alumnos/getAlumnoPorUsuario'); 
