import { faArrowLeft, faLocationDot } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { createContext, useContext, useEffect, useState } from "react";
import { realTimeStep } from "./DataEntry";
import { Link, useNavigate, useParams } from "react-router-dom";
import AuthContext from './../../../context/AuthContext';
import MapForm from "../../Map/MapForm";
import MapFormComplet from "../../Map/MapFormComplet";
// import { Button, Dialog, DialogActions, DialogContent, DialogContentText } from "@mui/material";

// api openstreetmap
const NOMINATIM_BASE_URL = 'https://nominatim.openstreetmap.org/search?';

// we will use context here as a temporary database
// it will use the function to update data in the object from each form step
const Data = createContext({
  dataCollection: {},
  isFormFilled: false,
  setIsFormFilled: () => {},
  setDataCollection: () => {},
});

export const currentLocation = createContext({
  currentloc: {latitude:'',longitude:''},
  setCurrentLoc: () => {}
})

//* Todo: first step of the form
function Form1({ ActvateAnimation }) {
  const { dataCollection, setDataCollection, setIsFormFilled, isFormFilled } =
    useContext(Data);
    const { user, authTokens, logoutUser } = useContext(AuthContext);
  //   useEffect(() => {
  //     fetch('http://127.0.0.1:8000/', {
  //       method: 'POST',

  //     })
  // })

  const [animation, setAnimation] = useState(true);
  const [formData, setFormData] = useState({
    Code_secteur: 1,
    Code_commune: 0,
    Adresse: "",
    // Type_douar: "",
    // Douar_mere: "",
    // Douar: "",
    Longitude: "",
    Latitude: "",
  });
  const [commune, setCommune] = useState(null);

  let countEmptyField = 0;

  const [curloc, setCurLoc] = useState(null)
  let locationCord = {curloc, setCurLoc}
  const [ position, setPosition ] = useState({lat:31.5333312, lon: -8.7666636});
  // const [address, setAddress] = useState("");
  const [valueAddress, setValueAddress] = useState("");
  const [listPlace, setListPlace] = useState([])

  useEffect(() => {
    setAnimation("true");
  }, [ActvateAnimation]);

  useEffect(() => {
    fetch(`http://127.0.0.1:8000/api/commune/`, {
      method: 'GET',
      headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer ' + String(authTokens?.access)
      },
      })
      .then(response => response.json())
      .then(dataCommune => setCommune(dataCommune))
      .catch(err => err.status('404') && console.log('Data not found or bad response'))
  })

  const handelChange = (e) => {
    if (e.target.type !== "radio") {
      setFormData((formData) => ({
        ...formData,
        [e.target.id]: e.target.value,
      }));
      // setAddress(e.target.value), setValueAddress(e.target.value)
    } else {
      setFormData((formData) => ({
        ...formData,
        [e.target.name]: e.target.value,
      }));
    }
    // console.log(isFinite(e.target.value));
  };

  useEffect(() => {
    setFormData({
      Code_commune: dataCollection?.Code_commune || "",
      Adresse: dataCollection?.Adresse || "",
      // Type_douar: dataCollection.Type_douar || "Douar",
      // Douar_mere: dataCollection.Douar_mere || "",
      // Douar: dataCollection.Douar || "",
      Longitude: dataCollection?.Longitude || "",
      Latitude: dataCollection?.Latitude || "",
      Code_secteur: 1,
    });
  }, [dataCollection?.Code_commune]);

  useEffect(() => {
    (formData.Latitude)&&
    fetch(`https://nominatim.openstreetmap.org/search.php?q=${formData?.Latitude},${formData?.Longitude}&polygon_geojson=1&format=json`)
    .then(response => response.json())
      .then(results => {
        // console.log(results);
        setFormData( data => ({...data,Adresse: results[0]?.display_name}))
  }) 
  },[formData.Latitude, formData.Longitude])

  useEffect(() => {
    Object.entries(formData).map((data, i) => {
      if (i > i - 1) {
        // if (data[1] === "Douar") {
        //   countEmptyField -= 1;
        // }
        if (data[1] == "") {
          countEmptyField += 1;
        }
      } else {
        // if (data[0]['Douar_mere'] && data[1] !== '') {
        countEmptyField -= 1;
      }
    });

    if (countEmptyField == 0) {
      setDataCollection((dataCollection) => ({
        ...dataCollection,
        ...formData,
      }));
      setIsFormFilled((isFormFilled) => (isFormFilled = true));
    } else {
      setIsFormFilled((isFormFilled) => (isFormFilled = false));
    }
  }, [formData]);

  useEffect(() => {
    if (formData["Type_douar"] === "Douar") {
      setFormData((formData) => ({ ...formData, Douar_mere: "" }));
    } else {
      dataCollection.Douar_mere === "" &&
        setFormData((formData) => ({ ...formData, Douar_mere: "" }));
      dataCollection.Douar === "" &&
        setFormData((formData) => ({ ...formData, Douar: "" }));
    }
  }, [formData["Type_douar"]]);


  // const [coordinate, setCoordinate] = useState({
  //     lat: "",
  //     lng: ""
  // });

  useEffect(() => {
    curloc&&setFormData((data) => ({...data,
      Latitude: curloc?.latitude,
      Longitude: curloc?.longitude
    }))
    curloc&&setPosition({lat:curloc?.latitude,lon:curloc?.longitude})
  },[curloc])

  const childToParent1 = (coord) => {
      setFormData((data) => ({...data,
          Latitude: coord.lat,
          Longitude: coord.lng
      }))
    }

  // debut search


  useEffect(()=>{
      const params = {
          q: formData.Adresse,
          format: 'json',
          addressdetails: 1,
          polygon_geojson: 0
      };

      const queryString = new URLSearchParams(params).toString();
      const requestOption = {
          method: "GET",
          redirect: "follow"
      };

      fetch(`${NOMINATIM_BASE_URL}${queryString}`, requestOption)
          .then((response)=> response.text())
          .then((result)=>{
              // console.log(JSON.parse(result))
              setListPlace(JSON.parse(result))
          })
          .catch((err)=>console.log("err: ", err))
  },[formData.Adresse])

  // console.log(position)
  //fin search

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
      <div className='form-container grid gap-10'>
        <div className='flex w-full min-w-sm md:min-w-[350px] flex-col gap-5'>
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
            <label htmlFor='Code_commune' className='mb-1'>
              Commune
            </label>
            <select
              name='Code_commune'
              id='Code_commune'
              value={formData.Code_commune || ""}
              className='box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300'
              onChange={handelChange}
            >
              <option value='' disabled>
                Selectionner un choix
              </option>
              {commune?.map((data, i) => <option value={data.id} key={i}>{ data.Commune_fr }</option>)}
            </select>
          </div>
          <div className='input-group relative flex flex-col'>
            <label htmlFor='Adresse' className='mb-1 text-sm'>
              Adresse
            </label>
            <input
              type='text'
              name='Adresse'
              id='Adresse'
              value={formData.Adresse || ""}
              // value={valueAddress}
              className='box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300'
              onChange={handelChange}
            />

          <div className={`absolute top-full bg-white border-2 border-slate-200 rounded-md space-y-3 p-5 mt-2 ${listPlace.length > 1? 'block' : 'hidden'} w-full max-h-56 overflow-y-scroll`}>
              {listPlace.map((item)=>{
                return(
                  <ul key={item.osm_id} style={{listStyle:"none", listStyleImage: "url('../../src/assets/iconMarker/douar.png')"}}>
                      <li onClick={()=>{setValueAddress(item.display_name), setPosition(item), setListPlace([]), setFormData(data => ({...data, Adresse:item.display_name}))}}>{item.display_name}</li>
                  </ul>
                  ) 
              })
              }   
          </div>
          </div>
          {/* <div className='input-group flex flex-col gap-2'>
            <label htmlFor='Type_douar' className='mb-1'>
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
                    value='Douar'
                    name='Type_douar'
                    checked={formData.Type_douar === "Douar" && true}
                    className='h-4 w-4 border-fieldDrab-300 bg-fieldDrab-100 accent-fieldDrab-500 focus:ring-[.5px] focus:ring-fieldDrab-500'
                    onChange={handelChange}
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
                    name='Type_douar'
                    checked={formData.Type_douar === "sous douar" && true}
                    className='h-4 w-4 border-fieldDrab-300 bg-fieldDrab-100 accent-fieldDrab-500 focus:ring-[.5px] focus:ring-fieldDrab-500'
                    onChange={ handelChange}
                  />
                  Sous douar
                </label>
              </div>
            </div>
          </div>

          {formData.Type_douar === "Douar" ? (
            <div className='input-group flex flex-col'>
              <label htmlFor='Douar' className='mb-1'>
                Douar
              </label>
              <select
                name='Douar'
                id='Douar'
                value={formData.Douar || ""}
                className='box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300'
                onChange={handelChange}
              >
                <option value='' disabled>
                  Selectionner un choix
                </option>
                <option value='1'>Gmassa</option>
              </select>
            </div>
          ) : (
            <>
              <div className='input-group flex flex-col'>
                <label htmlFor='Douar_mere' className='mb-1'>
                  Douar mère
                </label>
                <select
                  name='Douar_mere'
                  id='Douar_mere'
                  value={formData.Douar_mere || ""}
                  className='box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300'
                  onChange={handelChange}
                >
                  <option value='' disabled>
                    Selectionner un choix
                  </option>
                  <option value='1'>Gmassa</option>
                </select>
              </div>
              <div className='input-group flex flex-col'>
                <label htmlFor='Douar' className='mb-1'>
                  Sous douar
                </label>
                <select
                  type='text'
                  name='Douar'
                  id='Douar'
                  value={formData.Douar || ""}
                  className='box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300'
                  onChange={handelChange}
                >
                  <option value='' disabled>
                    Selectionner un choix
                  </option>
                  <option value='1'>Gmassa</option>
                </select>
              </div>
            </>
          )} */}
          <hr className="my-3" />
          <div className='localisation grid grid-cols-2 gap-3'>
            <span className='col-span-2 flex items-center justify-between gap-3'>
              <p className='text-sm'>Click sur la cart pour marquer l‘etablissement :</p>
              <FontAwesomeIcon
                icon={faLocationDot}
                className='h-5 w-5 rounded-md bg-fieldDrab-100 p-2 text-fieldDrab-500'
              />
            </span>
            {/* <div className='input-group flex flex-col'>
              <label htmlFor='Longitude' className='mb-1'>
                Longitude
              </label>
              <input
                type='number'
                name='long'
                id='Longitude'
                value={formData.Longitude || ""}
                className='box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300'
                onChange={handelChange}
              />
            </div> */}
            <div className='input-group flex flex-col'>
              <label htmlFor='Latitude' className='mb-1'>
              Latitude
              </label>
              <input
                type='number'
                name='Latitude'
                id='Latitude'
                value={formData.Latitude || ""}
                // value={coordinate.lat}
                className='box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300'
                onChange={handelChange}
              />
            </div>
            <div className='input-group flex flex-col'>
              <label htmlFor='Longitude' className='mb-1'>
                Longitude
              </label>
              <input
                type='number'
                name='long'
                id='Longitude'
                value={formData.Longitude || ""}
                // value={coordinate.lng}
                className='box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300'
                onChange={handelChange}
              />
            </div>
          </div>
        </div>
        <div className='map h-full w-full bg-slate-100' >
            <currentLocation.Provider value={locationCord}>
              <div className='h-full w-full'><MapForm childToParent1={childToParent1} pos={position} /></div>
            </currentLocation.Provider>
        </div>
      </div>
    </div>
  );
}

