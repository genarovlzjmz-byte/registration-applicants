import { useState, useCallback } from 'react';

/**
 * Hook para manejar el wizard multi-step del registro.
 * Mantiene el estado de todos los pasos y los datos acumulados.
 */
export function useWizard(totalSteps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [wizardData, setWizardData] = useState({});

  const next = useCallback(
    (stepData = {}) => {
      setWizardData((prev) => ({ ...prev, ...stepData }));
      setCurrentStep((prev) => Math.min(prev + 1, totalSteps - 1));
    },
    [totalSteps]
  );

  const back = useCallback(() => {
    setCurrentStep((prev) => Math.max(prev - 1, 0));
  }, []);

  const goTo = useCallback(
    (step) => {
      if (step >= 0 && step < totalSteps) setCurrentStep(step);
    },
    [totalSteps]
  );

  const updateData = useCallback((data) => {
    setWizardData((prev) => ({ ...prev, ...data }));
  }, []);

  const reset = useCallback(() => {
    setCurrentStep(0);
    setWizardData({});
  }, []);

  return {
    currentStep,
    wizardData,
    next,
    back,
    goTo,
    updateData,
    reset,
    isFirst: currentStep === 0,
    isLast: currentStep === totalSteps - 1,
  };
}
