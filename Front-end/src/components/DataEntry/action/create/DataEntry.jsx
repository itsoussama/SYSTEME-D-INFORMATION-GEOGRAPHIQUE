import React, { createContext, useState } from "react";
import Header from "../../../Layout/Header";
import "./../../DataEntry.css";
import ProgressForm from "./ProgressForm";
import OverallFrom from './FormSteps';
// import Test from "../../test";

export const realTimeStep = createContext({ currentStep: 0, stepsNumber: 0, setCurrentStep: () => { }, setStepsNumber: () => { } })
export default function DataEntry() {

  const [currentStep, setCurrentStep] = useState(0);
  const [stepsNumber, setStepsNumber] = useState(0);
  let value = { currentStep, setCurrentStep, stepsNumber, setStepsNumber };
  return (
    <>
      <Header page='Secteur Education / Ajoute' />
      <div className='section grid'>
        <realTimeStep.Provider value={value}>
          <ProgressForm />
          <OverallFrom />
        </realTimeStep.Provider>
      </div>
      {/* <Test /> */}
    </>
  );
}
