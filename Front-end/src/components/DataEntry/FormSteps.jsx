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

// we will use context here as a temporary database
// it will use the function to update data in the object from each form step
const Data = createContext({
  incomingData: {},
  isFormFilled: false,
  setIsFormFilled: () => {},
  setIncomingData: () => {},
});

// first step of the form
function Form1({ ActvateAnimation }) {
  const { incomingData, setIncomingData, setIsFormFilled, isFormFilled } = useContext(Data);

  const [animation, setAnimation] = useState(true);
  const [formData, setFormData] = useState({
    commune:'',
    adresse:'',
    'type douar': '',
    'douar mere': '',
    douar:'',
    longitude:'',
    latitude:'',
  });

  const [typeDouar, setTypeDouar] = useState(1);

  useEffect(() => {
    setAnimation("true");
  }, [ActvateAnimation]);

  const handelChange = (e) => {
    if (e.target.type !== "radio") {
      setFormData((formData) => ({
        ...formData,
        [e.target.id]: e.target.value,
      }));
    } else {
      setFormData((formData) => ({
        ...formData,
        [e.target.name]: e.target.value,
      }));
    }
    // : delete formData[`${[e.target.id]}`];
  };

  let count = 0;
  useEffect(() => {
    Object.entries(formData).map((data,i) => {
      if (data[1] === '') {
        if (i > i - 1) {
          if (data[0] === 'douar mere') {
            count -= 1
          }
          count += 1
      } else {
        // if (data[0]['douar mere'] && data[1] !== '') {
           count -= 1
      }
            
        // }
      }
    })
    if (count == 0) {
      setIncomingData((incomingData) => ({ ...incomingData, ...formData }));
      setIsFormFilled(isFormFilled => isFormFilled = true)
    } else {
      setIsFormFilled(isFormFilled => isFormFilled = false)
    }
  }, [formData]);

  useEffect(() => {
    if (formData["type douar"] === 'douar') {
      setFormData((formData) => (
        {...formData, "douar mere":'', douar:(douar!==''&& '')}
      ))
    };
  }, [formData["type douar"]]);

  return (
    <div
      className={`${
        animation ? "opacity-100" : "opacity-0"
      } space-y-6 opacity-0 transition-all duration-500 ease-in`}
    >
      <div className='space-y-2'>
        <h1 className='text-4xl font-semibold'>Localiser l’etablissement</h1>
        <h3 className='text-base'>
          veuillez saisir tout les information sous-dessous
        </h3>
      </div>
      <div className='form-container grid max-w-6xl gap-x-10'>
        <div className='flex w-full min-w-[350px] flex-col gap-5'>
          <div className='input-group flex flex-col'>
            <label htmlFor='region' className='mb-1'>
              Region
            </label>
            <input
              type='text'
              name='region'
              id='region'
              value={"Marrakech"}
              disabled
              className='box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300 disabled:border-fieldDrab-400 disabled:text-gray-500'
              // onChange={handelChange}
            ></input>
          </div>
          <div className='input-group flex flex-col'>
            <label htmlFor='province' className='mb-1'>
              Province
            </label>
            <input
              type='text'
              name='province'
              id='province'
              value={"Chichaoua"}
              disabled
              className='box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300 disabled:border-fieldDrab-400 disabled:text-gray-500'
              // onChange={handelChange}
            ></input>
          </div>
          <div className='input-group flex flex-col'>
            <label htmlFor='commune' className='mb-1'>
              Commune
            </label>
            <select
              name='commune'
              id='commune'
              className='box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300'
              onChange={handelChange}
            >
              <option value='' selected disabled>
                Selectionner un choix
              </option>
              <option value='Asni'>Asni</option>
            </select>
          </div>
          <div className='input-group flex flex-col'>
            <label htmlFor='adresse' className='mb-1 text-sm'>
              Adresse
            </label>
            <input
              type='text'
              name='adresse'
              id='adresse'
              value={incomingData.adresse}
              className='box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300'
              onChange={handelChange}
            />
          </div>
          <div className='input-group flex flex-col gap-2'>
            <label htmlFor='type douar' className='mb-1'>
              Type Douar
            </label>
            <div className='flex gap-3'>
              <div className='w-full rounded border-2 border-fieldDrab-200 px-4'>
                <label
                  htmlFor='1'
                  className='ml-2 flex w-full items-center gap-2 py-4 text-sm font-medium text-gray-900'
                >
                  <input
                    id='1'
                    type='radio'
                    value='douar'
                    name='type douar'
                    defaultChecked
                    className='h-4 w-4 border-fieldDrab-300 bg-fieldDrab-100 accent-fieldDrab-500 focus:ring-[.5px] focus:ring-fieldDrab-500'
                    onChange={(e) => {
                      setTypeDouar(Number(e.currentTarget.id));
                      handelChange(e);
                    }}
                  />
                  Douar
                </label>
              </div>
              <div className='w-full rounded border-2 border-fieldDrab-200 px-4'>
                <label
                  htmlFor='2'
                  className='ml-2 flex w-full items-center gap-2 py-4 text-sm font-medium text-gray-900'
                >
                  <input
                    id='2'
                    type='radio'
                    value='sous douar'
                    name='type douar'
                    className='h-4 w-4 border-fieldDrab-300 bg-fieldDrab-100 accent-fieldDrab-500 focus:ring-[.5px] focus:ring-fieldDrab-500'
                    onChange={(e) => {
                      setTypeDouar(Number(e.currentTarget.id));
                      handelChange(e);
                    }}
                  />
                  Sous douar
                </label>
              </div>
            </div>
          </div>

          {typeDouar !== 2 ? (
            <div className='input-group flex flex-col'>
              <label htmlFor='douar' className='mb-1'>
                Douar
              </label>
              <select
                name='douar'
                id='douar'
                className='box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300'
                onChange={handelChange}
              >
                <option value='' selected disabled>Selectionner un choix</option>
                <option value='Asni'>Asni</option>
              </select>
            </div>
          ) : (
            <>
              <div className='input-group flex flex-col'>
                <label htmlFor='douar mere' className='mb-1'>
                  Douar mère
                </label>
                <select
                  name='douar mere'
                  id='douar mere'
                  className='box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300'
                  onChange={handelChange}
                >
                  <option value='' selected disabled>Selectionner un choix</option>
                  <option value='Asni'>Asni</option>
                </select>
              </div>
              <div className='input-group flex flex-col'>
                <label htmlFor='douar' className='mb-1'>
                  Sous douar
                </label>
                <select
                  type='text'
                  name='douar'
                  id='douar'
                  className='box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300'
                  onChange={handelChange}
                  >
                  <option value='' selected disabled>Selectionner un choix</option>
                  <option value='Asni'>Asni</option>
                </select>
              </div>
            </>
          )}
          <div className='localisation grid grid-cols-2 gap-3'>
            <span className='col-span-2 flex items-center justify-between gap-3'>
              <p className='text-md'>Click pour marquer l ‘etablissement :</p>
              <FontAwesomeIcon
                icon={faLocationDot}
                className='h-6 w-6 rounded-md bg-fieldDrab-100 p-2 text-fieldDrab-500'
              />
            </span>
            <div className='input-group flex flex-col'>
              <label htmlFor='longitude' className='mb-1'>
                Longitude
              </label>
              <input
                type='text'
                name='long'
                id='longitude'
                className='box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300'
                onChange={handelChange}
              />
            </div>
            <div className='input-group flex flex-col'>
              <label htmlFor='latitude' className='mb-1'>
                Latitude
              </label>
              <input
                type='text'
                name='latitude'
                id='latitude'
                className='box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300'
                onChange={handelChange}
              />
            </div>
          </div>
        </div>
        <div className='map h-full w-full bg-slate-100'>
          <div className='h-full w-full'>map</div>
        </div>
      </div>
    </div>
  );
}

