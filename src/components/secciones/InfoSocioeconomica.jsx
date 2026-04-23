import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import {
  Typography, Box, List, ListItem, ListItemIcon, ListItemText, Chip, Grid,
  TextField, FormControl, InputLabel, Select, MenuItem, FormGroup, FormControlLabel,
  Checkbox, Alert,
} from '@mui/material';
import SeccionLayout from '../dashboard/SeccionLayout';
import { getInfoSocioeconomica, guardarInfoSocioeconomica } from '../../api/aspiranteApi';

function Seccion1({ register, watch }) {
  return (
    <Grid container spacing={2}>
      <Grid item xs={12}><Typography variant="subtitle1" fontWeight={700}>1. Información escolar</Typography></Grid>
      <Grid item xs={12} sm={4}>
        <TextField fullWidth label="Promedio general" type="number" {...register('promedioGeneral')}
          inputProps={{ step: 0.01, min: 0, max: 10 }} value={watch('promedioGeneral') || ''} />
      </Grid>
      <Grid item xs={12} sm={4}>
        <FormControl fullWidth>
          <InputLabel>¿Cuentas con beca?</InputLabel>
          <Select label="¿Cuentas con beca?" {...register('becaEscolar')} value={watch('becaEscolar') || ''}>
            <MenuItem value="">Seleccione...</MenuItem>
            <MenuItem value="SI">Sí</MenuItem>
            <MenuItem value="NO">No</MenuItem>
          </Select>
        </FormControl>
      </Grid>
      <Grid item xs={12} sm={4}>
        <TextField fullWidth label="Tipo de beca" {...register('tipoBeca')} disabled={watch('becaEscolar') !== 'SI'} value={watch('tipoBeca') || ''} />
      </Grid>
    </Grid>
  );
}

function Seccion2({ register, watch }) {
  return (
    <Grid container spacing={2}>
      <Grid item xs={12}><Typography variant="subtitle1" fontWeight={700}>2. Responsable económico familiar</Typography></Grid>
      <Grid item xs={12} sm={4}>
        <FormControl fullWidth>
          <InputLabel>Parentesco</InputLabel>
          <Select label="Parentesco" {...register('respParentesco')} value={watch('respParentesco') || ''}>
            <MenuItem value="">Seleccione...</MenuItem>
            {['Padre','Madre','Tutor','Abuelo(a)','Hermano(a)','Otro'].map(o => <MenuItem key={o} value={o}>{o}</MenuItem>)}
          </Select>
        </FormControl>
      </Grid>
      <Grid item xs={12} sm={8}><TextField fullWidth label="Nombre completo" {...register('respNombre')} value={watch('respNombre') || ''} /></Grid>
      <Grid item xs={12} sm={4}><TextField fullWidth label="Ocupación" {...register('respOcupacion')} value={watch('respOcupacion') || ''} /></Grid>
      <Grid item xs={12} sm={4}>
        <TextField fullWidth label="Ingreso mensual" type="number" {...register('respIngresoMensual')} inputProps={{ step: 0.01 }} value={watch('respIngresoMensual') || ''} />
      </Grid>
      <Grid item xs={12} sm={4}>
        <FormControl fullWidth>
          <InputLabel>Escolaridad</InputLabel>
          <Select label="Escolaridad" {...register('respEscolaridad')} value={watch('respEscolaridad') || ''}>
            <MenuItem value="">Seleccione...</MenuItem>
            {['Sin estudios','Primaria','Secundaria','Preparatoria','Licenciatura','Posgrado'].map(o => <MenuItem key={o} value={o}>{o}</MenuItem>)}
          </Select>
        </FormControl>
      </Grid>
    </Grid>
  );
}

function Seccion3({ register, watch }) {
  return (
    <Grid container spacing={2}>
      <Grid item xs={12}><Typography variant="subtitle1" fontWeight={700}>3. Pareja del responsable económico</Typography></Grid>
      <Grid item xs={12} sm={4}><TextField fullWidth label="Ocupación" {...register('parejaOcupacion')} value={watch('parejaOcupacion') || ''} /></Grid>
      <Grid item xs={12} sm={4}>
        <TextField fullWidth label="Ingreso mensual" type="number" {...register('parejaIngresoMensual')} inputProps={{ step: 0.01 }} value={watch('parejaIngresoMensual') || ''} />
      </Grid>
      <Grid item xs={12} sm={4}>
        <FormControl fullWidth>
          <InputLabel>Escolaridad</InputLabel>
          <Select label="Escolaridad" {...register('parejaEscolaridad')} value={watch('parejaEscolaridad') || ''}>
            <MenuItem value="">Seleccione...</MenuItem>
            {['Sin estudios','Primaria','Secundaria','Preparatoria','Licenciatura','Posgrado'].map(o => <MenuItem key={o} value={o}>{o}</MenuItem>)}
          </Select>
        </FormControl>
      </Grid>
    </Grid>
  );
}

