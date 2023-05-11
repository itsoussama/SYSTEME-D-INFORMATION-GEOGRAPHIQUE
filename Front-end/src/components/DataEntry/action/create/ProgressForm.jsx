import { faCheck } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useContext, useEffect, useState } from "react";
import "../../DataEntry.css";
import { realTimeStep } from "./DataEntry";

export default function ProgressForm() {
  let { currentStep, stepsNumber, setStepsNumber } = useContext(realTimeStep);
  const [mediaSize, setMediaSize] = useState(window.innerWidth <= 768 ? true : false);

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
    setStepsNumber((stepsNumber) => (stepsNumber = steps.length));
  }, [currentStep]);
  

  useEffect(() => {
    window.onresize = () => {
      console.log(window.innerWidth);
      window.innerWidth <= 768 ? setMediaSize(true) : setMediaSize(false)
    }
  },[window.innerWidth])

    
  return (
    <>
      <div className='container-bar relative flex justify-center h-28 md:h-full overflow-hidden w-full md:w-min bg-fieldDrab-50 py-12 px-16'>
        <div className="absolute block md:hidden bg-gradient-to-b top-0 from-fieldDrab-50 to-transparent z-20 w-full h-7"></div>
        <div className="absolute block md:hidden bg-gradient-to-b bottom-0 from-transparent to-fieldDrab-50 z-20 w-full h-7"></div>
        <div className='grid h-screen md:h-full grid-flow-row gap-2 transition-all delay-300 duration-300' style={mediaSize ?{ translate: `0 ${-24 * currentStep}vh` }: { translate: `0 0` }}>
          {/* <div className='w-5 h-5 bg-fieldDrab-500 rounded-full'></div>
                      <div className='w-5 h-5 bg-fieldDrab-200 rounded-full'></div> */}
          <div className='flex w-min flex-col gap-2'>
            {steps.map((step, i) => (
              <React.Fragment key={i}>
                <div
                  id={crypto.randomUUID()}
                  key={i}
                  className='flex w-full items-center gap-4'
                >
                  <div
                    className={`flex h-6 w-6 items-center justify-center ${i <= currentStep ? "bg-fieldDrab-500" : "bg-fieldDrab-200"
                      }  rounded-full transition-all ${i > currentStep ? "" : "delay-[400ms]"
                      }`}
                  >
                    {i <= currentStep - 1 ? (
                      <FontAwesomeIcon icon={faCheck} size='sm' color='white' />
                    ) : null}
                  </div>
                  <span
                    className={`${i <= currentStep
                      ? "text-fieldDrab-700"
                      : "text-fieldDrab-400"
                      } ease place-content-start transition-all ${i > step ? "" : "delay-200"
                      } h-15 w-52 flex-1 text-sm`}
                  >
                    {step.label}
                  </span>
                </div>
                {/* remove the last line for the step for the UI */}
                {i < steps.length - 1 ? (
                  <>
                    <div
                      key={crypto.randomUUID()}
                      className='relative h-full translate-x-2.5'
                    >
                      <div className='h-full w-1 rounded-md bg-fieldDrab-200'></div>
                      <div
                        className={`absolute top-0 h-full w-1 origin-top rounded-md bg-fieldDrab-500 ${i < currentStep ? "scale-y-100" : "scale-y-0"
                          } transition-all ease ${i > currentStep ? "" : "delay-200"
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
