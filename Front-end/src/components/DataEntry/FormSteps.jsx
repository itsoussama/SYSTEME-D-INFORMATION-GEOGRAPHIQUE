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

const Data = createContext({
  incomingData: {
    
}, setIncomingData: () => {} });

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
      [e.target.type === 'radio' ?e.target.name : e.target.id]: e.target.value,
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
      // setIncomingData({});
    // }
  }, [formData]);

  return (
    <div
      className={`${
        animation ? "opacity-100" : "opacity-0"
      } space-y-6 opacity-0 transition-all duration-500 ease-in`}
      ref={fieldsCount}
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
                    value='Douar mère'
                    name='typeDouar'
                    defaultChecked
                    class='h-4 w-4 border-fieldDrab-300 bg-fieldDrab-100 accent-fieldDrab-500 focus:ring-[.5px] focus:ring-fieldDrab-500'
                    onChange={(e) => { setTypeDouar(e.currentTarget.id); handelChange(e)}}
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
                    value='Sous douar'
                    name='typeDouar'
                    class='h-4 w-4 border-fieldDrab-300 bg-fieldDrab-100 accent-fieldDrab-500 focus:ring-[.5px] focus:ring-fieldDrab-500'
                    onChange={(e) => { setTypeDouar(e.currentTarget.id);  handelChange(e)}}
                  />
                  Sous douar
                </label>
              </div>
            </div>
          </div>

          {typeDouar !== "2" ? (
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
          ) : (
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
        <div className='map h-full w-full bg-slate-100'>
          <div className='h-full w-full'>map</div>
        </div>
      </div>
    </div>
  );
}

function Form2({ ActvateAnimation }) {
  const { incomingData, setIncomingData } = useContext(Data);

  const [animation, setAnimation] = useState(false);
  const [formData, setFormData] = useState({});
  const [typeDouar, setTypeDouar] = useState();

  const fieldsCount = useRef();

  useEffect(() => {
    setAnimation("true");
  }, [ActvateAnimation]);

  const handelChange = (e) => {
    // e.target.value.length > 0 ?
    setFormData((formData) => ({
      ...formData,
      [e.target.type === 'radio' ?e.target.name : e.target.id]: e.target.value,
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
      } space-y-6 opacity-0 transition-all duration-500 ease-in`}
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
        <div className='fieldset grid grid-cols-[repeat(auto-fit,_300px)] gap-y-8 gap-x-5'>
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
        </div>
        <hr />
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
          <div className='grid grid-cols-[repeat(auto-fit,_300px)] gap-x-5 gap-y-8'>
            <div className='input-group flex flex-col'>
              <label htmlFor='transport' className='mb-1 text-sm'>
                Exist transport ?
              </label>
              <div className='flex gap-3'>
                <div class='h-10 w-full rounded border-2 border-fieldDrab-200 px-4'>
                  <label
                    htmlFor='transport1'
                    class='ml-2 flex w-full items-center gap-2 py-2 text-sm font-medium text-gray-900'
                  >
                    <input
                      id='transport1'
                      type='radio'
                      value={true}
                      checked={incomingData.transport? incomingData.transport == 'true'? true : false : null}
                      name='transport'
                      class='h-4 w-4 border-fieldDrab-300 bg-fieldDrab-100 accent-fieldDrab-500 focus:ring-[.5px] focus:ring-fieldDrab-500'
                      onChange={handelChange}
                      // onLoad={(e) => console.log(e.target.value)}
                    />
                    Oui
                  </label>
                </div>
                <div class='h-10 w-full rounded border-2 border-fieldDrab-200 px-4'>
                  <label
                    htmlFor='transport2'
                    class='ml-2 flex w-full items-center gap-2 py-2 text-sm font-medium text-gray-900'
                  >
                    <input
                      id='transport2'
                      type='radio'
                      value={false}
                      checked={incomingData.transport? incomingData.transport == 'false'? true: false : null}
                      name='transport'
                      class='h-4 w-4 border-fieldDrab-300 bg-fieldDrab-100 accent-fieldDrab-500 focus:ring-[.5px] focus:ring-fieldDrab-500'
                      onChange={handelChange}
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
                name='nbr_transport_g'
                value={incomingData.transport == 'true'?incomingData.nbr_transport_g:0}
                id='nbr_transport_g'
                disabled = {incomingData.transport == 'true'? false: true}
                className='box-borderpx-3 box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300'
                onChange={handelChange}
              />
            </div>
            <div className='input-group flex flex-col'>
              <label htmlFor='nbr_inscrit_f' className='mb-1 text-sm'>
                Nomber transport fille
              </label>
              <input
                type='number'
                name='nbr_transport_f'
                id='nbr_transport_f'
                value={incomingData.transport == 'true'?incomingData.nbr_transport_f:0}
                disabled = {incomingData.transport == 'true'? false: true}
                className='box-borderpx-3 box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300'
                onChange={handelChange}
              />
            </div>
          </div>
          <div className='grid grid-cols-[repeat(auto-fit,_300px)] gap-x-5 gap-y-8'>
            <div className='input-group flex flex-col'>
              <label htmlFor='internat' className='mb-1 text-sm'>
                Existe internat ?
              </label>
              <div className='flex gap-3'>
                <div class='h-10 w-full rounded border-2 border-fieldDrab-200 px-4'>
                  <label
                    htmlFor='internat1'
                    class='ml-2 flex w-full items-center gap-2 py-2 text-sm font-medium text-gray-900'
                  >
                    <input
                      id='internat1'
                      type='radio'
                      value={true}
                      checked={incomingData.internat ? incomingData.internat == 'true' ? true : false : null}
                      name='internat'
                      class='h-4 w-4 border-fieldDrab-300 bg-fieldDrab-100 accent-fieldDrab-500 focus:ring-[.5px] focus:ring-fieldDrab-500'
                      onChange={handelChange}
                    />
                    Oui
                  </label>
                </div>
                <div class='h-10 w-full rounded border-2 border-fieldDrab-200 px-4'>
                  <label
                    htmlFor='internat2'
                    class='ml-2 flex w-full items-center gap-2 py-2 text-sm font-medium text-gray-900'
                  >
                    <input
                      id='internat2'
                      type='radio'
                      value={false}
                      checked={incomingData.internat? incomingData.internat == 'false'? true : false : null}
                      name='internat'
                      class='h-4 w-4 border-fieldDrab-300 bg-fieldDrab-100 accent-fieldDrab-500 focus:ring-[.5px] focus:ring-fieldDrab-500'
                      onChange={handelChange}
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
                name='nbr_internat_g'
                id='nbr_internat_g'
                value={incomingData.internat == 'true'?incomingData.nbr_internat_g:0}
                disabled = {incomingData.internat == 'true'? false: true}
                className='box-borderpx-3 box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300'
                onChange={handelChange}
              />
            </div>
            <div className='input-group flex flex-col'>
              <label htmlFor='nbr_internat_f' className='mb-1 text-sm'>
                Nomber internat fille
              </label>
              <input
                type='number'
                name='nbr_internat_f'
                id='nbr_internat_f'
                value={incomingData.internat == 'true'?incomingData.nbr_internat_f:0}
                disabled = {incomingData.internat == 'true'? false: true}
                className='box-borderpx-3 box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300'
                onChange={handelChange}
              />
            </div>
          </div>
          <div className='grid grid-cols-[repeat(auto-fit,_300px)] gap-x-5 gap-y-8'>
            <div className='input-group flex flex-col'>
              <label htmlFor='hebergement' className='mb-1 text-sm'>
                Existe hebergement ?
              </label>
              <div className='flex gap-3'>
                <div class='h-10 w-full rounded border-2 border-fieldDrab-200 px-4'>
                  <label
                    htmlFor='hebergement1'
                    class='ml-2 flex w-full items-center gap-2 py-2 text-sm font-medium text-gray-900'
                  >
                    <input
                      id='hebergement1'
                      type='radio'
                      value={true}
                      checked={incomingData.hebergement ? incomingData.hebergement == 'true' ? true : false : null}
                      name='hebergement'
                      class='h-4 w-4 border-fieldDrab-300 bg-fieldDrab-100 accent-fieldDrab-500 focus:ring-[.5px] focus:ring-fieldDrab-500'
                      onChange={handelChange}
                    />
                    Oui
                  </label>
                </div>
                <div class='h-10 w-full rounded border-2 border-fieldDrab-200 px-4'>
                  <label
                    htmlFor='hebergement2'
                    class='ml-2 flex w-full items-center gap-2 py-2 text-sm font-medium text-gray-900'
                  >
                    <input
                      id='hebergement2'
                      type='radio'
                      value={false}
                      checked={incomingData.hebergement? incomingData.hebergement == 'false'? true : false : null}
                      name='hebergement'
                      class='h-4 w-4 border-fieldDrab-300 bg-fieldDrab-100 accent-fieldDrab-500 focus:ring-[.5px] focus:ring-fieldDrab-500'
                      onChange={handelChange}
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
                name='nbr_hebergement_g'
                id='nbr_hebergement_g'
                value={incomingData.hebergement == 'true'?incomingData.nbr_hebergement_g:0}
                disabled = {incomingData.hebergement == 'true'? false: true}
                className='box-borderpx-3 box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300'
                onChange={handelChange}
              />
            </div>
            <div className='input-group flex flex-col'>
              <label htmlFor='nbr_hebergement_f' className='mb-1 text-sm'>
                Nomber hebergement fille
              </label>
              <input
                type='number'
                name='nbr_hebergement_f'
                id='nbr_hebergement_f'
                value={incomingData.hebergement == 'true'?incomingData.nbr_hebergement_f:0}
                disabled = {incomingData.hebergement == 'true'? false: true}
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
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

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

        <div className="flex flex-wrap justify-center gap-3 mt-10">
          <button className="w-full max-w-xs bg-fieldDrab-500 text-white py-2 px-6 rounded-md hover:bg-fieldDrab-600 active:bg-fieldDrab-700 disabled:bg-fieldDrab-50 disabled:text-fieldDrab-300" onClick={() => formSwitchBehavior('forward')}>Suivant</button>
          <button className="w-full max-w-xs bg-fieldDrab-500 text-white py-2 px-6 rounded-md hover:bg-fieldDrab-600 active:bg-fieldDrab-700 disabled:bg-fieldDrab-50 disabled:text-fieldDrab-300" onClick={() => formSwitchBehavior('backward')}>retour</button>
        </div>
      </div>
    </>
  );
}
