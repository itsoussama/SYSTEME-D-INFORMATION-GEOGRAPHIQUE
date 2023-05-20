import {
  ArcElement,
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  RadialLinearScale,
  Title,
  Tooltip,
} from "chart.js";

import { Bar, Doughnut, Pie } from "react-chartjs-2";

import Header from "../Layout/Header";

import {
  // etabEduSecteur,
  etabEduSecteurOptions,
  etabSanteType,
  etabSanteTypeOptions,
  typeVoirie,
  typeVoirieOptions
} from "./Data";

import CountUp from "react-countup";

import "./Dashboard.css";

import {
  faCircleExclamation,
  faHome,
  faHospital,
  faRoad,
  faSchool,
  faTents
} from "@fortawesome/free-solid-svg-icons";
import { createContext, useContext, useEffect, useRef, useState } from "react";

// id you face any problem when importing Mui components try to add this code >>> optimizeDeps: { exclude: ['blip-ds/loader'] } <<< in vite.config
import Breadcrumbs from '@mui/material/Breadcrumbs';

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import SideBar from "../Layout/SideBar";
import DataHistoryTable from "./DataHistory";
import { Link } from "react-router-dom";
import {Button, Typography} from "@mui/material"
import AuthContext from "../../context/AuthContext";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  RadialLinearScale
);

function IndicatorTypeA({ title, gridTemplate, data, options }) {

  return (
    <div
      className={`flex h-full w-full flex-col flex-wrap items-start gap-5 rounded-md bg-white p-6 sm:p-16 ${gridTemplate}`}
    >
      <span className='text-lg font-semibold sm:text-xl'>{title}</span>
      <div className='flex justify-center w-full min-w-[12rem] h-fit max-h-[19rem] space-y-5'>
        <div className='hidden'>hidden</div>
        {
          data.datasets.find(d => d).data?.length ?
          <Doughnut data={data} options={options} /> 
            :
            <span className="text-slate-400 text-lg md:text-xl h-52 text-center flex flex-col items-center justify-center gap-y-5">
              <FontAwesomeIcon icon={faCircleExclamation} size="2xl" />
              Pas de données disponibles pour le moment
            </span>
        }
      </div>
    </div>
  );
}
function IndicatorTypeE({ title, gridTemplate, data, options }) {
  return (
    <div
      className={`flex h-full w-full flex-col flex-wrap items-start gap-5 rounded-md bg-white p-6 sm:p-16 ${gridTemplate}`}
    >
      <span className='text-lg font-semibold sm:text-xl'>{title}</span>
      <div className='flex justify-center w-full min-w-[12rem] h-fit max-h-[19rem] space-y-5'>
        <div className='hidden'>hidden</div>
        {
          data.datasets.find(d => d).data?.length?
            <Pie data={data} options={options} />
            :
            <span className="text-slate-400 text-lg md:text-xl h-52 text-center flex flex-col items-center justify-center gap-y-5">
            <FontAwesomeIcon icon={faCircleExclamation} size="2xl" />
            Pas de données disponibles pour le moment
          </span>
        }
      </div>
    </div>
  );
}


function IndicatorTypeC({ title, gridTemplate, data, options, deviceType }) {
  return (
    <div
      className={`flex h-full w-full flex-col flex-wrap items-center gap-5 rounded-md bg-white p-6 sm:p-16 ${gridTemplate}`}
    >
      <div className='min-w-lg flex w-full max-w-4xl flex-col gap-10'>
        <div className='flex flex-col justify-between gap-8 sm:flex-row lg:flex-col'>
          <span className='w-full text-sm font-semibold sm:text-xl'>
            {title}
          </span>
        </div>
        <Bar
          data={data}
          options={options}
          height={deviceType ? 150 : 120}
        // width={deviceType ? 300 : 500}
        />
      </div>
    </div>
  );
}

function IndicatorTypeD({ title, value, icon }) {
  return (
    <div className='flex flex-col h-full w-full justify-between gap-5 rounded-md bg-white p-9'>
      <span className='text-start text-md'>{title}</span>
      <div className="flex justify-between gap-4">
        <div className='rounded-xl bg-fieldDrab-50 p-5'>
          <FontAwesomeIcon size='xl' className='text-fieldDrab-500' icon={icon} />
        </div>
        <span className='text-7xl max-w-lg'>
          <CountUp end={value} />
        </span>
      </div>
    </div>
  );
}


