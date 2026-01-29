import { Step, StepLabel, Stepper, useTheme } from "@mui/material";
import React from "react";
import CircleIcon from "@mui/icons-material/Circle";
import { StepIconProps } from "@mui/material/StepIcon";

const CustomStepIcon = ({ active, completed }: StepIconProps) => {
  return (
    <CircleIcon
      sx={{
        color: "#0E918C",
        padding: "3px",
        borderRadius: "50%",
        border: "1px solid #0E918C",
        width: "16px",
        height: "16px",
        ...(active && { backgroundColor: "#0E918C", color: "#fff" }),
        ...(completed && { opacity: 0.6 }),
      }}
    />
  );
};

const StepperComponent = ({ mappingData, activeStep, height }: any) => {
  const theme = useTheme();

  return (
    <Stepper
      activeStep={activeStep}
      orientation="vertical"
      sx={{
        ".MuiStepLabel-label.Mui-completed": {
          color: theme.palette.grey[600],
          fontSize: "18px",
          fontWeight: 400,
        },
        ".MuiStepConnector-root": {
          top: 0,
          marginLeft: "8px",
        },
        ".MuiStepConnector-line": {
          height: height,
        },
        ".MuiSvgIcon-root": {
          marginY: "-3px",
        },
      }}
    >
      {mappingData.map((step: any) => (
        <Step key={step.title}>
          <StepLabel StepIconComponent={CustomStepIcon}>{step.title}</StepLabel>
        </Step>
      ))}
    </Stepper>
  );
};

export default StepperComponent;
