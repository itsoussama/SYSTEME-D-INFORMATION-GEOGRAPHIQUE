import { faLocationDot } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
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
  const [typeDouar, setTypeDouar] = useState(1);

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
      } opacity-0 transition-all duration-500 ease-in space-y-6`}
      ref={fieldsCount}
    >
          <div className='space-y-2'>
            <h1 className='text-4xl font-semibold'>
              Localiser l’etablissement
            </h1>
            <h3 className='text-base'>
              veuillez saisir tout les information sous-dessous
            </h3>
          </div>
      <div className='form-container grid gap-x-10 max-w-6xl'>
          <div className='flex w-full min-w-[350px] flex-col gap-5'>
            <div className='input-group flex flex-col'>
              <label htmlFor='Region' className='mb-1'>
                Region
              </label>
              <select
                type='text'
                name='Region'
                id='Region'
                className='box-borderpx-3 box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300'
                onChange={handelChange}
              ></select>
            </div>
            <div className='input-group flex flex-col'>
              <label htmlFor='Province' className='mb-1'>
                Province
              </label>
              <select
                type='text'
                name='Province'
                id='Province'
                className='box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300'
                onChange={handelChange}
              ></select>
            </div>
            <div className='input-group flex flex-col'>
              <label htmlFor='CommuneVille' className='mb-1'>
                Commune / ville
              </label>
              <select
                type='text'
                name='CommuneVille'
                id='CommuneVille'
                className='box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300'
                onChange={handelChange}
              ></select>
            </div>

            <div className='input-group flex flex-col gap-2'>
              <label htmlFor='typeDouar' className='mb-1'>
                Type Douar
              </label>
              <div className='flex gap-3'>
                <div class='w-full rounded border-2 border-fieldDrab-200 px-4'>
                  <label
                    htmlFor='1'
                    class='ml-2 flex w-full items-center gap-2 py-4 text-sm font-medium text-gray-900'
                  >
                    <input
                      id='1'
                      type='radio'
                      value=''
                    name='typeDouar'
                    defaultChecked
                    class='h-4 w-4 border-fieldDrab-300 bg-fieldDrab-100 accent-fieldDrab-500 focus:ring-[.5px] focus:ring-fieldDrab-500'
                    onChange={(e) => setTypeDouar(e.currentTarget.id)}
                    />
                    Douar mère
                  </label>
                </div>
                <div class='w-full rounded border-2 border-fieldDrab-200 px-4'>
                  <label
                    htmlFor='2'
                    class='ml-2 flex w-full items-center gap-2 py-4 text-sm font-medium text-gray-900'
                  >
                    <input
                      id='2'
                      type='radio'
                      value=''
                      name='typeDouar'
                    class='h-4 w-4 border-fieldDrab-300 bg-fieldDrab-100 accent-fieldDrab-500 focus:ring-[.5px] focus:ring-fieldDrab-500'
                    onChange={(e) => setTypeDouar(e.currentTarget.id)}
                    />
                    Sous douar
                  </label>
                </div>
              </div>
          </div>

          {typeDouar !== "2" ?
            <div className='input-group flex flex-col'>
              <label htmlFor='Douar' className='mb-1'>
                Douar
              </label>
              <select
                type='text'
                name='Douar'
                id='Douar'
                className='box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300'
                onChange={handelChange}
              ></select>
            </div>
            :
            <>
            <div className='input-group flex flex-col'>
              <label htmlFor='douarMere' className='mb-1'>
                Douar mère
              </label>
              <select
                type='text'
                name='douarMere'
                id='douarMere'
                className='box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300'
                onChange={handelChange}
              ></select>
            </div>
            <div className='input-group flex flex-col'>
              <label htmlFor='sousDouar' className='mb-1'>
                Sous douar
              </label>
              <select
                type='text'
                name='sousDouar'
                id='sousDouar'
                className='box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300'
                onChange={handelChange}
              ></select>
            </div>
            </>
          
          }
            <div className='localisation grid grid-cols-2 gap-3'>
              <span className='col-span-2 flex items-center justify-between gap-3'>
                <p className='text-md'>
                  Click pour marquer l ‘etablissement :
                </p>
                <FontAwesomeIcon
                  icon={faLocationDot}
                  className='h-6 w-6 rounded-md bg-fieldDrab-100 p-2 text-fieldDrab-500'
                />
              </span>
              <div className='input-group flex flex-col'>
              <label htmlFor='Douar' className='mb-1'>
                Longitude
              </label>
              <input
                type='text'
                name='lang'
                id='lang'
                className='box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300'
                readOnly
                />
              </div>
              <div className='input-group flex flex-col'>
              <label htmlFor='Douar' className='mb-1'>
                Latitude
              </label>
              <input
                type='text'
                name='lat'
                id='lat'
                className='box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300'
                readOnly
                />
                </div>
            </div>
          </div>
        <div className="map w-full h-full bg-slate-100">
          <div className="h-full w-full">map</div>
        </div>
      </div>
    </div>
  );
}

function Form2({ ActvateAnimation }) {
  const { setIncomingData } = useContext(Data);

  const [animation, setAnimation] = useState(false);
  const [formData, setFormData] = useState({});
  const [typeDouar, setTypeDouar] = useState(1);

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
      } opacity-0 transition-all duration-500 ease-in space-y-6`}
      ref={fieldsCount}
    >
          <div className='space-y-2'>
            <h1 className='text-4xl font-semibold'>
              Remplire les donner d’etablissement
            </h1>
            <h3 className='text-base'>
              veuillez saisir tout les information sous-dessous
            </h3>
          </div>
          <div className='form-container flex w-full min-w-[350px] flex-col gap-5'>
            <div className="fieldset grid gap-y-8 gap-x-5">
              <div className='input-group flex flex-col'>
                <label htmlFor='CodeGRESA' className='mb-1 text-sm'>
                  Code GRESA
                </label>
                <input
                  type='text'
                  name='CodeGRESA'
                  id='CodeGRESA'
                  className='box-borderpx-3 box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300'
                  onChange={handelChange}
                />
              </div>
              <div className='input-group flex flex-col'>
                <label htmlFor='etablissemet_fr' className='mb-1 text-sm'>
                  Nom établissement en français
                </label>
                <input
                  type='text'
                  name='etablissemet_fr'
                  id='etablissemet_fr'
                  className='box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300'
                  onChange={handelChange}
                />
              </div>
              <div className='input-group flex flex-col'>
                <label htmlFor='etablissemet_ar' className='mb-1 text-sm'>
                  Nom établissement en arabe 
                </label>
                <input
                  type='text'
                  name='etablissemet_ar'
                  id='etablissemet_ar'
                  className='box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300'
                  onChange={handelChange}
                />
              </div>
              <div className='input-group flex flex-col'>
                <label htmlFor='adresse' className='mb-1 text-sm'>
                  Adresse
                </label>
                <input
                  type='text'
                  name='adresse'
                  id='adresse'
                  className='box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300'
                  onChange={handelChange}
                />
              </div>
              <div className='input-group flex flex-col'>
                <label htmlFor='tel' className='mb-1 text-sm'>
                  Télèphone
                </label>
                <input
                  type='tel'
                  name='tel'
                  id='tel'
                  className='box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300'
                  onChange={handelChange}
                />
              </div>
              <div className='input-group flex flex-col'>
                <label htmlFor='fax' className='mb-1 text-sm'>
                Fax
                </label>
                <input
                  type='tel'
                  name='fax'
                  id='fax'
                  className='box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300'
                  onChange={handelChange}
                />
              </div>
              <div className='input-group flex flex-col'>
                <label htmlFor='email' className='mb-1 text-sm'>
                Email
                </label>
                <input
                  type='email'
                  name='email'
                  id='email'
                  className='box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300'
                  onChange={handelChange}
                />
              </div>
            </div>
        <hr />
        <div className="fieldset grid gap-x-5">
              <div className="grid gap-y-8">
                <div className='input-group flex flex-col'>
                  <label htmlFor='nbr_enseignants_h' className='mb-1 text-sm'>
                  Nomber enseignants homme
                  </label>
                  <input
                    type='number'
                    name='nbr_enseignants_h'
                    id='nbr_enseignants_h'
                    className='box-borderpx-3 box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300'
                    onChange={handelChange}
                  />
                </div>
                <div className='input-group flex flex-col'>
                  <label htmlFor='nbr_enseignants_f' className='mb-1 text-sm'>
                  Nomber enseignants femme
                  </label>
                  <input
                    type='number'
                    name='nbr_enseignants_f'
                    id='nbr_enseignants_f'
                    className='box-borderpx-3 box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300'
                    onChange={handelChange}
                  />
                </div>
              </div> 
              <div className="grid gap-y-8">
                <div className='input-group flex flex-col'>
                  <label htmlFor='nbr_inscrit_g' className='mb-1 text-sm'>
                  Nomber inscrits garçon
                  </label>
                  <input
                    type='number'
                    name='nbr_inscrit_g'
                    id='nbr_inscrit_g'
                    className='box-borderpx-3 box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300'
                    onChange={handelChange}
                  />
                </div>
                <div className='input-group flex flex-col'>
                  <label htmlFor='nbr_inscrit_f' className='mb-1 text-sm'>
                  Nomber inscrit fille
                  </label>
                  <input
                    type='number'
                    name='nbr_inscrit_f'
                    id='nbr_inscrit_f'
                    className='box-borderpx-3 box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300'
                    onChange={handelChange}
                  />
                </div>
              </div> 
             
            </div>
          </div>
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
