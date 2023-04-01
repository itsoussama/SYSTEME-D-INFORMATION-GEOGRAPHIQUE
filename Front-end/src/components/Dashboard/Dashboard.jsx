import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  RadialLinearScale,
} from "chart.js";

import { Bar, Doughnut, PolarArea } from "react-chartjs-2";

import Header from "../Layout/Header";

import {
  etabSante,
  etabSanteEquipeMed,
  etabSanteEquipeMedOptions,
  etabSanteOptions,
  etabScolere,
  etabScolereOptions,
} from "./Data";

import CountUp from "react-countup";

import "./Dashboard.css";

import { useEffect, useState } from "react";
import {
  faBus,
  faHospital,
  faHouseChimney,
  faRoad,
  faTents,
  faTruckMedical,
  faWater,
} from "@fortawesome/free-solid-svg-icons";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import SideBar from "../Layout/SideBar";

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

// use when you need to display data in a doughnut graph
function IndicatorTypeA({ title, gridTemplate, data, options }) {
  return (
    <div
      className={`flex h-full w-full flex-col flex-wrap items-center gap-5 rounded-md bg-slate-50 p-9 ${gridTemplate}`}
    >
      <span className='text-lg font-semibold sm:text-xl'>{title}</span>
      <div className='w-full min-w-[15rem] max-w-sm space-y-5'>
        <div className='hidden'>hidden</div>
        <Doughnut data={data} options={options} />
      </div>
    </div>
  );
}