// second step of the form
function Form2({ ActvateAnimation }) {
  const { incomingData, setIncomingData, setIsFormFilled, isFormFilled } =
    useContext(Data);

  // we use ref hooks to store temporary data for each input group
  // we will use them when we will intialise input with stored value in the context
  const transportExists = useRef({
    transport: true,
    nbr_transport_g: 0,
    nbr_transport_f: 0,
  });
  const internatExists = useRef({
    internat: true,
    nbr_internat_g: 0,
    nbr_internat_f: 0,
  });
  const hebergExists = useRef({
    hebergement: true,
    nbr_hebergement_g: 0,
    nbr_hebergement_f: 0,
  });

  const [animation, setAnimation] = useState(false);
  const [formData, setFormData] = useState({});

  useEffect(() => {
    setAnimation("true");
  }, [ActvateAnimation]);

  // this function handel any change in the form
  const handelChange = (e) => {
    // check if the input is radio type
    if (e.target.type !== "radio") {
      // check if the input is number type
      // update state so data that has this type will be stored as integer
      if (e.target.type === "number") {
        setFormData((formData) => ({
          ...formData,
          [e.target.id]: e.target.valueAsNumber,
        }));
      } else {
        setFormData((formData) => ({
          ...formData,
          [e.target.id]: e.target.value,
        }));
      }
    } else {
      // check if the boolean property of the useRef that is selected in the input is false
      // intialise all property to a default value
      // update the state with the recent updated object
      if (!hebergExists.current.hebergement) {
        hebergExists.current = {
          hebergement: false,
          nbr_hebergement_g: 0,
          nbr_hebergement_f: 0,
        };
        setFormData((formData) => ({
          ...formData,
          ...hebergExists.current,
        }));
      }

      if (!internatExists.current.internat) {
        internatExists.current = {
          internat: false,
          nbr_internat_g: 0,
          nbr_internat_f: 0,
        };
        setFormData((formData) => ({
          ...formData,
          ...internatExists.current,
        }));
      }

      if (!transportExists.current.transport) {
        transportExists.current = {
          transport: false,
          nbr_transport_g: 0,
          nbr_transport_f: 0,
        };
        setFormData((formData) => ({
          ...formData,
          ...transportExists.current,
        }));
      }

      // update the boolean property in the state
      setFormData((formData) => ({
        ...formData,
        hebergement: hebergExists.current.hebergement,
        internat: internatExists.current.internat,
        transport: transportExists.current.transport,
      }));
    }
  };

  // when the component render it will check for the value for each property in the in the context object
  // it will take does value and asign them them in the object for each property of each fildset Ref hook
  useEffect(() => {
    hebergExists.current = {
      hebergement:
        incomingData.hebergement === undefined
          ? true
          : incomingData.hebergement,
      nbr_hebergement_g:
        incomingData.hebergement && incomingData.nbr_hebergement_g > 0
          ? incomingData.nbr_hebergement_g
          : 0,
      nbr_hebergement_f:
        incomingData.hebergement && incomingData.nbr_hebergement_f > 0
          ? incomingData.nbr_hebergement_f
          : 0,
    };

    internatExists.current = {
      internat:
        incomingData.internat === undefined ? true : incomingData.internat,
      nbr_internat_g:
        incomingData.internat && incomingData.nbr_internat_g > 0
          ? incomingData.nbr_internat_g
          : 0,
      nbr_internat_f:
        incomingData.internat && incomingData.nbr_internat_f > 0
          ? incomingData.nbr_internat_f
          : 0,
    };

    transportExists.current = {
      transport:
        incomingData.transport === undefined ? true : incomingData.transport,
      nbr_transport_g:
        incomingData.transport && incomingData.nbr_transport_g > 0
          ? incomingData.nbr_transport_g
          : 0,
      nbr_transport_f:
        incomingData.transport && incomingData.nbr_transport_f > 0
          ? incomingData.nbr_transport_f
          : 0,
    };

    setFormData((formData) => ({
      ...formData,
      ...hebergExists.current,
      ...internatExists.current,
      ...transportExists.current,
    }));
  }, []);

  // update data in the context
  useEffect(() => {
    if (!isFormFilled) {
      if (
        window.document.querySelectorAll("input").length - 3 ===
        Object.keys(formData).length
      ) {
        setIsFormFilled((isFormFilled) => (isFormFilled = true));
      } else {
        setIsFormFilled((isFormFilled) => (isFormFilled = false));
      }
    }

    setIncomingData((incomingData) => ({ ...incomingData, ...formData }));
  }, [formData]);

  return (
    <div
      className={`${
        animation ? "opacity-100" : "opacity-0"
      } space-y-6 opacity-0 transition-all duration-500 ease-in`}
    >
      <div className='space-y-2'>
        <h1 className='text-4xl font-semibold'>
          Remplire les donner d’etablissement
        </h1>
        <h3 className='text-base'>
          veuillez saisir tout les information sous-dessous
        </h3>
      </div>

        <div className='fieldset grid max-w-2xl grid-cols-[repeat(auto-fit,_300px)] gap-y-8 gap-x-5'>
          <div className='input-group flex flex-col'>
            <label htmlFor='CodeGRESA' className='mb-1 text-sm'>
              Code GRESA
            </label>
            <input
              type='text'
              name='CodeGRESA'
              id='CodeGRESA'
              value={incomingData.CodeGRESA}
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
              value={incomingData.etablissemet_fr}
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
              value={incomingData.etablissemet_ar}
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
              value={incomingData.tel}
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
              value={incomingData.fax}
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
              value={incomingData.email}
              className='box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300'
              onChange={handelChange}
            />
          </div>
          {/* input group for the transporation */}
            <div className='input-group flex flex-col'>
              <label htmlFor='transport' className='mb-1 text-sm'>
                Exist transport ?
              </label>
              <div className='flex gap-3'>
                <div className='h-10 w-full rounded border-2 border-fieldDrab-200 px-4'>
                  <label
                    htmlFor='transport1'
                    className='ml-2 flex w-full items-center gap-2 py-2 text-sm font-medium text-gray-900'
                  >
                    <input
                      id='transport1'
                      type='radio'
                      checked={transportExists.current.transport}
                      name='transport'
                      className='h-4 w-4 border-fieldDrab-300 bg-fieldDrab-100 accent-fieldDrab-500 focus:ring-[.5px] focus:ring-fieldDrab-500'
                      onChange={handelChange}
                      onClick={() =>
                        (transportExists.current.transport =
                          !transportExists.current.transport)
                      }
                    />
                    Oui
                  </label>
                </div>
                <div className='h-10 w-full rounded border-2 border-fieldDrab-200 px-4'>
                  <label
                    htmlFor='transport2'
                    className='ml-2 flex w-full items-center gap-2 py-2 text-sm font-medium text-gray-900'
                  >
                    <input
                      id='transport2'
                      type='radio'
                      checked={!transportExists.current.transport}
                      name='transport'
                      className='h-4 w-4 border-fieldDrab-300 bg-fieldDrab-100 accent-fieldDrab-500 focus:ring-[.5px] focus:ring-fieldDrab-500'
                      onChange={handelChange}
                      onClick={() =>
                        (transportExists.current.transport =
                          !transportExists.current.transport)
                      }
                    />
                    Non
                  </label>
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
              <div className='fieldset grid gap-y-8'>
          <div className='grid grid-cols-[repeat(auto-fit,_300px)] gap-x-5 gap-y-8'>
            <div className='input-group flex flex-col'>
              <label htmlFor='nbr_enseignants_h' className='mb-1 text-sm'>
                Nomber enseignants homme
              </label>
              <input
                type='number'
                name='nbr_enseignants_h'
                id='nbr_enseignants_h'
                value={incomingData.nbr_enseignants_h}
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
                value={incomingData.nbr_enseignants_f}
                className='box-borderpx-3 box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300'
                onChange={handelChange}
              />
            </div>
          </div>

          <div className='grid grid-cols-[repeat(auto-fit,_300px)] gap-x-5 gap-y-8'>
            <div className='input-group flex flex-col'>
              <label htmlFor='nbr_inscrit_g' className='mb-1 text-sm'>
                Nomber inscrits garçon
              </label>
              <input
                type='number'
                name='nbr_inscrit_g'
                id='nbr_inscrit_g'
                value={incomingData.nbr_inscrit_g}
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
                value={incomingData.nbr_inscrit_f}
                className='box-borderpx-3 box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300'
                onChange={handelChange}
              />
            </div>
          </div>

          {/* input group for the transporation */}
          <div className='grid grid-cols-[repeat(auto-fit,_300px)] gap-x-5 gap-y-8'>
            <div className='input-group flex flex-col'>
              <label htmlFor='transport' className='mb-1 text-sm'>
                Exist transport ?
              </label>
              <div className='flex gap-3'>
                <div className='h-10 w-full rounded border-2 border-fieldDrab-200 px-4'>
                  <label
                    htmlFor='transport1'
                    className='ml-2 flex w-full items-center gap-2 py-2 text-sm font-medium text-gray-900'
                  >
                    <input
                      id='transport1'
                      type='radio'
                      checked={transportExists.current.transport}
                      name='transport'
                      className='h-4 w-4 border-fieldDrab-300 bg-fieldDrab-100 accent-fieldDrab-500 focus:ring-[.5px] focus:ring-fieldDrab-500'
                      onChange={handelChange}
                      onClick={() =>
                        (transportExists.current.transport =
                          !transportExists.current.transport)
                      }
                    />
                    Oui
                  </label>
                </div>
                <div className='h-10 w-full rounded border-2 border-fieldDrab-200 px-4'>
                  <label
                    htmlFor='transport2'
                    className='ml-2 flex w-full items-center gap-2 py-2 text-sm font-medium text-gray-900'
                  >
                    <input
                      id='transport2'
                      type='radio'
                      checked={!transportExists.current.transport}
                      name='transport'
                      className='h-4 w-4 border-fieldDrab-300 bg-fieldDrab-100 accent-fieldDrab-500 focus:ring-[.5px] focus:ring-fieldDrab-500'
                      onChange={handelChange}
                      onClick={() =>
                        (transportExists.current.transport =
                          !transportExists.current.transport)
                      }
                    />
                    Non
                  </label>
                </div>
              </div>
            </div>
            <div className='input-group flex flex-col'>
              <label htmlFor='nbr_transport_g' className='mb-1 text-sm'>
                Nomber transport garçon
              </label>
              <input
                type='number'
                min={0}
                name='nbr_transport_g'
                value={
                  incomingData.transport ? incomingData.nbr_transport_g : 0
                }
                id='nbr_transport_g'
                disabled={incomingData.transport ? false : true}
                className='box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300 disabled:border-fieldDrab-400 disabled:text-gray-500'
                onChange={handelChange}
              />
            </div>
            <div className='input-group flex flex-col'>
              <label htmlFor='nbr_inscrit_f' className='mb-1 text-sm'>
                Nomber transport fille
              </label>
              <input
                type='number'
                min={0}
                name='nbr_transport_f'
                id='nbr_transport_f'
                value={
                  incomingData.transport ? incomingData.nbr_transport_f : 0
                }
                disabled={incomingData.transport ? false : true}
                className='box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300 disabled:border-fieldDrab-400 disabled:text-gray-500'
                onChange={handelChange}
              />
            </div>
          </div>

          {/* input group for the internat */}
          <div className='grid grid-cols-[repeat(auto-fit,_300px)] gap-x-5 gap-y-8'>
            <div className='input-group flex flex-col'>
              <label htmlFor='internat' className='mb-1 text-sm'>
                Existe internat ?
              </label>
              <div className='flex gap-3'>
                <div className='h-10 w-full rounded border-2 border-fieldDrab-200 px-4'>
                  <label
                    htmlFor='internat1'
                    className='ml-2 flex w-full items-center gap-2 py-2 text-sm font-medium text-gray-900'
                  >
                    <input
                      id='internat1'
                      type='radio'
                      checked={internatExists.current.internat}
                      name='internat'
                      className='h-4 w-4 border-fieldDrab-300 bg-fieldDrab-100 accent-fieldDrab-500 focus:ring-[.5px] focus:ring-fieldDrab-500'
                      onChange={handelChange}
                      onClick={() =>
                        (internatExists.current.internat =
                          !internatExists.current.internat)
                      }
                    />
                    Oui
                  </label>
                </div>
                <div className='h-10 w-full rounded border-2 border-fieldDrab-200 px-4'>
                  <label
                    htmlFor='internat2'
                    className='ml-2 flex w-full items-center gap-2 py-2 text-sm font-medium text-gray-900'
                  >
                    <input
                      id='internat2'
                      type='radio'
                      checked={!internatExists.current.internat}
                      name='internat'
                      className='h-4 w-4 border-fieldDrab-300 bg-fieldDrab-100 accent-fieldDrab-500 focus:ring-[.5px] focus:ring-fieldDrab-500'
                      onChange={handelChange}
                      onClick={() =>
                        (internatExists.current.internat =
                          !internatExists.current.internat)
                      }
                    />
                    Non
                  </label>
                </div>
              </div>
            </div>
            <div className='input-group flex flex-col'>
              <label htmlFor='nbr_internat_g' className='mb-1 text-sm'>
                Nomber internat garçon
              </label>
              <input
                type='number'
                min={0}
                name='nbr_internat_g'
                id='nbr_internat_g'
                value={incomingData.internat ? incomingData.nbr_internat_g : 0}
                disabled={incomingData.internat ? false : true}
                className='box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300 disabled:border-fieldDrab-400 disabled:text-gray-500'
                onChange={handelChange}
              />
            </div>
            <div className='input-group flex flex-col'>
              <label htmlFor='nbr_internat_f' className='mb-1 text-sm'>
                Nomber internat fille
              </label>
              <input
                type='number'
                min={0}
                name='nbr_internat_f'
                id='nbr_internat_f'
                value={incomingData.internat ? incomingData.nbr_internat_f : 0}
                disabled={incomingData.internat ? false : true}
                className='box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300 disabled:border-fieldDrab-400 disabled:text-gray-500'
                onChange={handelChange}
              />
            </div>
          </div>

          {/* input group for the hosting */}
          <div className='grid grid-cols-[repeat(auto-fit,_300px)] gap-x-5 gap-y-8'>
            <div className='input-group flex flex-col'>
              <label htmlFor='hebergement' className='mb-1 text-sm'>
                Existe hebergement ?
              </label>
              <div className='flex gap-3'>
                <div className='h-10 w-full rounded border-2 border-fieldDrab-200 px-4'>
                  <label
                    htmlFor='hebergement1'
                    className='ml-2 flex w-full items-center gap-2 py-2 text-sm font-medium text-gray-900'
                  >
                    <input
                      id='hebergement1'
                      type='radio'
                      checked={hebergExists.current.hebergement}
                      name='hebergement'
                      className='h-4 w-4 border-fieldDrab-300 bg-fieldDrab-100 accent-fieldDrab-500 focus:ring-[.5px] focus:ring-fieldDrab-500'
                      onChange={handelChange}
                      onClick={() =>
                        (hebergExists.current.hebergement =
                          !hebergExists.current.hebergement)
                      }
                    />
                    Oui
                  </label>
                </div>
                <div className='h-10 w-full rounded border-2 border-fieldDrab-200 px-4'>
                  <label
                    htmlFor='hebergement2'
                    className='ml-2 flex w-full items-center gap-2 py-2 text-sm font-medium text-gray-900'
                  >
                    <input
                      id='hebergement2'
                      type='radio'
                      checked={!hebergExists.current.hebergement}
                      name='hebergement'
                      className='h-4 w-4 border-fieldDrab-300 bg-fieldDrab-100 accent-fieldDrab-500 focus:ring-[.5px] focus:ring-fieldDrab-500'
                      onChange={handelChange}
                      onClick={() =>
                        (hebergExists.current.hebergement =
                          !hebergExists.current.hebergement)
                      }
                    />
                    Non
                  </label>
                </div>
              </div>
            </div>
            <div className='input-group flex flex-col'>
              <label htmlFor='nbr_hebergement_g' className='mb-1 text-sm'>
                Nomber hebergement garçon
              </label>
              <input
                type='number'
                min={0}
                name='nbr_hebergement_g'
                id='nbr_hebergement_g'
                value={
                  incomingData.hebergement ? incomingData.nbr_hebergement_g : 0
                }
                disabled={incomingData.hebergement ? false : true}
                className='box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300 disabled:border-fieldDrab-400 disabled:text-gray-500'
                onChange={handelChange}
              />
            </div>
            <div className='input-group flex flex-col'>
              <label htmlFor='nbr_hebergement_f' className='mb-1 text-sm'>
                Nomber hebergement fille
              </label>
              <input
                type='number'
                min={0}
                name='nbr_hebergement_f'
                id='nbr_hebergement_f'
                value={
                  incomingData.hebergement ? incomingData.nbr_hebergement_f : 0
                }
                disabled={incomingData.hebergement ? false : true}
                className='box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300 disabled:border-fieldDrab-400 disabled:text-gray-500'
                onChange={handelChange}
              />
            </div>
          </div>
        </div>
    </div>
  );
}
function Form4({ ActvateAnimation }) {
  const [animation, setAnimation] = useState(false);
  const [checkedSecteur, setCheckedSecteur] = useState({
    pp: false,
    sp: false,
    prv: false,
    tra: false,
  });
  const [checkedNature, setCheckedNature] = useState({
    ss: false,
    au: false,
    com: false,
    ly: false,
    coll: false,
    coll_ly: false,
    pr: false,
    sd: false,
    pr_sd: false,
  });

  // const changeHandler = (e) => {
  // setCheckedSecteur((prev) => ({...prev, [e.target.title] : !prev.e.target.title}))
  //     console.log(checkedSecteur);
  // }

  useEffect(() => {
    setAnimation("true");
  }, [ActvateAnimation]);
  return (
    <div
      className={`${
        animation ? "opacity-100" : "opacity-0"
      } opacity-0 transition-all duration-500 ease-in`}
    >
      <div className='container mx-auto px-5 py-6'>
        <div className='title w-1/4'>
          <p className='my-1 text-xl'>
            Choisir le secteur et nature d'etablissement
          </p>
          <p className='my-1 text-sm text-gray-400'>
            Veuillez saisir tout les information sous-dessous
          </p>
        </div>
        <p className='my-6 w-1/5 text-lg'>
          Sélectionner le Secteur d’etablissement
        </p>
        {/* grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 */}
        <div className='secteur mt-5 grid w-5/6 grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4'>
          {/* <div className="secteur flex flex-wrap gap-6 mt-5"> */}
          <label
            htmlFor='pp'
            title='pp'
            className={`${
              checkedSecteur.pp
                ? "bg-fieldDrab-500 text-white"
                : "bg-[#F9F0D6] text-black"
            } rounded-md px-12 py-3 text-center`}
          >
            Primaire Public
            <input
              type='radio'
              name='secteur'
              id='pp'
              value='Primaire Public'
              className='hidden'
              onChange={(e) =>
                setCheckedSecteur((prev) => ({ ...!prev, [e.target.id]: true }))
              }
            />
          </label>
          <label
            htmlFor='sp'
            className={`${
              checkedSecteur.sp
                ? "bg-fieldDrab-500 text-white"
                : "bg-[#F9F0D6] text-black"
            } rounded-md px-12 py-3 text-center`}
          >
            Secondaire Public
            <input
              type='radio'
              name='secteur'
              id='sp'
              value='Secondaire Public'
              className='hidden'
              onChange={(e) =>
                setCheckedSecteur((prev) => ({ ...!prev, [e.target.id]: true }))
              }
            />
          </label>
          <label
            htmlFor='prv'
            className={`${
              checkedSecteur.prv
                ? "bg-fieldDrab-500 text-white"
                : "bg-[#F9F0D6] text-black"
            } rounded-md px-12 py-3 text-center`}
          >
            Privé
            <input
              type='radio'
              name='secteur'
              id='prv'
              value='Privé'
              className='hidden'
              onChange={(e) =>
                setCheckedSecteur((prev) => ({ ...!prev, [e.target.id]: true }))
              }
            />
          </label>
          <label
            htmlFor='tra'
            className={`${
              checkedSecteur.tra
                ? "bg-fieldDrab-500 text-white"
                : "bg-[#F9F0D6] text-black"
            } rounded-md px-12 py-3 text-center`}
          >
            Traditionnel
            <input
              type='radio'
              name='secteur'
              id='tra'
              value='Traditionnel'
              className='hidden'
              onChange={(e) =>
                setCheckedSecteur((prev) => ({ ...!prev, [e.target.id]: true }))
              }
            />
          </label>
        </div>
        <p className='my-6 w-1/5 text-lg'>
          Sélectionner le Nature d’etablissement
        </p>
        <div className='nature mt-5 grid w-4/6 grid-cols-2 gap-6 md:grid-cols-2 lg:grid-cols-3'>
          <label
            htmlFor='ss'
            className={`${
              checkedNature.ss
                ? "bg-fieldDrab-500 text-white"
                : "bg-[#F9F0D6] text-black"
            } rounded-md px-12 py-3 text-center`}
          >
            Secteur Scolaire
            <input
              type='checkbox'
              name='nature'
              id='ss'
              value='Secteur Scolaire'
              className='hidden'
              onChange={(e) =>
                setCheckedNature((prev) => ({ ...prev, [e.target.id]: true }))
              }
            />
          </label>
          <label
            htmlFor='au'
            className={`${
              checkedNature.au
                ? "bg-fieldDrab-500 text-white"
                : "bg-[#F9F0D6] text-black"
            } rounded-md px-12 py-3 text-center`}
          >
            Autonome
            <input
              type='checkbox'
              name='nature'
              id='au'
              value='Secondaire Public'
              className='hidden'
              onChange={(e) =>
                setCheckedNature((prev) => ({ ...prev, [e.target.id]: true }))
              }
            />
          </label>
          <label
            htmlFor='com'
            className={`${
              checkedNature.com
                ? "bg-fieldDrab-500 text-white"
                : "bg-[#F9F0D6] text-black"
            } rounded-md px-12 py-3 text-center`}
          >
            Communautaire
            <input
              type='checkbox'
              name='nature'
              id='com'
              value='Communautaire'
              className='hidden'
              onChange={(e) =>
                setCheckedNature((prev) => ({ ...prev, [e.target.id]: true }))
              }
            />
          </label>
          <label
            htmlFor='ly'
            className={`${
              checkedNature.ly
                ? "bg-fieldDrab-500 text-white"
                : "bg-[#F9F0D6] text-black"
            } rounded-md px-12 py-3 text-center`}
          >
            Lycée
            <input
              type='checkbox'
              name='nature'
              id='ly'
              value='Lycée'
              className='hidden'
              onChange={(e) =>
                setCheckedNature((prev) => ({ ...prev, [e.target.id]: true }))
              }
            />
          </label>
          <label
            htmlFor='coll'
            className={`${
              checkedNature.coll
                ? "bg-fieldDrab-500 text-white"
                : "bg-[#F9F0D6] text-black"
            } rounded-md px-12 py-3 text-center`}
          >
            Collége
            <input
              type='checkbox'
              name='nature'
              id='coll'
              value='Collége'
              className='hidden'
              onChange={(e) =>
                setCheckedNature((prev) => ({ ...prev, [e.target.id]: true }))
              }
            />
          </label>
          <label
            htmlFor='coll_ly'
            className={`${
              checkedNature.coll_ly
                ? "bg-fieldDrab-500 text-white"
                : "bg-[#F9F0D6] text-black"
            } rounded-md px-12 py-3 text-center`}
          >
            Collége / Lycée
            <input
              type='checkbox'
              name='nature'
              id='coll_ly'
              value='Collége_Lycée'
              className='hidden'
              onChange={(e) =>
                setCheckedNature((prev) => ({ ...prev, [e.target.id]: true }))
              }
            />
          </label>
          <label
            htmlFor='pr'
            className={`${
              checkedNature.pr
                ? "bg-fieldDrab-500 text-white"
                : "bg-[#F9F0D6] text-black"
            } rounded-md px-12 py-3 text-center`}
          >
            Primaire
            <input
              type='checkbox'
              name='nature'
              id='pr'
              value='Primaire'
              className='hidden'
              onChange={(e) =>
                setCheckedNature((prev) => ({ ...prev, [e.target.id]: true }))
              }
            />
          </label>
          <label
            htmlFor='sd'
            className={`${
              checkedNature.sd
                ? "bg-fieldDrab-500 text-white"
                : "bg-[#F9F0D6] text-black"
            } rounded-md px-12 py-3 text-center`}
          >
            Secondaire
            <input
              type='checkbox'
              name='nature'
              id='sd'
              value='Secondaire'
              className='hidden'
              onChange={(e) =>
                setCheckedNature((prev) => ({ ...prev, [e.target.id]: true }))
              }
            />
          </label>
          <label
            htmlFor='pr_sd'
            className={`${
              checkedNature.pr_sd
                ? "bg-fieldDrab-500 text-white"
                : "bg-[#F9F0D6] text-black"
            } rounded-md px-12 py-3 text-center`}
          >
            Primaire / Secondaire
            <input
              type='checkbox'
              name='nature'
              id='pr_sd'
              value='Primaire_Secondaire'
              className='hidden'
              onChange={(e) =>
                setCheckedNature((prev) => ({ ...prev, [e.target.id]: true }))
              }
            />
          </label>
        </div>
      </div>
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
  const [isFormFilled, setIsFormFilled] = useState(false);
  let value = { incomingData, setIncomingData, isFormFilled, setIsFormFilled };

  // this function take a direction as parameter
  // and decide the direction the form will take
  // back to previous step or go to next step
  const formSwitchBehavior = (direction) => {
    setCurrentStep((currentStep) =>
      direction === "forward"
        ? currentStep < stepsNumber
          ? currentStep + 1
          : currentStep
        : currentStep > 0
        ? currentStep - 1
        : currentStep
    );
    // back to top when step change
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // check for the step and display the proper form step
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

        <div className='mt-10 flex flex-wrap justify-center gap-3'>
          <button
            className='w-full max-w-xs rounded-md bg-fieldDrab-500 py-2 px-6 text-white hover:bg-fieldDrab-600 active:bg-fieldDrab-700 disabled:bg-fieldDrab-50 disabled:text-fieldDrab-300'
            onClick={() => formSwitchBehavior("forward")}
            disabled = {!isFormFilled}
          >
            Suivant
          </button>
          <button
            className='w-full max-w-xs rounded-md bg-fieldDrab-500 py-2 px-6 text-white hover:bg-fieldDrab-600 active:bg-fieldDrab-700 disabled:bg-fieldDrab-50 disabled:text-fieldDrab-300'
            onClick={() => formSwitchBehavior("backward")}
          >
            retour
          </button>
        </div>
      </div>
    </>
  );
}
