import React, { useEffect, useState } from "react";
import Header from "../Layout/Header";
import "./DataEntry.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck } from "@fortawesome/free-solid-svg-icons";

export default function DataEntry() {
  const [currentStep, setCurrentStep] = useState(0);
  const [steps, setSteps] = useState([
    { step: 1, label: "Localiser l’etablissement", formFilled: false },
    {
      step: 2,
      label: "Remplire les donner d’etablissement",
      formFilled: false,
    },
    {
      step: 3,
      label: "Choisir le secteur et nature d’etablissement",
      formFilled: false,
    },
    {
      step: 4,
      label: "Choisir le catégorie et Type d’etablissement",
      formFilled: false,
    },
    {
      step: 5,
      label: "Les information du responsable administratif ",
      formFilled: false,
    },
  ]);

  
  useEffect(() => {
          const stepUpdate = steps.map((prevStep) => {
            if (prevStep.step <= currentStep) {
              return { ...prevStep, formFilled: true };
            } else {
                return { ...prevStep, formFilled: false };
            }
            return prevStep;
          });
          // setSteps(stepUpdate);
          console.log(stepUpdate);
          
    }, [currentStep])
  return (
    <>
      <Header page='Secteur Education' />
      <div className='section grid'>
        <div className='container h-full w-min bg-fieldDrab-50 py-12 px-16'>
          <div className='grid h-full grid-flow-row gap-2'>
            {/* <div className='w-5 h-5 bg-fieldDrab-500 rounded-full'></div>
                      <div className='w-5 h-5 bg-fieldDrab-200 rounded-full'></div> */}
            <div className='flex w-min flex-col gap-2'>
              {steps.map((step, i) => (
                <>
                  <div className='flex w-full items-center gap-4'>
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
                        i > currentStep ? "" : "delay-200"
                      } text-sm h-15 w-52 flex-1`}
                    >
                      {step.label}
                    </span>
                  </div>
                  {i < steps.length - 1 ? (
                    <>
                      <div className='relative h-full translate-x-2.5'>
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
                </>
              ))}
            </div>
          </div>
        </div>
        <button
          onClick={() => 
            setCurrentStep((currentStep) =>
              currentStep < steps.length - 1 ? currentStep + 1 : currentStep
            )
            // updateStepsForward();
          }
        >
          Suivant
        </button>

        <button
          onClick={() =>
            setCurrentStep((currentStep) =>
                currentStep > 0 ? currentStep - 1 : currentStep
                // updateStepsBackward()
            )
          }
        >
          retour
        </button>
      </div>
    </>
  );
}