// use when you need to display data in a list
function IndicatorTypeB({ title, gridTemplate, data, options }) {
  return (
    <div
      className={`h-full w-full space-y-6 rounded-md bg-slate-50 p-9 ${gridTemplate}`}
    >
      <div className='flex flex-col items-start justify-between gap-x-14 gap-y-4 sm:flex-row lg:flex-col 2xl:flex-row'>
        <span className='w-full text-lg font-semibold sm:text-xl'>{title}</span>
        <span className='self-end text-sm'>
          {/* <div className='flex items-center gap-3'>
            <label className='text-slate-500' htmlFor='region'>
              Region
            </label>
            <select
              className='rounded-lg px-2 py-2 text-xs'
              name='region'
              id='region'
            >
              <option>Marrakech-Safi</option>
              <option>Souss-Massa</option>
              <option>Settat-Casablanca</option>
              <option>Beni Mellal-Khénifra</option>
            </select>
          </div> */}
        </span>
      </div>
      <table className='w-full'>
        <thead>
          <tr>
            <th className='text-start text-slate-600'>Commune</th>
            <th className='text-start text-slate-600'>Nom Etablissement</th>
          </tr>
        </thead>
        <tbody>
          <tr className='h-12'>
            <td className='text-sm text-slate-500'>Ahdil</td>
            <td className='text-sm text-slate-500'>Houggat</td>
          </tr>
          <tr className='h-12 border-t-2'>
            <td className='text-sm text-slate-500'>Ait Hadi</td>
            <td className='text-sm text-slate-500'>Ait Hadi</td>
          </tr>
          <tr className='h-12 border-t-2'>
            <td className='text-sm text-slate-500'>Lamzoudia</td>
            <td className='text-sm text-slate-500'>Sidi Amara</td>
          </tr>
          <tr className='h-12 border-t-2'>
            <td className='text-sm text-slate-500'>Oulad Moumna</td>
            <td className='text-sm text-slate-500'>Oulad Moumna</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

// use when you need to display data in a bar graph
function IndicatorTypeC({ title, gridTemplate, data, options, deviceType }) {
  return (
    <div
      className={`flex h-full w-full flex-col flex-wrap items-center gap-5 rounded-md bg-slate-50 p-6 sm:p-16 ${gridTemplate}`}
    >
      <div className='min-w-lg flex w-full max-w-4xl flex-col gap-10'>
        <div className='flex flex-col justify-between gap-8 sm:flex-row lg:flex-col'>
          <span className='w-full text-sm font-semibold sm:text-xl'>
            {title}
          </span>
          {/* <div className='flex items-center gap-3 self-end'>
            <label className='text-slate-500' htmlFor='region'>
              Region
            </label>
            <select
              className='rounded-lg px-2 py-2 text-xs'
              name='region'
              id='region'
            >
              <div className='menu'>
                <option>Marrakech-Safi</option>
                <option>Souss-Massa</option>
                <option>Settat-Casablanca</option>
                <option>Beni Mellal-Khénifra</option>
              </div>
            </select>
          </div> */}
        </div>
        <Bar
          data={data}
          options={options}
          height={200}
          width={deviceType ? 200 : 500}
        />
      </div>
    </div>
  );
}

// use when you need to display data in a form of numbers
function IndicatorTypeD({ title, value, icon }) {
  return (
    <div className='flex h-full w-full flex-col justify-between gap-5 rounded-md bg-slate-50 p-9'>
      <span className='text-start text-lg sm:text-xl'>{title}</span>
      <div className='flex items-center gap-4'>
        <div className='rounded-xl bg-fieldDrab-50 p-4'>
          <FontAwesomeIcon size='xl' className='text-fieldDrab-500' icon={icon} />
        </div>
        <span className='text-6xl'>
          <CountUp end={value} />
        </span>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const [isSelected, setIsSelected] = useState({
    region: "",
    province: "",
    commune: "",
  });

  const [isMobile, setIsMobile] = useState(
    window.innerWidth <= 640 ? true : false
  );

  useEffect(() => {
    window.onresize = () => {
      console.log(window.innerWidth);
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
      <Header page='Dashboard'/>
      <div className='relative flex'>
        <SideBar deviceRes={isMobile} />
        <div
          className={`indicators ${
            isMobile ? "m-0" : "ml-16"
          } grid h-full w-full grid-cols-2 items-center gap-5 self-center p-5 md:px-16 md:py-4 lg:grid-cols-3`}
        >
          {/* section for filtering the data below */}
          <div className='col-span-full my-3 grid gap-x-12 gap-y-6 filter'>
            <div className='flex items-center justify-between gap-3'>
              <label className='text-slate-500' htmlFor='region'>
                Region
              </label>
              <select
                className='w-full max-w-[13rem] rounded-lg bg-slate-100 px-2 py-3 text-xs sm:w-auto'
                name='region'
                id='region'
                onChange={handelSelect}
                // onChange={e => console.log(e.target.options.selectedIndex)}
              >
                <option>None</option>
                <option>Marrakech-Safi</option>
                <option>Souss-Massa</option>
                <option>Settat-Casablanca</option>
                <option>Beni Mellal-Khénifra</option>
              </select>
            </div>
            <div className='flex items-center justify-between gap-3 self-end'>
              <label className='text-slate-500' htmlFor='region'>
                Province
              </label>
              <select
                className='w-full max-w-[13rem] rounded-lg bg-slate-100 px-2 py-3 text-xs sm:w-auto'
                name='province'
                id='province'
                onChange={handelSelect}
                disabled={isSelected.region ? false : true}
              >
                <option>None</option>
                <option>Marrakech-Safi</option>
                <option>Souss-Massa</option>
                <option>Settat-Casablanca</option>
                <option>Beni Mellal-Khénifra</option>
              </select>
            </div>
            <div className='flex items-center justify-between gap-3 self-end'>
              <label className='text-slate-500' htmlFor='region'>
                Commune
              </label>
              <select
                className='w-full max-w-[13rem] rounded-lg bg-slate-100 px-2 py-3 text-xs sm:w-auto'
                name='commune'
                id='commune'
                onChange={handelSelect}
                disabled={isSelected.province ? false : true}
              >
                <option>None</option>
                <option>Marrakech-Safi</option>
                <option>Souss-Massa</option>
                <option>Settat-Casablanca</option>
                <option>Beni Mellal-Khénifra</option>
              </select>
            </div>
          </div>
          {/* Indicators for the dashbord */}
          <div className='col-start-1 col-end-3 grid w-full grid-cols-1 gap-5 text-lg font-semibold sm:grid-cols-2 lg:col-start-1 lg:col-end-3'>
            <IndicatorTypeD
              title={
                "Nombre d'établissements de santé ne disposant pas d'internat"
              }
              value={32}
              icon={faHospital}
            />
            <IndicatorTypeD
              title={"Nombre de douar qui sont pas physique"}
              value={40}
              icon={faTents}
            />
            <IndicatorTypeD
              title={"Établissement de santé sans service d'urgence"}
              value={15}
              icon={faTruckMedical}
            />
            <IndicatorTypeD
              title={"Nombre d'établissements qui manquent de transport"}
              value={30}
              icon={faBus}
            />
          </div>
          <IndicatorTypeB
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
          />
        </div>
      </div>
    </>
  );
}