//* Todo: second step of the form
function Form2({ ActvateAnimation }) {
  const { dataCollection, setDataCollection, setIsFormFilled, isFormFilled } =
    useContext(Data);

  const [animation, setAnimation] = useState(false);
  const [formData, setFormData] = useState({
    Code_gresa: "",
    Code_etab_edu: "",
    Etablissement_fr: "",
    Etablissement_ar: "",
    Telephone: "",
    Fax: "",
    Email: "",
    // Code_secteur: "education",
    Fonctionne: "oui",
  });
  let countEmptyField = 0;

  useEffect(() => {
    setAnimation("true");
  }, [ActvateAnimation]);

  // this function handel any change in the form
  const handelChange = (e) => {
    // check if the input is radio type
    if (e.target.type !== "radio") {
      // check if the input is number type
      // update state so data that has this type will be stored as integer
      // if (e.target.type === "number") {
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
  };

  useEffect(() => {
    setFormData({
      Code_etab_edu: dataCollection.Code_etab_edu || "",
      Code_gresa: dataCollection.Code_gresa || "",
      Etablissement_fr: dataCollection.Etablissement_fr || "",
      Etablissement_ar: dataCollection.Etablissement_ar || "",
      Telephone: dataCollection.Telephone || "",
      Fax: dataCollection.Fax || "",
      Email: dataCollection.Email || "",
      Code_secteur: 1,
      Fonctionne: dataCollection.Fonctionne || "oui",
    });
  }, []);

  // update data in the context
  useEffect(() => {
    Object.entries(formData).map((data, i) => {
      if (i > i - 1) {
        if (data[1] === "") {
          countEmptyField += 1;
        }
      } else {
        countEmptyField -= 1;
      }
    });
    // console.log(countEmptyField);
    if (countEmptyField == 0) {
      setDataCollection((dataCollection) => ({
        ...dataCollection,
        ...formData,
      }));
      setIsFormFilled((isFormFilled) => (isFormFilled = true));
    } else {
      setIsFormFilled((isFormFilled) => (isFormFilled = false));
    }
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

      <div className='fieldset grid justify-center md:justify-start grid-cols-[repeat(auto-fit,minmax(0,450px))] md:grid-cols-[repeat(auto-fit,_300px)] gap-y-8 gap-x-5'>
        <div className='input-group flex flex-col'>
          <label htmlFor='Code_etab_edu' className='CodeEtablissement mb-1 text-sm'>Code Etablissement</label>
          <input
            type='text'
            name='Code_etab_edu'
            id='Code_etab_edu'
            value={formData.Code_etab_edu}
            className='box-borderpx-3 box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300'
            onChange={handelChange}
          />
        </div>
        <div className='input-group flex flex-col'>
          <label htmlFor='Code_gresa' className='gresa mb-1 text-sm'>Code GRESA</label>
          <input
            type='text'
            maxLength={10}
            name='Code_gresa'
            id='Code_gresa'
            value={formData.Code_gresa}
            className='box-borderpx-3 box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300'
            onChange={handelChange}
          />
        </div>
        <div className='input-group flex flex-col'>
          <label htmlFor='Etablissement_fr' className='mb-1 text-sm'>
            Nom établissement en français
          </label>
          <input
            type='text'
            name='Etablissement_fr'
            id='Etablissement_fr'
            value={formData.Etablissement_fr}
            className='box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300'
            onChange={handelChange}
          />
        </div>
        <div className='input-group flex flex-col'>
          <label htmlFor='Etablissement_ar' className='mb-1 text-sm'>
            Nom établissement en arabe
          </label>
          <input
            type='text'
            name='Etablissement_ar'
            id='Etablissement_ar'
            value={formData.Etablissement_ar}
            className='box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300'
            onChange={handelChange}
          />
        </div>
        <div className='input-group flex flex-col'>
          <label htmlFor='Telephone' className='mb-1 text-sm'>
            Télèphone
          </label>
          <input
            type='tel'
            name='Telephone'
            id='Telephone'
            value={formData.Telephone}
            className='box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300'
            onChange={handelChange}
          />
        </div>
        <div className='input-group flex flex-col'>
          <label htmlFor='Fax' className='mb-1 text-sm'>
            Fax
          </label>
          <input
            type='tel'
            name='Fax'
            id='Fax'
            value={formData.Fax}
            className='box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300'
            onChange={handelChange}
          />
        </div>
        <div className='input-group flex flex-col'>
          <label htmlFor='Email' className='mb-1 text-sm'>
            Email
          </label>
          <input
            type='Email'
            name='Email'
            id='Email'
            value={formData.Email}
            className='box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300'
            onChange={handelChange}
          />
        </div>
        {/* input group for the transporation */}
        <div className='input-group flex flex-col'>
          <label htmlFor='Fonctionne' className='mb-1 text-sm'>
            Fonctionne
          </label>
          <div className='flex gap-3'>
            <div className='h-10 w-full rounded border-2 border-fieldDrab-200 px-4'>
              <label
                htmlFor='oui'
                className='ml-2 flex w-full items-center gap-2 py-2 text-sm font-medium text-gray-900'
              >
                <input
                  id='oui'
                  type='radio'
                  value={"oui"}
                  checked={formData.Fonctionne === "oui" && true}
                  name='Fonctionne'
                  className='h-4 w-4 border-fieldDrab-300 bg-fieldDrab-100 accent-fieldDrab-500 focus:ring-[.5px] focus:ring-fieldDrab-500'
                  onChange={handelChange}
                  // onClick={() =>
                  //   (transportExists.current.transport =
                  //     !transportExists.current.transport)
                  // }
                />
                Oui
              </label>
            </div>
            <div className='h-10 w-full rounded border-2 border-fieldDrab-200 px-4'>
              <label
                htmlFor='non'
                className='ml-2 flex w-full items-center gap-2 py-2 text-sm font-medium text-gray-900'
              >
                <input
                  id='non'
                  type='radio'
                  value={"non"}
                  checked={formData.Fonctionne === "non" && true}
                  name='Fonctionne'
                  className='h-4 w-4 border-fieldDrab-300 bg-fieldDrab-100 accent-fieldDrab-500 focus:ring-[.5px] focus:ring-fieldDrab-500'
                  onChange={handelChange}
                  // onClick={() =>
                  //   (transportExists.current.transport =
                  //     !transportExists.current.transport)
                  // }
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

//* Todo: third step of the form
function Form3({ ActvateAnimation }) {
  const { dataCollection, setDataCollection, setIsFormFilled, isFormFilled } =
    useContext(Data);

  const [animation, setAnimation] = useState(false);
  const [formData, setFormData] = useState({
    Nbr_enseignant_h: "",
    Nbr_enseignant_f: "",
    Nbr_inscrit_g: "",
    Nbr_inscrit_f: "",
    Existe_transport: "oui",
    Transport_g: "",
    Transport_f: "",
    Existe_internat: "oui",
    Internat_g: "",
    Internat_f: "",
    Existe_hebergement: "oui",
    Hebergement_g: "",
    Hebergement_f: "",
  });

  let countEmptyField = 0;

  useEffect(() => {
    setAnimation("true");
  }, [ActvateAnimation]);

  const handelChange = (e) => {
    // check if the input is radio type
    if (e.target.type !== "radio") {
      // check if the input is number type
      // update state so data that has this type will be stored as integer
      // if (e.target.type === "number") {
      setFormData((formData) => ({
        ...formData,
        [e.target.id]:
          e.target.type === "number" ? e.target.valueAsNumber : e.target.value,
      }));
    } else {
      setFormData((formData) => ({
        ...formData,
        [e.target.name]: e.target.value,
      }));
    }

    // check if the boolean property of the useRef that is selected in the input is false
    // intialise all property to a default value
    // update the state with the recent updated object
  };

  useEffect(() => {
    setFormData({
      Nbr_enseignant_h: dataCollection.Nbr_enseignant_h || 0,
      Nbr_enseignant_f: dataCollection.Nbr_enseignant_f || 0,
      Nbr_inscrit_g: dataCollection.Nbr_inscrit_g || 0,
      Nbr_inscrit_f: dataCollection.Nbr_inscrit_f || 0,
      Existe_transport: dataCollection.Existe_transport || "oui",
      Transport_g: dataCollection.Transport_g || 0,
      Transport_f: dataCollection.Transport_f || 0,
      Existe_internat: dataCollection.Existe_internat || "oui",
      Internat_g: dataCollection.Internat_g || 0,
      Internat_f: dataCollection.Internat_f || 0,
      Existe_hebergement: dataCollection.Existe_hebergement || "oui",
      Hebergement_g: dataCollection.Hebergement_g || 0,
      Hebergement_f: dataCollection.Hebergement_f || 0,
    });
  }, []);

  // update data in the context
  useEffect(() => {
    Object.entries(formData).map((data, i) => {
      if (i > i - 1) {
        if (data[1] === "non") {
          countEmptyField -= 2;
        }
        if (
          data[1] === "oui" &&
          (Object.entries(formData)[i + 1][1] === 0 ||
            Object.entries(formData)[i + 2][1] === 0)
        ) {
          countEmptyField -= 1;
        }
        if (data[1] === 0) {
          countEmptyField += 1;
        }
      } else {
        countEmptyField -= 1;
      }
    });
    // console.log(countEmptyField);
    if (countEmptyField == 0) {
      setDataCollection((dataCollection) => ({
        ...dataCollection,
        ...formData,
      }));
      setIsFormFilled((isFormFilled) => (isFormFilled = true));
    } else {
      setIsFormFilled((isFormFilled) => (isFormFilled = false));
    }
  }, [formData]);

  useEffect(() => {
    setFormData((formData) =>
      formData.Existe_transport === "non"
        ? { ...formData, Transport_g: 0, Transport_f: 0 }
        : { ...formData }
    );
    setFormData((formData) =>
      formData.Existe_internat === "non"
        ? { ...formData, Internat_g: 0, Internat_f: 0 }
        : { ...formData }
    );
    setFormData((formData) =>
      formData.Existe_hebergement === "non"
        ? { ...formData, Hebergement_g: 0, Hebergement_f: 0 }
        : { ...formData }
    );
  }, [
    formData.Existe_transport,
    formData.Existe_internat,
    formData.Existe_hebergement,
  ]);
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
      <div className='fieldset grid max-md:justify-center gap-y-8'>
        <div className='grid grid-cols-[repeat(auto-fit,minmax(0,450px))] md:grid-cols-[repeat(auto-fit,_300px)] gap-x-5 gap-y-8'>
          <div className='input-group flex flex-col'>
            <label htmlFor='Nbr_enseignant_h' className='mb-1 text-sm'>
              Nomber enseignants homme
            </label>
            <input
              type='number'
              min={0}
              name='Nbr_enseignant_h'
              id='Nbr_enseignant_h'
              value={formData.Nbr_enseignant_h}
              className='box-borderpx-3 box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300'
              onChange={handelChange}
            />
          </div>
          <div className='input-group flex flex-col'>
            <label htmlFor='Nbr_enseignant_f' className='mb-1 text-sm'>
              Nomber enseignants femme
            </label>
            <input
              type='number'
              min={0}
              name='Nbr_enseignant_f'
              id='Nbr_enseignant_f'
              value={formData.Nbr_enseignant_f}
              className='box-borderpx-3 box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300'
              onChange={handelChange}
            />
          </div>
        </div>

        <div className='grid grid-cols-[repeat(auto-fit,minmax(0,450px))] md:grid-cols-[repeat(auto-fit,_300px)] gap-x-5 gap-y-8'>
          <div className='input-group flex flex-col'>
            <label htmlFor='Nbr_inscrit_g' className='mb-1 text-sm'>
              Nomber inscrits garçon
            </label>
            <input
              type='number'
              min={0}
              name='Nbr_inscrit_g'
              id='Nbr_inscrit_g'
              value={formData.Nbr_inscrit_g}
              className='box-borderpx-3 box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300'
              onChange={handelChange}
            />
          </div>
          <div className='input-group flex flex-col'>
            <label htmlFor='Nbr_inscrit_f' className='mb-1 text-sm'>
              Nomber inscrit fille
            </label>
            <input
              type='number'
              min={0}
              name='Nbr_inscrit_f'
              id='Nbr_inscrit_f'
              value={formData.Nbr_inscrit_f}
              className='box-borderpx-3 box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300'
              onChange={handelChange}
            />
          </div>
        </div>

        {/* input group for the transporation */}
        <div className='grid grid-cols-[repeat(auto-fit,minmax(0,450px))] md:grid-cols-[repeat(auto-fit,_300px)] gap-x-5 gap-y-8'>
          <div className='input-group flex flex-col'>
            <label htmlFor='Existe_transport' className='mb-1 text-sm'>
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
                    value='oui'
                    checked={formData.Existe_transport === "oui" && true}
                    name='Existe_transport'
                    className='h-4 w-4 border-fieldDrab-300 bg-fieldDrab-100 accent-fieldDrab-500 focus:ring-[.5px] focus:ring-fieldDrab-500'
                    onChange={handelChange}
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
                    name='Existe_transport'
                    type='radio'
                    value='non'
                    checked={formData.Existe_transport === "non" && true}
                    className='h-4 w-4 border-fieldDrab-300 bg-fieldDrab-100 accent-fieldDrab-500 focus:ring-[.5px] focus:ring-fieldDrab-500'
                    onChange={handelChange}
                  />
                  Non
                </label>
              </div>
            </div>
          </div>
          <div className='input-group flex flex-col'>
            <label htmlFor='Transport_g' className='mb-1 text-sm'>
              Nomber transport garçon
            </label>
            <input
              type='number'
              min={0}
              name='Transport_g'
              id='Transport_g'
              value={formData.Transport_g}
              disabled={formData.Existe_transport !== "oui" && true}
              className='box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300 disabled:border-fieldDrab-400 disabled:text-gray-500'
              onChange={handelChange}
            />
          </div>
          <div className='input-group flex flex-col'>
            <label htmlFor='Transport_f' className='mb-1 text-sm'>
              Nomber transport fille
            </label>
            <input
              type='number'
              min={0}
              name='Transport_f'
              id='Transport_f'
              value={formData.Transport_f}
              disabled={formData.Existe_transport !== "oui" && true}
              className='box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300 disabled:border-fieldDrab-400 disabled:text-gray-500'
              onChange={handelChange}
            />
          </div>
        </div>

        {/* input group for the internat */}
        <div className='grid grid-cols-[repeat(auto-fit,minmax(0,450px))] md:grid-cols-[repeat(auto-fit,_300px)] gap-x-5 gap-y-8'>
          <div className='input-group flex flex-col'>
            <label htmlFor='Existe_internat' className='mb-1 text-sm'>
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
                    value='oui'
                    checked={formData.Existe_internat === "oui" && true}
                    name='Existe_internat'
                    className='h-4 w-4 border-fieldDrab-300 bg-fieldDrab-100 accent-fieldDrab-500 focus:ring-[.5px] focus:ring-fieldDrab-500'
                    onChange={handelChange}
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
                    value='non'
                    checked={formData.Existe_internat === "non" && true}
                    name='Existe_internat'
                    className='h-4 w-4 border-fieldDrab-300 bg-fieldDrab-100 accent-fieldDrab-500 focus:ring-[.5px] focus:ring-fieldDrab-500'
                    onChange={handelChange}
                  />
                  Non
                </label>
              </div>
            </div>
          </div>
          <div className='input-group flex flex-col'>
            <label htmlFor='Internat_g' className='mb-1 text-sm'>
              Nomber internat garçon
            </label>
            <input
              type='number'
              min={0}
              name='Internat_g'
              id='Internat_g'
              value={formData.Internat_g}
              disabled={formData.Existe_internat !== "oui" && true}
              className='box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300 disabled:border-fieldDrab-400 disabled:text-gray-500'
              onChange={handelChange}
            />
          </div>
          <div className='input-group flex flex-col'>
            <label htmlFor='Internat_f' className='mb-1 text-sm'>
              Nomber internat fille
            </label>
            <input
              type='number'
              min={0}
              name='Internat_f'
              id='Internat_f'
              value={formData.Internat_f}
              disabled={formData.Existe_internat !== "oui" && true}
              className='box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300 disabled:border-fieldDrab-400 disabled:text-gray-500'
              onChange={handelChange}
            />
          </div>
        </div>

        {/* input group for the hosting */}
        <div className='grid grid-cols-[repeat(auto-fit,minmax(0,450px))] md:grid-cols-[repeat(auto-fit,_300px)] gap-x-5 gap-y-8'>
          <div className='input-group flex flex-col'>
            <label htmlFor='Existe_hebergement' className='mb-1 text-sm'>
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
                    value='oui'
                    checked={formData.Existe_hebergement === "oui" && true}
                    name='Existe_hebergement'
                    className='h-4 w-4 border-fieldDrab-300 bg-fieldDrab-100 accent-fieldDrab-500 focus:ring-[.5px] focus:ring-fieldDrab-500'
                    onChange={handelChange}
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
                    value='non'
                    checked={formData.Existe_hebergement === "non" && true}
                    name='Existe_hebergement'
                    className='h-4 w-4 border-fieldDrab-300 bg-fieldDrab-100 accent-fieldDrab-500 focus:ring-[.5px] focus:ring-fieldDrab-500'
                    onChange={handelChange}
                  />
                  Non
                </label>
              </div>
            </div>
          </div>
          <div className='input-group flex flex-col'>
            <label htmlFor='Hebergement_g' className='mb-1 text-sm'>
              Nomber hebergement garçon
            </label>
            <input
              type='number'
              min={0}
              name='Hebergement_g'
              id='Hebergement_g'
              value={formData.Hebergement_g}
              disabled={formData.Existe_hebergement !== "oui" && true}
              className='box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300 disabled:border-fieldDrab-400 disabled:text-gray-500'
              onChange={handelChange}
            />
          </div>
          <div className='input-group flex flex-col'>
            <label htmlFor='Hebergement_f' className='mb-1 text-sm'>
              Nomber hebergement fille
            </label>
            <input
              type='number'
              min={0}
              name='Hebergement_f'
              id='Hebergement_f'
              value={formData.Hebergement_f}
              disabled={formData.Existe_hebergement !== "oui" && true}
              className='box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300 disabled:border-fieldDrab-400 disabled:text-gray-500'
              onChange={handelChange}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

//* Todo: forth step of the form
function Form4({ ActvateAnimation }) {
  const { dataCollection, setDataCollection, setIsFormFilled, isFormFilled } =
    useContext(Data);

  const [animation, setAnimation] = useState(false);
  const [checkedSecteurEtab, setCheckedSecteurEtab] = useState({
    Secteur_etab: 0,
  });
  // const [checkedNiveauEdu, setCheckedNiveauEdu] = useState({ Niveau_education: [] });
  const [checkedNiveauEdu, setCheckedNiveauEdu] = useState({ Niveau_education: 0 });

  let newState;

  useEffect(() => {
    setAnimation("true");
  }, [ActvateAnimation]);

  // check if the boolean property of the useRef that is selected in the input is false
  // intialise all property to a default value
  // update the state with the recent updated object

  useEffect(() => {
    setCheckedSecteurEtab((prev) => ({
      ...prev,
      Secteur_etab: dataCollection.Secteur_etab || "",
    }));

    setCheckedNiveauEdu((prev) => ({
      ...prev,
      Niveau_education: dataCollection.Niveau_education || "",
    }));

    // setCheckedNiveauEdu((prev) => ({ Niveau_education: dataCollection?.Niveau_education?.split(',') || [] }))
  }, []);

  // update data in the context
  useEffect(() => {
    if (
      checkedSecteurEtab.Secteur_etab !== "" &&
      checkedNiveauEdu.Niveau_education !== ""
    ) {
      setDataCollection((dataCollection) => ({
        ...dataCollection,
        ...checkedSecteurEtab,
        ...checkedNiveauEdu,
      }));
      setIsFormFilled((isFormFilled) => (isFormFilled = true));
    } else {
      setIsFormFilled((isFormFilled) => (isFormFilled = false));
    }
    // console.log(checkedNiveauEdu.Niveau_education[0] !== undefined);

    // console.log(Public.current.id == checkedSecteurEtab.Secteur_etab);
  }, [checkedSecteurEtab, checkedNiveauEdu]);

  // const handelChangeNature = (e) => {
  //   if (e.target.checked) {
  //     setCheckedNiveauEdu((prev) => ({ [e.target.name]: [...prev.Niveau_education, e.target.value] }))
  //     // console.log(checkedNiveauEdu);

  //   } else {
  //     newState = checkedNiveauEdu.Niveau_education.filter((niveau) => {
  //       return niveau !== e.target.value
  //     })
  //     setCheckedNiveauEdu(({ [e.target.name]: [...newState] }))
  //   }
  // }

  const handelChangeSecteur = (e) => {
    setCheckedSecteurEtab({ [e.target.name]: parseInt(e.target.value) });
  };
  const handelChangeNature = (e) => {
    setCheckedNiveauEdu({ [e.target.name]: parseInt(e.target.value) });
  };

  return (
    <div
      className={`${
        animation ? "opacity-100" : "opacity-0"
      } space-y-6 opacity-0 transition-all duration-500 ease-in`}
    >
      {/* {console.log(CheckForSelectedSecteur())} */}

      <div className='space-y-2'>
        <h1 className='text-4xl font-semibold'>
          Choisir le secteur et nature d'education
        </h1>
        <h3 className='text-base'>
          veuillez saisir tout les information sous-dessous
        </h3>
      </div>
      {/* grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 */}
      <div>
        <div>
          <p className='my-6 w-full max-w-xs text-lg'>
            Sélectionner le secteur d’etablissement
          </p>
          <div className='secteur mt-5 grid w-full grid-cols-1 md:grid-cols-[repeat(auto-fit,_300px)] gap-6'>
            {/* <div className="secteur flex flex-wrap gap-6 mt-5"> */}
            <span className='input-group flex items-center justify-center'>
              <input
                type='radio'
                id='Public'
                name='Secteur_etab'
                value={1}
                className='peer hidden'
                checked={
                  (checkedSecteurEtab?.Secteur_etab === 1 && true) || false
                }
                onChange={handelChangeSecteur}
              />
              <label
                htmlFor='Public'
                className='inline-flex h-full w-full items-center justify-center rounded-md bg-[#F9F0D6] px-12 py-3 text-center text-black peer-checked:bg-fieldDrab-500 peer-checked:text-white'
              >
                Public
              </label>
            </span>
            <span className='input-group flex items-center justify-center'>
              <input
                type='radio'
                id='Prive'
                name='Secteur_etab'
                value={2}
                className='peer hidden'
                checked={
                  (checkedSecteurEtab?.Secteur_etab === 2 && true) || false
                }
                onChange={handelChangeSecteur}
              />
              <label
                htmlFor='Prive'
                className='inline-flex h-full w-full items-center justify-center rounded-md bg-[#F9F0D6] px-12 py-3 text-center text-black peer-checked:bg-fieldDrab-500 peer-checked:text-white'
              >
                Privé
              </label>
            </span>
            <span className='input-group flex items-center justify-center'>
              <input
                type='radio'
                id='Traditionnel'
                name='Secteur_etab'
                value={3}
                className='peer hidden'
                checked={
                  (checkedSecteurEtab?.Secteur_etab === 3 && true) || false
                }
                onChange={handelChangeSecteur}
              />
              <label
                htmlFor='Traditionnel'
                className='inline-flex h-full w-full items-center justify-center rounded-md bg-[#F9F0D6] px-12 py-3 text-center text-black peer-checked:bg-fieldDrab-500 peer-checked:text-white'
              >
                Traditionnel
              </label>
            </span>
            <span className='input-group flex items-center justify-center'>
              <input
                type='radio'
                id='Autonome'
                name='Secteur_etab'
                value={4}
                className='peer hidden'
                checked={
                  (checkedSecteurEtab?.Secteur_etab === 4 && true) || false
                }
                onChange={handelChangeSecteur}
              />
              <label
                htmlFor='Autonome'
                className='inline-flex h-full w-full items-center justify-center rounded-md bg-[#F9F0D6] px-12 py-3 text-center text-black peer-checked:bg-fieldDrab-500 peer-checked:text-white'
              >
                Autonome
              </label>
            </span>
            <span className='input-group flex items-center justify-center'>
              <input
                type='radio'
                id='Communautaire'
                name='Secteur_etab'
                value={5}
                className='peer hidden'
                checked={
                  (checkedSecteurEtab?.Secteur_etab === 5 && true) || false
                }
                onChange={handelChangeSecteur}
              />
              <label
                htmlFor='Communautaire'
                className='inline-flex h-full w-full items-center justify-center rounded-md bg-[#F9F0D6] px-12 py-3 text-center text-black peer-checked:bg-fieldDrab-500 peer-checked:text-white'
              >
                Communautaire
              </label>
            </span>
          </div>
        </div>
        <div>
          <p className='my-6 w-full max-w-xs text-lg'>
            Sélectionner le niveau d’education
          </p>
          <div className='nature mt-5 grid w-full grid-cols-1 md:grid-cols-[repeat(auto-fit,_300px)] gap-6'>
            {/* <span className="input-group flex justify-center items-center">
              <input type="checkbox" id='Creche' name='Niveau_education' value='La crèche' className="hidden peer" checked={checkedNiveauEdu?.Niveau_education?.find((value) => value === 'La crèche')&& true || false} onChange={handelChangeNature} />
                <label htmlFor='Creche' className="inline-flex justify-center items-center rounded-md text-center peer-checked:bg-fieldDrab-500 peer-checked:text-white bg-[#F9F0D6] text-black w-full h-full px-12 py-3">
                      La crèche
                </label>
            </span>
            <span className="input-group flex justify-center items-center">
                <input type="checkbox" id='Pre-scolaire' name='Niveau_education' value='Pré Scolaire' className="hidden peer" checked={checkedNiveauEdu?.Niveau_education?.find((value) => value === 'Pré Scolaire')&& true || false} onChange={handelChangeNature} />
                <label htmlFor='Pre-scolaire' className="inline-flex justify-center items-center rounded-md text-center peer-checked:bg-fieldDrab-500 peer-checked:text-white bg-[#F9F0D6] text-black w-full h-full px-12 py-3">
                      Pré Scolaire
                </label>
            </span>
            <span className="input-group flex justify-center items-center">
                <input type="checkbox" id='Primaire' name='Niveau_education' value='Primaire' className="hidden peer" checked={checkedNiveauEdu?.Niveau_education?.find((value) => value === 'Primaire')&& true || false} onChange={handelChangeNature} />
                <label htmlFor='Primaire' className="inline-flex justify-center items-center rounded-md text-center peer-checked:bg-fieldDrab-500 peer-checked:text-white bg-[#F9F0D6] text-black w-full h-full px-12 py-3">
                      Primaire
                </label>
            </span>
            <span className="input-group flex justify-center items-center">
                <input type="checkbox" id='College' name='Niveau_education' value={1} className="hidden peer" checked={checkedNiveauEdu?.Niveau_education?.find((value) => value === '1')&& true || false} onChange={handelChangeNature} />
                <label htmlFor='College' className="inline-flex justify-center items-center rounded-md text-center peer-checked:bg-fieldDrab-500 peer-checked:text-white bg-[#F9F0D6] text-black w-full h-full px-12 py-3">
                      Collége
                </label>
            </span>
            <span className="input-group flex justify-center items-center">
                <input type="checkbox" id='Lycee' name='Niveau_education' value='Lycée' className="hidden peer" checked={checkedNiveauEdu?.Niveau_education?.find((value) => value === 'Lycée')&& true || false} onChange={handelChangeNature} />
                <label htmlFor='Lycee' className="inline-flex justify-center items-center rounded-md text-center peer-checked:bg-fieldDrab-500 peer-checked:text-white bg-[#F9F0D6] text-black w-full h-full px-12 py-3">
                      Lycée
                </label>
            </span> */}
            <span className='input-group flex items-center justify-center'>
              <input
                type='checkbox'
                id='Creche'
                name='Niveau_education'
                value={1}
                className='peer hidden'
                checked={(checkedNiveauEdu?.Niveau_education === 1 && true) || false}
                onChange={handelChangeNature}
              />
              <label
                htmlFor='Creche'
                className='inline-flex h-full w-full items-center justify-center rounded-md bg-[#F9F0D6] px-12 py-3 text-center text-black peer-checked:bg-fieldDrab-500 peer-checked:text-white'
              >
                La crèche
              </label>
            </span>
            <span className='input-group flex items-center justify-center'>
              <input
                type='checkbox'
                id='Prescolaire'
                name='Niveau_education'
                value={2}
                className='peer hidden'
                checked={(checkedNiveauEdu?.Niveau_education === 2 && true) || false}
                onChange={handelChangeNature}
              />
              <label
                htmlFor='Prescolaire'
                className='inline-flex h-full w-full items-center justify-center rounded-md bg-[#F9F0D6] px-12 py-3 text-center text-black peer-checked:bg-fieldDrab-500 peer-checked:text-white'
              >
                Préscolaire
              </label>
            </span>
            <span className='input-group flex items-center justify-center'>
              <input
                type='checkbox'
                id='primaire'
                name='Niveau_education'
                value={3}
                className='peer hidden'
                checked={(checkedNiveauEdu?.Niveau_education === 3 && true) || false}
                onChange={handelChangeNature}
              />
              <label
                htmlFor='primaire'
                className='inline-flex h-full w-full items-center justify-center rounded-md bg-[#F9F0D6] px-12 py-3 text-center text-black peer-checked:bg-fieldDrab-500 peer-checked:text-white'
              >
                Primaire
              </label>
            </span>
            <span className='input-group flex items-center justify-center'>
              <input
                type='checkbox'
                id='sec_collegial'
                name='Niveau_education'
                value={4}
                className='peer hidden'
                checked={(checkedNiveauEdu?.Niveau_education === 4 && true) || false}
                onChange={handelChangeNature}
              />
              <label
                htmlFor='sec_collegial'
                className='inline-flex h-full w-full items-center justify-center rounded-md bg-[#F9F0D6] px-12 py-3 text-center text-black peer-checked:bg-fieldDrab-500 peer-checked:text-white'
              >
                Secondaire collégial
              </label>
            </span>
            <span className='input-group flex items-center justify-center'>
              <input
                type='checkbox'
                id='sec_qualifiant'
                name='Niveau_education'
                value={5}
                className='peer hidden'
                checked={(checkedNiveauEdu?.Niveau_education === 5 && true) || false}
                onChange={handelChangeNature}
              />
              <label
                htmlFor='sec_qualifiant'
                className='inline-flex h-full w-full items-center justify-center rounded-md bg-[#F9F0D6] px-12 py-3 text-center text-black peer-checked:bg-fieldDrab-500 peer-checked:text-white'
              >
                Secondaire qualifiant
              </label>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

//* Todo: fifth step of the form
function Form5({ ActvateAnimation }) {
  const { dataCollection, setDataCollection, setIsFormFilled, isFormFilled } =
    useContext(Data);

  const [animation, setAnimation] = useState(false);
  const [checkedTypeAttachement, setCheckedTypeAttachement] = useState({
    Type_attachement: 1,
  });
  const [checkedTypeEnseignement, setCheckedTypeEnseignement] = useState({
    Type_enseignement: "",
  });

  let newState;

  useEffect(() => {
    setAnimation("true");
  }, [ActvateAnimation]);

  // check if the boolean property of the useRef that is selected in the input is false
  // intialise all property to a default value
  // update the state with the recent updated object

  useEffect(() => {
    setCheckedTypeAttachement((prev) => ({
      ...prev,
      Type_attachement: dataCollection.Type_attachement || 1,
    }));
    setCheckedTypeEnseignement((prev) => ({
      ...prev,
      Type_enseignement: dataCollection.Type_enseignement || "",
    }));

    // setCheckedTypeEnseignement((prev) =>({Type_enseignement: dataCollection?.Type_enseignement?.split(',')||[]}))
  }, []);

  // update data in the context
  useEffect(() => {
    if (
      checkedTypeAttachement.Type_attachement !== "" &&
      checkedTypeEnseignement.Type_enseignement !== ""
    ) {
      // setParseType((parse) => ({Type:checkedTypeEnseignement.Type_enseignement.toString()}))
      setDataCollection((dataCollection) => ({
        ...dataCollection,
        ...checkedTypeAttachement,
        ...checkedTypeEnseignement,
      }));
      setIsFormFilled((isFormFilled) => (isFormFilled = true));
    } else {
      setIsFormFilled((isFormFilled) => (isFormFilled = false));
    }

    // console.log(Public.current.id == checkedTypeAttachement.Type_attachement);
  }, [checkedTypeAttachement, checkedTypeEnseignement]);

  // const handelChangeType = (e) => {
  //   if (e.target.checked) {
  //     setCheckedTypeEnseignement((prev) => ({ [e.target.name]: [...prev.Type_enseignement, e.target.value] }))
  //   } else {
  //     newState = checkedTypeEnseignement.Type_enseignement.filter((type) => {
  //       return type !== e.target.value
  //     })
  //     // console.log(newState);
  //     setCheckedTypeEnseignement(({ [e.target.name]: [...newState] }))
  //   }
  // }

  const handelChangeCategorie = (e) => {
    setCheckedTypeAttachement({ [e.target.name]: parseInt(e.target.value) });
  };
  const handelChangeType = (e) => {
    setCheckedTypeEnseignement({ [e.target.name]: parseInt(e.target.value) });
  };

  return (
    <div
      className={`${
        animation ? "opacity-100" : "opacity-0"
      } space-y-6 opacity-0 transition-all duration-500 ease-in`}
    >
      {/* {console.log(CheckForSelectedSecteur())} */}

      <div className='space-y-2'>
        <h1 className='text-4xl font-semibold'>
          Choisir le type d'attachement et d'enseignement d’etablissement
        </h1>
        <h3 className='text-base'>
          veuillez saisir tout les information sous-dessous
        </h3>
      </div>
      {/* grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 */}
      <div>
        <p className='my-6 w-full max-w-xs text-lg'>
          Sélectionner le type d'attachement d’etablissement
        </p>
        <div className='secteur mt-5 grid w-full grid-cols-1 md:grid-cols-[repeat(auto-fit,_300px)] gap-6'>
          {/* <div className="secteur flex flex-wrap gap-6 mt-5"> */}
          <span className='input-group flex items-center justify-center'>
            <input
              type='radio'
              id='Independent'
              name='Type_attachement'
              value={1}
              className='peer hidden'
              checked={
                (checkedTypeAttachement?.Type_attachement === 1 && true) || false
              }
              onChange={handelChangeCategorie}
            />
            <label
              htmlFor='Independent'
              className='inline-flex h-full w-full items-center justify-center rounded-md bg-[#F9F0D6] px-12 py-3 text-center text-black peer-checked:bg-fieldDrab-500 peer-checked:text-white'
            >
              Independent
            </label>
          </span>
          <span className='input-group flex items-center justify-center'>
            <input
              type='radio'
              id='Ecole_mere'
              name='Type_attachement'
              value={2}
              className='peer hidden'
              checked={
                (checkedTypeAttachement?.Type_attachement === 2 && true) || false
              }
              onChange={handelChangeCategorie}
            />
            <label
              htmlFor='Ecole_mere'
              className='inline-flex h-full w-full items-center justify-center rounded-md bg-[#F9F0D6] px-12 py-3 text-center text-black peer-checked:bg-fieldDrab-500 peer-checked:text-white'
            >
              Ecole mere
            </label>
          </span>
          <span className='input-group flex items-center justify-center'>
            <input
              type='radio'
              id='EcoleSatellite'
              name='Type_attachement'
              value={3}
              className='peer hidden'
              checked={
                (checkedTypeAttachement?.Type_attachement === 3 && true) || false
              }
              onChange={handelChangeCategorie}
            />
            <label
              htmlFor='EcoleSatellite'
              className='inline-flex h-full w-full items-center justify-center rounded-md bg-[#F9F0D6] px-12 py-3 text-center text-black peer-checked:bg-fieldDrab-500 peer-checked:text-white'
            >
              Ecole Satellite
            </label>
          </span>
          <span className='input-group flex items-center justify-center'>
            <input
              type='radio'
              id='Principale'
              name='Type_attachement'
              value={4}
              className='peer hidden'
              checked={
                (checkedTypeAttachement?.Type_attachement === 4 && true) || false
              }
              onChange={handelChangeCategorie}
            />
            <label
              htmlFor='Principale'
              className='inline-flex h-full w-full items-center justify-center rounded-md bg-[#F9F0D6] px-12 py-3 text-center text-black peer-checked:bg-fieldDrab-500 peer-checked:text-white'
            >
              Principale
            </label>
          </span>
          <span className='input-group flex items-center justify-center'>
            <input
              type='radio'
              id='Annexe'
              name='Type_attachement'
              value={5}
              className='peer hidden'
              checked={
                (checkedTypeAttachement?.Type_attachement === 5 && true) || false
              }
              onChange={handelChangeCategorie}
            />
            <label
              htmlFor='Annexe'
              className='inline-flex h-full w-full items-center justify-center rounded-md bg-[#F9F0D6] px-12 py-3 text-center text-black peer-checked:bg-fieldDrab-500 peer-checked:text-white'
            >
              Annexe
            </label>
          </span>
          <span className='input-group flex items-center justify-center'>
            <input
              type='radio'
              id='RattacheMosque'
              name='Type_attachement'
              value={6}
              className='peer hidden'
              checked={
                (checkedTypeAttachement?.Type_attachement === 6 && true) || false
              }
              onChange={handelChangeCategorie}
            />
            <label
              htmlFor='RattacheMosque'
              className='inline-flex h-full w-full items-center justify-center rounded-md bg-[#F9F0D6] px-12 py-3 text-center text-black peer-checked:bg-fieldDrab-500 peer-checked:text-white'
            >
              Rattaché a une mosque
            </label>
          </span>
        </div>
      </div>
      <div>
        <p className='my-6 w-full max-w-xs text-lg'>
          Sélectionner le type d'enseignement d’etablissement
        </p>
        <div className='nature mt-5 grid w-full grid-cols-1 md:grid-cols-[repeat(auto-fit,_300px)] gap-6'>
          <span className='input-group flex items-center justify-center'>
            <input
              type='checkbox'
              id='General'
              name='Type_enseignement'
              value={1}
              className='peer hidden'
              checked={
                (checkedTypeEnseignement?.Type_enseignement === 1 && true) || false
              }
              onChange={handelChangeType}
            />
            <label
              htmlFor='General'
              className='inline-flex h-full w-full items-center justify-center rounded-md bg-[#F9F0D6] px-12 py-3 text-center text-black peer-checked:bg-fieldDrab-500 peer-checked:text-white'
            >
              General
            </label>
          </span>
          <span className='input-group flex items-center justify-center'>
            <input
              type='checkbox'
              id='Technique'
              name='Type_enseignement'
              value={2}
              className='peer hidden'
              checked={
                (checkedTypeEnseignement?.Type_enseignement === 2 && true) || false
              }
              onChange={handelChangeType}
            />
            <label
              htmlFor='Technique'
              className='inline-flex h-full w-full items-center justify-center rounded-md bg-[#F9F0D6] px-12 py-3 text-center text-black peer-checked:bg-fieldDrab-500 peer-checked:text-white'
            >
              Technique
            </label>
          </span>
          <span className='input-group flex items-center justify-center'>
            <input
              type='checkbox'
              id='Agriculture'
              name='Type_enseignement'
              value={3}
              className='peer hidden'
              checked={
                (checkedTypeEnseignement?.Type_enseignement === 3 && true) || false
              }
              onChange={handelChangeType}
            />
            <label
              htmlFor='Agriculture'
              className='inline-flex h-full w-full items-center justify-center rounded-md bg-[#F9F0D6] px-12 py-3 text-center text-black peer-checked:bg-fieldDrab-500 peer-checked:text-white'
            >
              Agriculture
            </label>
          </span>
          <span className='input-group flex items-center justify-center'>
            <input
              type='checkbox'
              id='Assil'
              name='Type_enseignement'
              value={4}
              className='peer hidden'
              checked={
                (checkedTypeEnseignement?.Type_enseignement === 4 && true) || false
              }
              onChange={handelChangeType}
            />
            <label
              htmlFor='Assil'
              className='inline-flex h-full w-full items-center justify-center rounded-md bg-[#F9F0D6] px-12 py-3 text-center text-black peer-checked:bg-fieldDrab-500 peer-checked:text-white'
            >
              Assil
            </label>
          </span>
          <span className='input-group flex items-center justify-center'>
            <input
              type='checkbox'
              id='Attik'
              name='Type_enseignement'
              value={5}
              className='peer hidden'
              checked={
                (checkedTypeEnseignement?.Type_enseignement === 5 && true) || false
              }
              onChange={handelChangeType}
            />
            <label
              htmlFor='Attik'
              className='inline-flex h-full w-full items-center justify-center rounded-md bg-[#F9F0D6] px-12 py-3 text-center text-black peer-checked:bg-fieldDrab-500 peer-checked:text-white'
            >
              Attik
            </label>
          </span>
        </div>
      </div>
    </div>
  );
}

export default function OverallFrom() {
  let { currentStep, setCurrentStep, stepsNumber } = useContext(realTimeStep);
  const { user, authTokens, logoutUser } = useContext(AuthContext);
  const [dataCollection, setDataCollection] = useState({});
  const [isFormFilled, setIsFormFilled] = useState(false);
  // const [validatePopup, setValidatePopup] = useState(false)
  const { id } = useParams();

  let value = {
    dataCollection,
    setDataCollection,
    isFormFilled,
    setIsFormFilled,
  };
  const navigate = useNavigate();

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

  useEffect(() => {
    window.onbeforeunload = function () {
      return "Data will be lost if you leave the page, are you sure?";
    };
  }, []);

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
      default:
        return (
          <Data.Provider value={value}>
            <Form5 ActvateAnimation={true} />
          </Data.Provider>
        );
    }
  };

  // const handelValidation = (action) => {
  //   if (id) {
  //     {
  //       if (action === 'submit') {
  //         handelSubmit()
  //       } else {
  //         setValidatePopup(false)
  //         formSwitchBehavior("backward")
  //       }
  //     }
  //   } else {
  //     handelSubmit()
      
  //   }
  // }

  const handelSubmit = async (e) => {
    e.preventDefault();
    if (id) {
      let response = await fetch(`http://127.0.0.1:8000/api/edu/${id}/update/`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          'Authorization': 'Bearer ' + String(authTokens?.access)
        },
        body: JSON.stringify(dataCollection),
      });
      if (response.status === 200) {
        navigate({
          pathname: '/education',
          search: '?triggerUpdatedAlert=true',
        });
        // console.log(dataCollection);
      }
    } else {
      let response = await fetch(`http://127.0.0.1:8000/api/edu/create/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + String(authTokens?.access),
        },
        body: JSON.stringify(dataCollection),
      });
      if (response.status === 200) {
        navigate({
          pathname: '/education',
          search: '?triggerAddedAlert=true',
        });
        // console.log(dataCollection);
      }

    }
  };

  useEffect(() => {
    if (id) {
      Promise.all([
        fetch(`http://127.0.0.1:8000/api/edu/${id}/`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            'Authorization': 'Bearer ' + String(authTokens.access)
          },
        }),
        fetch(`http://127.0.0.1:8000/api/secteurs/`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            'Authorization': 'Bearer ' + String(authTokens.access)
          },
        }),
        fetch(`http://127.0.0.1:8000/api/nature/`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            'Authorization': 'Bearer ' + String(authTokens.access)
          },
        }),
        fetch(`http://127.0.0.1:8000/api/secetub/`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            'Authorization': 'Bearer ' + String(authTokens.access)
          },
        }),
        fetch(`http://127.0.0.1:8000/api/categorie/`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            'Authorization': 'Bearer ' + String(authTokens.access)
          },
        }),
        fetch(`http://127.0.0.1:8000/api/type/`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            'Authorization': 'Bearer ' + String(authTokens.access)
          },
        }),
      ])
        .then(
          ([
            dataEdu,
            datasecteurs,
            datanature,
            datasecetub,
            datacategorie,
            datatype,
          ]) => {
            return Promise.all([
              dataEdu.json(),
              datasecteurs.json(),
              datanature.json(),
              datasecetub.json(),
              datacategorie.json(),
              datatype.json(),
            ]);
          }
        )
        .then(
          ([
            dataEdu,
            datasecteurs,
            datanature,
            datasecetub,
            datacategorie,
            datatype,
          ]) => {
            setDataCollection({
              ...dataEdu,
              ...datasecteurs,
              ...datanature,
              ...datasecetub,
              ...datacategorie,
              ...datatype,
            });
          }
        )
        .catch((error) => console.log("Your error: " + error))
    }
}, [id]);

  return (
    <>
      {/* {id &&
        <div className="fixed top-1/2 left-1/2">
        <Dialog
          open={validatePopup}
          // onClose={handelSubmit}
          aria-labelledby="alert-dialog-title"
          aria-describedby="alert-dialog-description"
          className="Dialog"
        >
          <DialogContent>
            <DialogContentText className="w-full max-w-xs" id="alert-dialog-description">
                Êtes-vous sûr de vouloir mettre à jour cette donnée ?
            </DialogContentText>
          </DialogContent>
          <DialogActions>
            <Button className="ButtonSubmit" onClick={() => handelValidation('submit')} autoFocus>
              OK
            </Button>
            <Button className="ButtonRevert" onClick={() => handelValidation('revert')}>Annuler</Button>
          </DialogActions>
        </Dialog>
        </div>} */}
      
      <div className='p-10 box-border'>
        <span className="space-x-2 text-fieldDrab-500 group">
          <FontAwesomeIcon className="group-hover:-translate-x-1 transition-all" size="sm" icon={faArrowLeft} />
            <Link to='/education' className="text-fieldDrab-500 hover:underline active:text-fieldDrab-300">Retour au tableau de bord</Link>
          </span>
        <form className='py-5 max-w-5xl' onSubmit={handelSubmit}>
          {showForm()}
          {/* <Data.Provider value={value}>
              <Form3 ActvateAnimation={true} />
            </Data.Provider> */}

          <div className='mt-10 flex flex-wrap justify-center gap-3'>
            <button
              type={currentStep < 5 ? "button" : "submit"}
              className='w-full max-w-xs rounded-md bg-fieldDrab-500 py-2 px-6 text-white hover:bg-fieldDrab-600 active:bg-fieldDrab-700 disabled:bg-fieldDrab-50 disabled:text-fieldDrab-300'
              onClick={() => formSwitchBehavior("forward")}
              disabled={!isFormFilled}
            >
              {currentStep < 4 ? "Suivant" : "Submit"}
            </button>
            <button
              type='button'
              className={`w-full ${currentStep<1? 'hidden' : 'block'} max-w-xs rounded-md bg-fieldDrab-500 py-2 px-6 text-white hover:bg-fieldDrab-600 active:bg-fieldDrab-700 disabled:bg-fieldDrab-50 disabled:text-fieldDrab-300`}
              onClick={() => formSwitchBehavior("backward")}
            >
              retour
            </button>
          </div>
        </form>
      </div>
    </>
  );
}
