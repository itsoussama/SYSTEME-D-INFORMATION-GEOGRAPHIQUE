import React, { createContext, useState } from "react";
import Header from "../../../Layout/Header";
import "./../../DataEntry.css";
import ProgressForm from "./ProgressForm";
import EduUpdate from "./FormSteps";

export const realTimeStep = createContext({
  currentStep: 0,
  stepsNumber: 0,
  setCurrentStep: () => { },
  setStepsNumber: () => { },
});
export default function DataUpdate() {
  const [currentStep, setCurrentStep] = useState(0);
  const [stepsNumber, setStepsNumber] = useState(0);
  let value = { currentStep, setCurrentStep, stepsNumber, setStepsNumber };
  return (
    <>
      <Header page='Secteur Education / mise à jour' />
      <div className='section grid'>
        <realTimeStep.Provider value={value}>
          <ProgressForm />
          <EduUpdate />
        </realTimeStep.Provider>
      </div>
      {/* <Test /> */}
    </>
  );
}
