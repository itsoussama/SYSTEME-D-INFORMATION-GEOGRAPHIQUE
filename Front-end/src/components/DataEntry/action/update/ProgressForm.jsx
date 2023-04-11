import { faCheck } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useContext, useEffect, useState } from "react";
import { realTimeStep } from "./DataEntry";
import "./DataEntry.css";

export default function ProgressForm() {

  let {currentStep, stepsNumber, setStepsNumber} = useContext(realTimeStep)

  // an object that define steps
  const [steps, setSteps] = useState([
    { step: 1, label: "Localiser l’etablissement", formFilled: false },
    {
      step: 2,
      label: "Remplire les donner d’etablissement",
      formFilled: false,
    },
    {
      step: 3,
      label: "Choisir les service d’etablissement",
      formFilled: false,
    },
    {
      step: 4,
      label: "Choisir le catégorie et Type d’etablissement",
      formFilled: false,
    },
    {
      step: 5,
      label: "Choisir le catégorie et Type d’etablissement",
      formFilled: false,
    },
  ]);

  // check if the current form for a specifique step is all filled
// and if back to previous step update it to not filled
  useEffect(() => {
    // asign updated state to a variable
          const stepUpdate = steps.map((prevStep) => {
            if (prevStep.step <= currentStep) {
              return { ...prevStep, formFilled: true };
            } else {
                return { ...prevStep, formFilled: false };
            }
          });
          
    setSteps(stepUpdate);
    // update numbers of steps that existes in the form in context hook
    setStepsNumber(stepsNumber => stepsNumber = steps.length)
  }, [currentStep])
  
  return (
    <>

        <div className='container h-full w-min bg-fieldDrab-50 py-12 px-16'>
          <div className='grid h-full grid-flow-row gap-2'>
            {/* <div className='w-5 h-5 bg-fieldDrab-500 rounded-full'></div>
                      <div className='w-5 h-5 bg-fieldDrab-200 rounded-full'></div> */}
            <div className='flex w-min flex-col gap-2'>
              {steps.map((step, i) => (
                <React.Fragment key={i}>
                  <div id={crypto.randomUUID()} key={i} className='flex w-full items-center gap-4'>
                    <div
                      className={`h-6 w-6 flex items-center justify-center ${
                        i <= currentStep
                          ? "bg-fieldDrab-500"
                          : "bg-fieldDrab-200"
                      }  rounded-full transition-all ${
                        i > currentStep ? "" : "delay-[400ms]"
                                  }`}
                                 
                    >{ i <= currentStep - 1?<FontAwesomeIcon icon={faCheck} size="sm" color="white" />: null}</div> 
                    <span
                      className={`${
                        i <= currentStep
                          ? "text-fieldDrab-700"
                          : "text-fieldDrab-400"
                      } ease place-content-start transition-all ${
                        i > step ? "" : "delay-200"
                      } text-sm h-15 w-52 flex-1`}
                    >
                      {step.label}
                    </span>
                  </div>
                  {/* remove the last line for the step for the UI */}
                  {i < steps.length - 1 ? (
                    <>
                      <div key={crypto.randomUUID()} className='relative h-full translate-x-2.5'>
                        <div className='h-full w-1 rounded-md bg-fieldDrab-200'></div>
                        <div
                          className={`absolute top-0 h-full w-1 origin-top rounded-md bg-fieldDrab-500 ${
                            i < currentStep ? "scale-y-100" : "scale-y-0"
                          } ease transition-all ${
                            i > currentStep ? "" : "delay-200"
                          }`}
                        ></div>
                      </div>
                    </>
                  ) : null}
                </React.Fragment>
              ))}
            </div>
          </div>
      </div>
    </>
  );
}