function Seccion4({ register, watch }) {
  return (
    <Grid container spacing={2}>
      <Grid item xs={12}><Typography variant="subtitle1" fontWeight={700}>4. Otros ingresos</Typography></Grid>
      <Grid item xs={12} sm={6}>
        <TextField fullWidth label="Monto mensual" type="number" {...register('otrosIngresosMonto')} inputProps={{ step: 0.01 }} value={watch('otrosIngresosMonto') || ''} />
      </Grid>
      <Grid item xs={12} sm={6}>
        <TextField fullWidth label="Fuente" {...register('otrosIngresosFuente')} helperText="Ej: Renta, negocio, remesas" value={watch('otrosIngresosFuente') || ''} />
      </Grid>
    </Grid>
  );
}

function Seccion5({ register, watch }) {
  return (
    <Grid container spacing={2}>
      <Grid item xs={12}><Typography variant="subtitle1" fontWeight={700}>5. Información de la vivienda</Typography></Grid>
      <Grid item xs={12} sm={4}>
        <FormControl fullWidth><InputLabel>Tipo</InputLabel>
          <Select label="Tipo" {...register('viviendaTipo')} value={watch('viviendaTipo') || ''}>
            <MenuItem value="">Seleccione...</MenuItem>
            {['Casa independiente','Departamento','Cuarto de vecindad','Otro'].map(o => <MenuItem key={o} value={o}>{o}</MenuItem>)}
          </Select>
        </FormControl>
      </Grid>
      <Grid item xs={12} sm={4}>
        <FormControl fullWidth><InputLabel>Propiedad</InputLabel>
          <Select label="Propiedad" {...register('viviendaPropiedad')} value={watch('viviendaPropiedad') || ''}>
            <MenuItem value="">Seleccione...</MenuItem>
            {['Propia','Rentada','Prestada','Otra situación'].map(o => <MenuItem key={o} value={o}>{o}</MenuItem>)}
          </Select>
        </FormControl>
      </Grid>
      <Grid item xs={12} sm={4} />
      <Grid item xs={12} sm={4}>
        <FormControl fullWidth><InputLabel>Material paredes</InputLabel>
          <Select label="Material paredes" {...register('viviendaMaterialParedes')} value={watch('viviendaMaterialParedes') || ''}>
            <MenuItem value="">Seleccione...</MenuItem>
            {['Block/Tabique/Ladrillo','Adobe','Madera','Lámina','Otro'].map(o => <MenuItem key={o} value={o}>{o}</MenuItem>)}
          </Select>
        </FormControl>
      </Grid>
      <Grid item xs={12} sm={4}>
        <FormControl fullWidth><InputLabel>Material techo</InputLabel>
          <Select label="Material techo" {...register('viviendaMaterialTecho')} value={watch('viviendaMaterialTecho') || ''}>
            <MenuItem value="">Seleccione...</MenuItem>
            {['Losa de concreto','Lámina metálica','Lámina asbesto','Teja','Otro'].map(o => <MenuItem key={o} value={o}>{o}</MenuItem>)}
          </Select>
        </FormControl>
      </Grid>
      <Grid item xs={12} sm={4}>
        <FormControl fullWidth><InputLabel>Material piso</InputLabel>
          <Select label="Material piso" {...register('viviendaMaterialPiso')} value={watch('viviendaMaterialPiso') || ''}>
            <MenuItem value="">Seleccione...</MenuItem>
            {['Firme de cemento','Mosaico/Loseta','Madera','Tierra','Otro'].map(o => <MenuItem key={o} value={o}>{o}</MenuItem>)}
          </Select>
        </FormControl>
      </Grid>
      <Grid item xs={12} sm={6}>
        <TextField fullWidth label="Núm. cuartos (sin baño ni cocina)" type="number" {...register('viviendaNumCuartos')} value={watch('viviendaNumCuartos') || ''} />
      </Grid>
      <Grid item xs={12} sm={6}>
        <TextField fullWidth label="Personas que habitan la vivienda" type="number" {...register('viviendaNumPersonas')} value={watch('viviendaNumPersonas') || ''} />
      </Grid>
    </Grid>
  );
}

function Seccion6({ register }) {
  const servicios = [
    { name: 'tieneAguaPotable', label: 'Agua potable' },
    { name: 'tieneEnergiaElectrica', label: 'Energía eléctrica' },
    { name: 'tieneDrenaje', label: 'Drenaje' },
    { name: 'tieneInternet', label: 'Internet' },
    { name: 'tieneVehiculo', label: 'Vehículo' },
    { name: 'tieneComputadora', label: 'Computadora' },
    { name: 'tieneTelefono', label: 'Teléfono' },
  ];
  return (
    <Grid container spacing={2}>
      <Grid item xs={12}><Typography variant="subtitle1" fontWeight={700}>6. Bienes y servicios</Typography></Grid>
      <Grid item xs={12}>
        <Typography variant="body2" gutterBottom>Selecciona los bienes y servicios con que cuenta tu vivienda:</Typography>
        <FormGroup>
          {servicios.map(s => <FormControlLabel key={s.name} control={<Checkbox {...register(s.name)} />} label={s.label} />)}
        </FormGroup>
      </Grid>
    </Grid>
  );
}

