import { Box, Container, Paper, Stepper, Step, StepLabel, Typography } from '@mui/material';
import { useWizard } from '../hooks/useWizard';
import { WIZARD_STEPS } from '../utils/constants';
import StepUbicacion from '../components/wizard/StepUbicacion';
import StepModalidad from '../components/wizard/StepModalidad';
import StepRegistroDatos from '../components/wizard/StepRegistroDatos';
import StepTerminos from '../components/wizard/StepTerminos';
import StepConfirmacion from '../components/wizard/StepConfirmacion';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';

export default function RegistroWizardPage() {
  const { currentStep, wizardData, next, back } = useWizard(WIZARD_STEPS.length);

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return <StepUbicacion wizardData={wizardData} onNext={next} />;
      case 1:
        return <StepModalidad wizardData={wizardData} onNext={next} onBack={back} />;
      case 2:
        return <StepRegistroDatos wizardData={wizardData} onNext={next} onBack={back} />;
      case 3:
        return <StepTerminos wizardData={wizardData} onNext={next} onBack={back} />;
      case 4:
        return <StepConfirmacion wizardData={wizardData} />;
      default:
        return null;
    }
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header />

      <Container maxWidth="md" sx={{ flex: 1, py: 4 }}>
        <Typography variant="h5" fontWeight={700} textAlign="center" color="primary" gutterBottom>
          Crear cuenta de acceso 2026
        </Typography>

        <Stepper activeStep={currentStep} alternativeLabel sx={{ mb: 4 }}>
          {WIZARD_STEPS.map((step) => (
            <Step key={step.key}>
              <StepLabel>{step.label}</StepLabel>
            </Step>
          ))}
        </Stepper>

        <Paper sx={{ p: 4, minHeight: 400 }}>
          {renderStep()}
        </Paper>
      </Container>

      <Footer />
    </Box>
  );
}
