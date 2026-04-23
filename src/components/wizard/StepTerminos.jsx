import { useState } from 'react';
import {
  Box, Typography, Paper, Checkbox, FormControlLabel, Button, Link,
} from '@mui/material';

export default function StepTerminos({ wizardData, onNext, onBack }) {
  const [aceptaTerminos, setAceptaTerminos] = useState(false);

  const nombre = `${wizardData.nombre || ''} ${wizardData.apellidoPaterno || ''} ${wizardData.apellidoMaterno || ''}`.trim();

  return (
    <Box sx={{ maxWidth: 800, mx: 'auto' }}>
      <Paper sx={{ p: 4 }}>
        <Typography variant="h6" fontWeight={700} color="primary" gutterBottom>
          TÉRMINOS Y CONDICIONES
        </Typography>

        <Typography variant="body1" color="primary" sx={{ mb: 3 }}>
          ¡Hola, {nombre.toUpperCase()}!
        </Typography>

        <Box sx={{ maxHeight: 400, overflow: 'auto', pr: 2 }}>
          <Typography variant="body2" paragraph>
            El proceso se desarrolla conforme al marco normativo universitario aplicable,
            integrado por la Ley que crea la Universidad Autónoma Chapingo, el Estatuto
            Universitario y las disposiciones institucionales que regulan los procedimientos
            académicos y administrativos del ingreso, las cuales constituyen los términos y
            condiciones obligatorios para las y los aspirantes que participen en el proceso de admisión.
          </Typography>

          <Typography variant="body2" paragraph>
            La participación en el proceso de admisión implica la aceptación expresa y sin reservas
            de los términos y condiciones establecidos por la Universidad, incluyendo, los mecanismos
            de evaluación, los procedimientos de preselección, los requisitos de inscripción y las
            disposiciones relativas a la verificación de información y documentación.
          </Typography>

          <Typography variant="body2" paragraph>
            La preselección de aspirantes se realiza mediante concurso, considerando el resultado del
            examen de admisión y criterios de equidad social, preferentemente de personas provenientes
            del medio rural, de zonas de alta y muy alta marginación, de pueblos originarios y
            afromexicanos, así como de quienes acrediten condiciones socioeconómicas desfavorables,
            en congruencia con los fines y principios institucionales.
          </Typography>

          <Typography variant="body2" paragraph>
            Una vez concluido el registro, la elección del tipo de examen a presentar y de la sede
            de aplicación tendrá carácter definitivo, por lo que no procederán cambios, modificaciones
            o sustituciones en ninguna circunstancia.
          </Typography>

          <Typography variant="body2" fontWeight={700} paragraph>
            Manifiesto haber leído detenidamente los términos y condiciones, y acepto que el Proceso
            de Admisión 2026 en el que participo se encuentra sujeto a la normatividad universitaria
            vigente. Asimismo, declaro haber leído y aceptado el Aviso de Privacidad de la Universidad.
          </Typography>

          <Typography variant="body2" fontWeight={700}>
            Me comprometo a cumplir y acatar las disposiciones establecidas para cada una de las etapas
            que integran el proceso; en caso de incumplimiento, acepto la cancelación de mi participación
            en el momento en que este se detecte.
          </Typography>
        </Box>

        <Box sx={{ mt: 3, textAlign: 'center' }}>
          <FormControlLabel
            control={
              <Checkbox
                checked={aceptaTerminos}
                onChange={(e) => setAceptaTerminos(e.target.checked)}
              />
            }
            label={
              <Link href="#" underline="hover">Aviso de privacidad</Link>
            }
          />
        </Box>

        <Box sx={{ mt: 3, textAlign: 'center' }}>
          <Button
            variant="contained"
            onClick={() => onNext({ aceptaTerminos: true })}
            disabled={!aceptaTerminos}
            sx={{ bgcolor: '#2e7d32', px: 5, fontWeight: 700 }}
          >
            SÍ, ACEPTO
          </Button>
        </Box>
      </Paper>
    </Box>
  );
}