// ======================== COMPONENTE PRINCIPAL ========================
const SUBS = [
  { num: 1, label: 'Información escolar.', component: Seccion1 },
  { num: 2, label: 'Responsable económico familiar.', component: Seccion2 },
  { num: 3, label: 'Pareja del responsable económico familiar.', component: Seccion3 },
  { num: 4, label: 'Otros ingresos.', component: Seccion4 },
  { num: 5, label: 'Información de la vivienda familiar.', component: Seccion5 },
  { num: 6, label: 'Bienes y servicios de la vivienda familiar.', component: Seccion6 },
];

export default function InfoSocioeconomica({ onBack }) {
  const [subSeccion, setSubSeccion] = useState(null);
  const [saving, setSaving] = useState(false);
  const [completadas, setCompletadas] = useState({});
  const { register, watch, setValue, getValues } = useForm();

  useEffect(() => {
    getInfoSocioeconomica().then(({ data }) => {
      if (data.data) {
        Object.entries(data.data).forEach(([k, v]) => setValue(k, v));
        setCompletadas({
          1: data.data.seccion1Completa, 2: data.data.seccion2Completa,
          3: data.data.seccion3Completa, 4: data.data.seccion4Completa,
          5: data.data.seccion5Completa, 6: data.data.seccion6Completa,
        });
      }
    }).catch(() => {});
  }, [setValue]);

  const guardarSub = async (num) => {
    setSaving(true);
    try {
      const allData = getValues();
      allData[`seccion${num}Completa`] = true;
      await guardarInfoSocioeconomica(allData);
      setCompletadas(prev => ({ ...prev, [num]: true }));
      setSubSeccion(null);
    } catch (err) {
      alert(err.response?.data?.message || 'Error al guardar');
    } finally { setSaving(false); }
  };

  if (subSeccion !== null) {
    const sub = SUBS.find(s => s.num === subSeccion);
    const SubComp = sub.component;
    return (
      <SeccionLayout titulo="Información socioeconómica" onBack={() => setSubSeccion(null)}
        onSave={() => guardarSub(subSeccion)} saving={saving}>
        <Alert severity="info" sx={{ mb: 2 }}>
          Una vez guardada, <strong>ya no podrá ser modificada</strong>.
        </Alert>
        <SubComp register={register} watch={watch} />
      </SeccionLayout>
    );
  }

  return (
    <SeccionLayout titulo="Información socioeconómica" onBack={onBack} showSave={false}>
      <Typography variant="h6" fontWeight={700} textAlign="center" gutterBottom>INSTRUCCIONES</Typography>
      <Box component="ul" sx={{ pl: 3, mb: 3 }}>
        <li><Typography variant="body2">Lee el cuestionario completo y recaba la información correspondiente.</Typography></li>
        <li><Typography variant="body2">Contesta fielmente tu situación socioeconómica familiar.</Typography></li>
        <li><Typography variant="body2">Resuélvelo en compañía de tus padres o responsable económico.</Typography></li>
        <li><Typography variant="body2">Cada sección debe ser terminada para guardar tus respuestas.</Typography></li>
        <li><Typography variant="body2" fontWeight={700}>Una vez GUARDADA la información, ya no podrá ser modificada.</Typography></li>
        <li><Typography variant="body2">DUDAS: tel. 595 952 1556 o 595 952 1500 Ext. 6247.</Typography></li>
      </Box>
      <Box sx={{ bgcolor: '#fff8e1', p: 3, borderRadius: 2, maxWidth: 500, mx: 'auto' }}>
        <List>
          {SUBS.map(({ num, label }) => (
            <ListItem key={num} onClick={() => setSubSeccion(num)}
              sx={{ cursor: 'pointer', '&:hover': { bgcolor: '#f5f5f5' }, borderRadius: 1 }}>
              <ListItemIcon sx={{ minWidth: 40 }}>
                <Chip label={num} size="small" sx={{ bgcolor: completadas[num] ? '#4caf50' : '#ff9800', color: 'white', fontWeight: 700 }} />
              </ListItemIcon>
              <ListItemText primary={label} primaryTypographyProps={{ fontWeight: 600, color: '#1565c0' }} />
            </ListItem>
          ))}
        </List>
      </Box>
    </SeccionLayout>
  );
}
