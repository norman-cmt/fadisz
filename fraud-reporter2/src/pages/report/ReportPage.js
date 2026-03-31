import React, {useState} from "react";
import {Box, Stepper, Step, StepLabel} from "@mui/material";

import AppPage from "../../common/AppPage";

import Step1 from "./Step1";
import Step2 from "./Step2";
import Step3 from "./Step3";

function PageContents() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    'Válogasd össze a bizonyítékokat',
    'Mondd el, mi történt',
    'Ha szeretnéd, add meg az adataidat'
  ];

  const goToNextStep = () => {
    setActiveStep(activeStep+1);
  };

  return (
    <Box
      display="flex"
      flexDirection="column"
      alignItems="center"
      justifyContent="normal"
      gap={2}
      height="100%"
    >
      <Stepper activeStep={activeStep} alternativeLabel>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel sx={{fontSize:"30px"}}>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>
      <Box sx={{height:"25px"}}/>
      {activeStep === 0 && <Step1 onStepDone={goToNextStep}/>}
      {activeStep === 1 && <Step2 onStepDone={goToNextStep}/>}
      {activeStep === 2 && <Step3 onStepDone={goToNextStep}/>}
    </Box>
  );
}

export default function ReportPage() {
    return (
        <AppPage title={"Visszaélés-bejelentő"}>
            <PageContents/>
        </AppPage>
    );
}