export default function Dashboard() {
  const { user, authTokens, logoutUser } = useContext(AuthContext)
  const [communes, setCommunes] = useState(null)
  const [isSelected, setIsSelected] = useState({
    region: "Marrakech",
    province: "Chichaoua",
    commune: "",
  });

  const [count, setCount] = useState()
  const [countSecteurs, setCountSecteurs] = useState([])

  const [isMobile, setIsMobile] = useState(
    window.innerWidth <= 768 ? true : false
  );

  useEffect(() => {
    window.onresize = () => {
      // console.log(window.innerWidth);
      setIsMobile(window.innerWidth <= 768 ? true : false);
    };
  }, [window.innerWidth]);

  useEffect(() => {
    const Payload = async () => {
      const response = await fetch('http://127.0.0.1:8000/api/commune/', {
        method: 'GET',
        headers: {
          'content-type': 'application/json',
          'Authorization': 'Bearer ' + String(authTokens?.access)
        }
      })
      const data = await response.json();
      if (response.status === 200) {
        return data
      }
      else if (response.status === 401) {
        logoutUser()
    }
      
    }

    Payload().then((CommuneData) => setCommunes(CommuneData))
  }, [])


const countEdu = async () => {
    let response = await fetch(`http://127.0.0.1:8000/api/edu/count/`, {
      method: 'GET',
      headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${authTokens?.access}`
    }
  })
  let data = await response.json()
  if (response.status === 200) {
  setCount(data)

  }
  else if (response.status === 401) {
  logoutUser()
  // window.location.reload()
  }
  else {
  setCount([])
  }

  }

  const countEduSecteur = async () => {
    let response = await fetch(`http://127.0.0.1:8000/api/edu/count/secteurs/`, {
      method: 'GET',
      headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${authTokens?.access}`
    }
  })
  let data = await response.json()
  if (response.status === 200) {
    setCountSecteurs(data)

  }
  else if (response.status === 401) {
  logoutUser()
  // window.location.reload()
  }
  else {
  setCountSecteurs([])
  }

  }
  
  useEffect(() => {
    countEdu()
    countEduSecteur()
  }, [])


  const handelSelect = (e) => {
    setIsSelected((isSelected) =>
      !e.target.options.selectedIndex == 0
        ? {
          ...isSelected,
          [e.target.id]: e.target.value,
        }
        : {
          ...isSelected,
          [e.target.id]: "",
        }
    );
  };
  return (
    <>
        <Header page='Dashboard' />
      <div className='relative bg-[#f8f9fb] flex'>
        <SideBar deviceRes={isMobile} page='Dashboard' />   
        <div
          className={`indicators ${isMobile ? "m-0" : "ml-16"
            } grid h-full w-full grid-cols-2 mt-6 items-center gap-8 self-center p-5 md:px-16 md:py-4 lg:grid-cols-3`}
        >
          {/* section for filtering the data below */}
          <div className="col-span-full flex flex-col gap-y-6">
            <div>
              <Breadcrumbs aria-label="breadcrumb">
                <Link underline="hover" color="inherit" href="/">
                  <FontAwesomeIcon className="text-fieldDrab-500" icon={faHome}/>
                </Link>
                <Typography color="text.primary">Dashboard</Typography>
              </Breadcrumbs>
            </div>
            <div className='grid gap-x-12 gap-y-6 filter p-6 bg-white rounded-md'>
              <div className='flex items-center justify-between gap-3'>
                <label className='text-slate-500' htmlFor='Region'>
                  Region
                </label>
                <select
                  className='w-full max-w-[13rem]  min-w-[8rem] rounded-lg bg-white border-2 border-fieldDrab-500 p-2 text-xs sm:w-auto'
                  name='Region'
                  id='Region'
                  disabled
                  // onChange={handelSelect}
                // onChange={e => console.log(e.target.options.selectedIndex)}
                >
                  <option>Marrakech</option>
                </select>
              </div>
              <div className='flex items-center justify-between gap-3 self-end'>
                <label className='text-slate-500' htmlFor='Province'>
                  Province
                </label>
                <select
                  className='w-full max-w-[13rem]  min-w-[8rem] rounded-lg bg-white border-2 border-fieldDrab-500 p-2 text-xs sm:w-auto'
                  name='Province'
                  id='Province'
                  disabled
                  // onChange={handelSelect}
                  // disabled={isSelected.region ? false : true}
                >
                  <option>Chichaoua</option>
                </select>
              </div>
              <div className='flex items-center justify-between gap-3 self-end'>
                <label className='text-slate-500' htmlFor='Cercle'>
                  Cercle
                </label>
                <select
                  className='w-full max-w-[13rem]  min-w-[8rem] rounded-lg bg-white border-2 border-fieldDrab-500 p-2 text-xs sm:w-auto'
                  name='Cercle'
                  id='Cercle'
                  // onChange={handelSelect}
                  // disabled={isSelected.province ? false : true}
                >
                  <option>Tous</option>
                  {communes?.map((commune, i) => <option key={i} value={commune.Commune_fr}>{ commune.Commune_fr }</option>)}
                </select>
              </div>
            </div>
          </div>
          {/* Indicators for the dashbord */}
          <div className='col-start-1 col-end-3 grid w-full h-full grid-cols-1 gap-8 text-lg font-semibold md:grid-cols-2 xl:grid-cols-4 lg:col-start-1 lg:col-end-4'>
            <IndicatorTypeD
              title={
                "Nombre établissements de santé"
              }
              value={32}
              icon={faHospital}
            />
            <IndicatorTypeD
              title={"Nombre de douars"}
              value={40}
              icon={faTents}
            />
            <IndicatorTypeD
              title={"Nombre de kilométre de route"}
              value={15}
              icon={faRoad}
            />
            <IndicatorTypeD
              title={"Nombre établissements d'éducation"}
              value={count}
              icon={faSchool}
            />
          </div>
          <IndicatorTypeA
            title={"Différents types d'établissements santé"}
            data={etabSanteType}
            options={etabSanteTypeOptions}
            gridTemplate='col-start-1 col-end-3 lg:col-start-1 lg:col-end-2'
          />
          <IndicatorTypeA
            title={"Nombre de kilomètres de voiries par type"}
            data={typeVoirie}
            options={typeVoirieOptions}
            gridTemplate='col-start-1 col-end-3 lg:col-start-2 lg:col-end-3'
          />
          <IndicatorTypeE
            title={"Nomber d'établissements d'education par secteur"}
            data={{
              labels: countSecteurs?.map((values) => values.Secteur_edu),
              datasets: [
                {
                  label: "etablissemet",
                  // data: [12, 2, 5, 9, 5],
                  data: countSecteurs?.map((values) => values.eduSecteurCount),
                  backgroundColor: [
                    "#f72585",
                    "#7209b7",
                    "#3a0ca3",
                    "#4361ee",
                    "#4cc9f0",
                    "#b3efb2",
                  ],
                  borderWidth: 0,
                },
              ],
            }}
            options={etabEduSecteurOptions}
            gridTemplate='col-start-1 col-end-3 lg:col-start-3 lg:col-end-4'
          />
          {/* <IndicatorTypeA
              title={"Nombre de kilomètres de voiries par type"}
              data={typeVoirie}
              options={typeVoirieOptions}
              gridTemplate='col-start-1 col-end-3 md:col-start-2 md:col-end-3 lg:col-start-1 lg:col-end-2'
            /> */}
          {/* <IndicatorTypeC
            title={"Nomber d'établissements d'education par secteur"}
            data={etabEduSecteur}
            options={etabEduSecteurOptions}
            deviceType={isMobile}
            gridTemplate='col-start-1 col-end-3 lg:col-start-2 lg:col-end-4'
          /> */}
          <DataHistoryTable />
          <div>
          </div>
        </div>
      </div>
    </>
  );
}


{/* <IndicatorTypeD
              title={
                "Nombre d'établissements de santé"
              }
              value={32}
              icon={faHospital}
            />
            <IndicatorTypeD
              title={"Nombre de douar"}
              value={40}
              icon={faTents}
            />
            <IndicatorTypeD
              title={"Nombre de route non classés"}
              value={15}
              icon={faRoad}
            />
            <IndicatorTypeD
              title={"Nombre d'établissements d'education"}
              value={30}
              icon={faSchool}
            /> */}

{/* <IndicatorTypeB
            title={
              "Établissement de santé disposant d'un module d'accouchement mais sans sage-femme"
            }
            gridTemplate='col-start-1 col-end-3 lg:col-start-3 lg:col-end-4'
          />
          <IndicatorTypeC
            title={"Nombre d'Etablisement Santé par type"}
            data={etabSante}
            options={etabSanteOptions}
            deviceType={isMobile}
            gridTemplate='col-start-1 col-end-3 lg:col-start-1 lg:col-end-3'
          />
          <IndicatorTypeA
            title={"Population Douars"}
            data={etabScolere}
            options={etabScolereOptions}
            gridTemplate='col-start-1 col-end-3 md:col-start-1 md:col-end-2  lg:col-start-3 lg:col-end-4'
          />
          <IndicatorTypeA
            title={"Nombre d'Etablisement Scolaire par secteur"}
            data={etabScolere}
            options={etabScolereOptions}
            gridTemplate='col-start-1 col-end-3 md:col-start-2 md:col-end-3 lg:col-start-1 lg:col-end-2'
          />
          <IndicatorTypeC
            title={
              "Nombre de médecins et d'infirmiers dans les etablissement sante"
            }
            data={etabSanteEquipeMed}
            options={etabSanteEquipeMedOptions}
            deviceType={isMobile}
            gridTemplate='col-start-1 col-end-3 lg:col-start-2 lg:col-end-4'
          /> */}
