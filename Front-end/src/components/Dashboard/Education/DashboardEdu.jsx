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
  piePercentValueOption,
} from "./DataEdu";

import CountUp from "react-countup";

import "./DashboardEdu.css";

import {
  faBus,
  faCircleExclamation,
  faHome,
  faPeopleRoof,
  faSchoolCircleExclamation,
  faSchoolFlag
} from "@fortawesome/free-solid-svg-icons";
import { useContext, useEffect, useState } from "react";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import { Alert, AlertTitle, Breadcrumbs, Typography } from "@mui/material";
import { Link, useSearchParams } from "react-router-dom";
import AuthContext from "../../../context/AuthContext";
import SideBar from "../../Layout/SideBar";
import ListEducation from "./ListEducation";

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
        <span className='text-7xl'>
          <CountUp end={value} /><span className='font-black text-6xl text-fieldDrab-600'>%</span>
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
  const [countEdus, setCountEdus]=useState(null)
  const [countFonctionnel, setCountFonctionnel] = useState(null)
  const [countTrans, setCountTrans] = useState(null)
  const [countHeber, setCountHeber] = useState(null)
  const [countInter, setCountInter] = useState(null)
  const [CountCatg, setCountCatg] = useState(null)
  const [CountNat, setCountNat] = useState(null)
  const [CountType, setCountType] = useState(null)
  const [isMobile, setIsMobile] = useState(
    window.innerWidth <= 768 ? true : false
  );
  const [UrlParams, setUrlParams] = useSearchParams();
  

  useEffect(() => {
    if (UrlParams.get('triggerAddedAlert')) { 
      setTimeout(() => {
        UrlParams.delete('triggerAddedAlert')
        setUrlParams(UrlParams)
      }, 2000);
    } else if (UrlParams.get('triggerUpdatedAlert')) {
      setTimeout(() => {
        UrlParams.delete('triggerUpdatedAlert')
        setUrlParams(UrlParams)
      }, 2000);
    }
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
      if (response.status === 200) {
        return data
      }
      else if (response.status === 401) {
        logoutUser()
    }
    }

    Payload().then((CommuneData) => setCommunes(CommuneData))
  }, [])


  useEffect(() => {
    window.onresize = () => {
      setIsMobile(window.innerWidth <= 640 ? true : false);
    };
  }, [window.innerWidth]);

  const countEduCategorie = () => {
    Promise.all([
      fetch(`http://127.0.0.1:8000/api/edu/count/categorie/`, {
      method: 'GET',
      headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${authTokens?.access}`
    }
  }),
      fetch(`http://127.0.0.1:8000/api/edu/count/type/`, {
      method: 'GET',
      headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${authTokens?.access}`
    }
  }),
      fetch(`http://127.0.0.1:8000/api/edu/count/nature/`, {
      method: 'GET',
      headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${authTokens?.access}`
    }
  })
    ]).then(([dataCategorie, dataType, dataNature]) => {
      return Promise.all([dataCategorie.json(), dataType.json(), dataNature.json()])
    }).then(([dataCategorieParse, dataTypeParse, dataNatureParse]) => {
      setCountCatg(dataCategorieParse)
      setCountType(dataTypeParse)
      setCountNat(dataNatureParse)
    }).catch(() => {
      logoutUser()
    }).catch(() => {
      setCountCatg([])
      setCountType([])
      setCountNat([])
    })
  }

  const getEduCount = async () => {
    let response = await fetch(`http://127.0.0.1:8000/api/edu/`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${authTokens?.access}` 
        }
    }) 
    let data = await response.json()
    if (response.status === 200) {
        setCountEdus(data)
    }
    else if (response.status === 401) {
        logoutUser()
        // window.location.reload()
    }
    else { 
        setCountEdus([])
    }
}

  const countEduSansService = () => {
    Promise.all([
      fetch(`http://127.0.0.1:8000/api/edu/count/fonctionnel/`, {
      method: 'GET',
      headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${authTokens?.access}`
    }
  }),
      fetch(`http://127.0.0.1:8000/api/edu/count/transport/`, {
      method: 'GET',
      headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${authTokens?.access}`
    }
  }),
      fetch(`http://127.0.0.1:8000/api/edu/count/hebergement/`, {
      method: 'GET',
      headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${authTokens?.access}`
    }
  }),
      fetch(`http://127.0.0.1:8000/api/edu/count/internat/`, {
      method: 'GET',
      headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${authTokens?.access}`
    }
  })
    ]) .then(([dataFonctionnel, dataTransport, dataHebergement, dataInternat]) => {
      return Promise.all([dataFonctionnel.json(), dataTransport.json(), dataHebergement.json(), dataInternat.json()])
    }).then(([dataFonctionnelParse, dataTransportParse, dataHebergementParse, dataInternatParse]) => {
      setCountFonctionnel(dataFonctionnelParse)
      setCountTrans(dataTransportParse)
      setCountHeber(dataHebergementParse)
      setCountInter(dataInternatParse)
    }).catch(() => {
      logoutUser()
    }).catch(() => {
      setCountFonctionnel([])
      setCountTrans([])
      setCountHeber([])
      setCountInter([])
    })
  }
  
  useEffect(() => {
    countEduSansService()
    countEduCategorie()
    getEduCount()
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
        {UrlParams.get('triggerUpdatedAlert')? 
          <Alert severity="success" className="fixed top-5 right-5 z-50">
            <AlertTitle>Mise à jour réussie !</AlertTitle>
            Les informations de l'établissement ont été mises à jours
          </Alert>
          :
          UrlParams.get('triggerAddedAlert') ?
            <Alert severity="success" className="fixed top-5 right-5 z-50">
              <AlertTitle>Ajouté avec succés !</AlertTitle>
              Les informations de l'établissement ont été Ajouter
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
                "Etablissement qui ne sont pas fonctionnel"
              }
              value={countFonctionnel * 100 / countEdus?.count}
              icon={faSchoolCircleExclamation}
            />
            <IndicatorTypeD
              title={"Etablissement sans internat"}
              value={countInter  * 100 / countEdus?.count}
              icon={faSchoolFlag}
            />
            <IndicatorTypeD
              title={"Etablissement sans hebergement"}
              value={countHeber  * 100 / countEdus?.count}
              icon={faPeopleRoof}
            />
            <IndicatorTypeD
              title={"Etablissement sans transport"}
              value={countTrans  * 100 / countEdus?.count}
              icon={faBus}
            />
          </div>
          <IndicatorTypeA
            title={"Percentage d'etablissement par type d'attachement"}
            data={{
              labels: CountCatg?.map((values) => values.Type_attachement),
              datasets: [
                {
                  label: "etablissemet",
                  // data: [12, 2, 5, 9, 5],
                  data: CountCatg?.map((values) => ((values.eduCategorieCount * 100) / CountCatg?.reduce((t,c) => t+c.eduCategorieCount, 0)).toFixed(2)),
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
            options={piePercentValueOption}
            gridTemplate='col-start-1 col-end-3 lg:col-start-1 lg:col-end-2'
          />
          <IndicatorTypeA
            title={"Percentage d'etablissement par type d'enseignement"}
            data={{
              labels: CountType?.map((values) => values.Type_enseignement),
              datasets: [
                {
                  label: "etablissemet",
                  // data: [12, 2, 5, 9, 5],
                  data: CountType?.map((values) => ((values.eduTypeCount * 100) / CountType?.reduce((t,c) => t+c.eduTypeCount, 0)).toFixed(2)),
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
            options={piePercentValueOption}
            gridTemplate='col-start-1 col-end-3 lg:col-start-2 lg:col-end-3'
          />
          <IndicatorTypeA
            title={"Percentage d'etablissement par niveau"}
            data={{
              labels: CountNat?.map((values) => values.Niveau_edu),
              datasets: [
                {
                  label: "etablissemet",
                  // data: [12, 2, 5, 9, 5],
                  data: CountNat?.map((values) => ((values.eduNatureCount * 100) / CountNat?.reduce((t,c) => t+c.eduNatureCount, 0)).toFixed(2)),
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
            options={piePercentValueOption}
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
