import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { realTimeStep } from "./DataEntry";

const Data = createContext({ incomingData: {}, setIncomingData: () => {} });

function Form1({ ActvateAnimation }) {
  const { setIncomingData } = useContext(Data);
  const [animation, setAnimation] = useState(false);
  const [formData, setFormData] = useState({});
  const fieldsCount = useRef();
  useEffect(() => {
    setAnimation("true");
  }, [ActvateAnimation]);

  const handelChange = (e) => {
    // e.target.value.length > 0 ?
    setFormData((formData) => ({
      ...formData,
      [e.target.id]: e.target.value,
    }));
    // : delete formData[`${[e.target.id]}`];
  };

  useEffect(() => {
    // console.log(Object.values(formData).length);
    // if (
    //   Object.values(formData).length >= fieldsCount.current.childNodes.length
    // ) {
    setIncomingData((incomingData) => ({ ...incomingData, ...formData }));
    // } else {
    //   console.log("false");
    //   setIncomingData({});
    // }
  }, [formData]);

  return (
    <div
      className={`${
        animation ? "opacity-100" : "opacity-0"
      } opacity-0 transition-all duration-500 ease-in`}
      ref={fieldsCount}
    >
      <div className='flex'>
        <div className='flex flex-col gap-5'>
          <div className='space-y-2'>
            <h1 className='text-4xl font-semibold'>
              Localiser l’etablissement
            </h1>
            <h3 className='text-base'>
              veuillez saisir tout les information sous-dessous
            </h3>
          </div>
          <div className='flex w-full max-w-xs flex-col gap-4'>
            <div className='input-group flex flex-col'>
              <label htmlFor='Region' className='mb-1'>
                Region
              </label>
              <input
                type='text'
                name='Region'
                id='Region'
                className='h-10 w-full rounded-md  border-[3px] border-fieldDrab-500 focus:outline-1 focus:outline-fieldDrab-300'
                onChange={handelChange}
              />
            </div>
            <div className='input-group flex flex-col'>
              <label htmlFor='Province' className='mb-1'>
                Province
              </label>
              <input
                type='text'
                name='Province'
                id='Province'
                className='h-10 w-full rounded-md  border-[3px] border-fieldDrab-500 focus:outline-1 focus:outline-fieldDrab-300'
                onChange={handelChange}
              />
            </div>
            <div className='input-group flex flex-col'>
              <label htmlFor='CommuneVille' className='mb-1'>
                Commune / ville
              </label>
              <input
                type='text'
                name='CommuneVille'
                id='CommuneVille'
                className='h-10 w-full rounded-md  border-[3px] border-fieldDrab-500 focus:outline-1 focus:outline-fieldDrab-300'
                onChange={handelChange}
              />
            </div>
            <div className='input-group flex flex-col'>
              <label htmlFor='typeDouar' className='mb-1'>
                Type Douar
              </label>
              <div className='flex justify-between'>
                <div class=' rounded border border-fieldDrab-200 px-4'>
                  <label
                    for='bordered-radio-1'
                    class='flex items-center ml-2 gap-2 w-full py-4 text-sm font-medium text-gray-900'
                  >
                  <input
                    id='bordered-radio-1'
                    type='radio'
                    value=''
                    name='bordered-radio'
                    class='h-4 w-4 border-fieldDrab-300 bg-fieldDrab-100 focus:ring-1 focus:ring-fieldDrab-500'
                  />
                    Default radio
                  </label>
                </div>
                <div class=' rounded border border-fieldDrab-200 px-4'>
                  <label
                    for='bordered-radio-2'
                    class='flex items-center ml-2 gap-2 w-full py-4 text-sm font-medium text-gray-900'
                  >
                  <input
                    id='bordered-radio-2'
                    type='radio'
                    value=''
                    name='bordered-radio'
                    class='h-4 w-4 border-fieldDrab-300 bg-fieldDrab-100 focus:ring-1 focus:ring-fieldDrab-500'
                  />
                    Default radio
                  </label>
                </div>
                
                
              </div>
            </div>
            <div className='input-group flex flex-col'>
              <label htmlFor='Douar' className='mb-1'>
                Douar
              </label>
              <input
                type='text'
                name='Douar'
                id='Douar'
                className='h-10 w-full rounded-md  border-[3px] border-fieldDrab-500 focus:outline-1 focus:outline-fieldDrab-300'
                onChange={handelChange}
              />
            </div>
            <div className='input-group flex flex-col'>
              <label htmlFor='Region' className='mb-1'>
                Region
              </label>
              <input
                type='text'
                name='Region'
                id='Region'
                className='h-10 w-full rounded-md  border-[3px] border-fieldDrab-500 focus:outline-1 focus:outline-fieldDrab-300'
                onChange={handelChange}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Form2({ ActvateAnimation }) {
  const { setIncomingData } = useContext(Data);
  const [animation, setAnimation] = useState(false);
  const [formData, setFormData] = useState({});
  const fieldsCount = useRef();
  useEffect(() => {
    setAnimation("true");
  }, [ActvateAnimation]);

  const handelChange = (e) => {
    setFormData((formData) => ({
      ...formData,
      [e.target.id]: e.target.value,
    }));
  };

  useEffect(() => {
    setIncomingData((incomingData) => ({ ...incomingData, ...formData }));
  }, [formData]);

  return (
    <div
      className={`${
        animation ? "opacity-100" : "opacity-0"
      } opacity-0 transition-all duration-500 ease-in`}
      ref={fieldsCount}
    >
      <label htmlFor='secteur'>
        secteur
        <input
          type='text'
          id='secteur'
          className='border-2 border-black'
          onChange={handelChange}
        />
      </label>
      <label htmlFor='type'>
        type
        <input
          type='text'
          id='type'
          className='border-2 border-black'
          onChange={handelChange}
        />
      </label>
      <label htmlFor='inscrit'>
        inscrit
        <input
          type='text'
          id='inscrit'
          className='border-2 border-black'
          onChange={handelChange}
        />
      </label>
    </div>
  );
}

function Form3({ ActvateAnimation }) {
  const [animation, setAnimation] = useState(false);
  useEffect(() => {
    setAnimation("true");
  }, [ActvateAnimation]);
  return (
    <div
      className={`${
        animation ? "opacity-100" : "opacity-0"
      } opacity-0 transition-all duration-500 ease-in`}
    >
      FormSteps 3
    </div>
  );
}
function Form4({ ActvateAnimation }) {
  const [animation, setAnimation] = useState(false);
  useEffect(() => {
    setAnimation("true");
  }, [ActvateAnimation]);
  return (
    <div
      className={`${
        animation ? "opacity-100" : "opacity-0"
      } opacity-0 transition-all duration-500 ease-in`}
    >
      FormSteps 4
    </div>
  );
}
function Form5({ ActvateAnimation }) {
  const [animation, setAnimation] = useState(false);
  useEffect(() => {
    setAnimation("true");
  }, [ActvateAnimation]);
  return (
    <div
      className={`${
        animation ? "opacity-100" : "opacity-0"
      } opacity-0 transition-all duration-500 ease-in`}
    >
      FormSteps 5
    </div>
  );
}

export default function OverallFrom() {
  let { currentStep, setCurrentStep, stepsNumber } = useContext(realTimeStep);
  const [incomingData, setIncomingData] = useState({});
  let value = { incomingData, setIncomingData };

  const showForm = () => {
    switch (currentStep) {
      case 0:
        return (
          <Data.Provider value={value}>
            <Form1 ActvateAnimation={true} />
          </Data.Provider>
        );
      case 1:
        return (
          <Data.Provider value={value}>
            <Form2 ActvateAnimation={true} />
          </Data.Provider>
        );
      case 2:
        return (
          <Data.Provider value={value}>
            <Form3 ActvateAnimation={true} />
          </Data.Provider>
        );
      case 3:
        return (
          <Data.Provider value={value}>
            <Form4 ActvateAnimation={true} />
          </Data.Provider>
        );
      case 4:
        return (
          <Data.Provider value={value}>
            <Form5 ActvateAnimation={true} />
          </Data.Provider>
        );
    }
  };
  return (
    <>
      <div className='p-12'>
        <div>{showForm()}</div>
        <button
          onClick={() =>
            setCurrentStep((currentStep) =>
              currentStep < stepsNumber ? currentStep + 1 : currentStep
            )
          }
        >
          Suivant
        </button>

        <button
          onClick={() =>
            setCurrentStep((currentStep) =>
              currentStep > 0 ? currentStep - 1 : currentStep
            )
          }
        >
          retour
        </button>
      </div>
    </>
  );
}
