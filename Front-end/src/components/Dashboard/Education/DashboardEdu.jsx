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

import Header from "../../Layout/Header";

import {
  etabEduSecteur,
  etabEduSecteurOptions,
  etabSanteType,
  etabSanteTypeOptions,
  typeVoirie,
  typeVoirieOptions
} from "./DataEdu";

import CountUp from "react-countup";

import "./DashboardEdu.css";

import {
  faHome,
  faHospital,
  faRoad,
  faSchool,
  faTents
} from "@fortawesome/free-solid-svg-icons";
import { useContext, useEffect, useState } from "react";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import { Alert, AlertTitle, Breadcrumbs, Typography } from "@mui/material";
import { Link, useSearchParams } from "react-router-dom";
import SideBar from "../../Layout/SideBar";
import ListEducation from "./ListEducation";
import AuthContext from "../../../context/AuthContext";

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
        <Doughnut data={data} options={options} />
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
        <Pie data={data} options={options} />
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
      <span className='text-start text-sm sm:text-md'>{title}</span>
      <div className="flex justify-between gap-4">
        <div className='rounded-xl bg-fieldDrab-50 p-5'>
          <FontAwesomeIcon size='xl' className='text-fieldDrab-500' icon={icon} />
        </div>
        <span className='text-7xl'>
          <CountUp end={value} />
        </span>
      </div>
    </div>
  );
}

export default function DashboardEdu() {
  const { user, authTokens, logoutUser } = useContext(AuthContext)
  const [communes, setCommunes] = useState(null)
  const [isSelected, setIsSelected] = useState({
    region: "Marrakech",
    province: "Chichaoua",
    commune: "",
  });
  const [isMobile, setIsMobile] = useState(
    window.innerWidth <= 640 ? true : false
  );
  const [UrlParams] = useSearchParams();
  const [params, setParams] = useState(Boolean(UrlParams.get('triggerAlert')))
  

  useEffect(() => {
    setTimeout(() => {
      setParams(Boolean(UrlParams.set('triggerAlert', '')))
    }, 2000);
  })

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
      return data
    }

    Payload().then((CommuneData) => setCommunes(CommuneData))
  }, [])


  useEffect(() => {
    window.onresize = () => {
      setIsMobile(window.innerWidth <= 640 ? true : false);
    };
  }, [window.innerWidth]);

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
        {console.log(params)}
        {params? 
          <Alert severity="success" className="fixed top-5 right-5">
            <AlertTitle>Mise à jour réussie !</AlertTitle>
            Les informations de l'établissement ont été mises à jours
          </Alert>
          :
          null
        }
        <SideBar deviceRes={isMobile} />
        <div
          className={`indicators ${isMobile ? "m-0" : "ml-16"
            } grid h-full w-full grid-cols-2 items-center mt-6 gap-8 self-center p-5 md:px-16 md:py-4 lg:grid-cols-3`}
        >
          {/* section for filtering the data below */}
          <div className="col-span-full flex flex-col gap-y-6">
          <div>
              <Breadcrumbs aria-label="breadcrumb">
                <Link underline="hover" color="inherit" to="/">
                  <FontAwesomeIcon className="text-fieldDrab-500" icon={faHome}/>
                </Link>
                <Link underline="hover" color="inherit" to="/">
                  Dashboard
                </Link>
                <Typography color="text.primary">Education</Typography>
              </Breadcrumbs>
            </div>
            <div className='grid gap-x-12 gap-y-6 filter p-6 bg-white rounded-md'>
              <div className='flex items-center justify-between gap-3'>
                <label className='text-slate-500' htmlFor='region'>
                  Region
                </label>
                <select
                  className='w-full max-w-[13rem] min-w-[8rem] rounded-lg bg-white border-2 border-fieldDrab-500 p-2 text-xs sm:w-auto'
                  name='region'
                  id='region'
                  disabled
                  onChange={handelSelect}
                // onChange={e => console.log(e.target.options.selectedIndex)}
                >
                  <option>Marrakech</option>
                </select>
              </div>
              <div className='flex items-center justify-between gap-3 self-end'>
                <label className='text-slate-500' htmlFor='region'>
                  Province
                </label>
                <select
                  className='w-full max-w-[13rem]  min-w-[8rem] rounded-lg bg-white border-2 border-fieldDrab-500 p-2 text-xs sm:w-auto'
                  name='province'
                  id='province'
                  disabled
                  // onChange={handelSelect}
                  // disabled={isSelected.region ? false : true}
                >
                  <option>Chichaoua</option>
                </select>
              </div>
              <div className='flex items-center justify-between gap-3 self-end'>
                <label className='text-slate-500' htmlFor='region'>
                  Cercle
                </label>
                <select
                  className='w-full max-w-[13rem]  min-w-[8rem] rounded-lg bg-white border-2 border-fieldDrab-500 p-2 text-xs sm:w-auto'
                  name='cercle'
                  id='cercle'
                  // onChange={handelSelect}
                  // disabled={isSelected.province ? false : true}
                >
                  <option>None</option>
                  {communes?.map((commune, i) => <option key={i} value={commune.Commune_fr}>{ commune.Commune_fr }</option>)}

                </select>
              </div>
            </div>
          </div>
          {/* Indicators for the dashbord */}
          <div className='col-start-1 col-end-3 grid w-full h-full grid-cols-1 gap-8 text-lg font-semibold sm:grid-cols-2 xl:grid-cols-4 lg:col-start-1 lg:col-end-4'>
            <IndicatorTypeD
              title={
                "Etablissement qui ne sont pas fonctionnel"
              }
              value={32}
              icon={faHospital}
            />
            <IndicatorTypeD
              title={"Etablissement sans internat"}
              value={40}
              icon={faTents}
            />
            <IndicatorTypeD
              title={"Etablissement sans hebergement"}
              value={15}
              icon={faRoad}
            />
            <IndicatorTypeD
              title={"Etablissement sans transport"}
              value={30}
              icon={faSchool}
            />
          </div>
          <IndicatorTypeA
            title={"Percentage d'etablissement par categories"}
            data={etabSanteType}
            options={etabSanteTypeOptions}
            gridTemplate='col-start-1 col-end-3 lg:col-start-1 lg:col-end-2'
          />
          <IndicatorTypeA
            title={"Percentage d'etablissement par type"}
            data={typeVoirie}
            options={typeVoirieOptions}
            gridTemplate='col-start-1 col-end-3 lg:col-start-2 lg:col-end-3'
          />
          <IndicatorTypeE
            title={"Percentage d'etablissement par nature"}
            data={etabEduSecteur}
            options={etabEduSecteurOptions}
            gridTemplate='col-start-1 col-end-3 lg:col-start-3 lg:col-end-4'
          />
          <ListEducation />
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
