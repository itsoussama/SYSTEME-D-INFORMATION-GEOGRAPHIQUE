import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  RadialLinearScale
} from "chart.js";

import { Bar, Doughnut, PolarArea } from "react-chartjs-2";

import Header from "../Layout/Header";

import { etablissement, PopOptions, etabOptions, population } from "./Data";

import CountUp from "react-countup";

import "./Dashboard.css";
import { useEffect, useState } from "react";
import {
  faHouseChimney,
  faRoad,
  faTents,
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

function IndicatorTypeA({ title, gridTemplate }) {
  return (
    <div
      className={`flex w-full flex-col flex-wrap items-center gap-5 rounded-md bg-slate-50 p-9 ${gridTemplate}`}
    >
      <div className="w-full max-w-[18rem] min-w-[15rem] space-y-5">
        <span className='text-lg font-semibold sm:text-xl'>{title}</span>
          <Doughnut data={etablissement} options={etabOptions}/>
      </div>
    </div>
  );
}

function IndicatorTypeB({ gridTemplate }) {
  return (
    <div
      className={`h-full w-full space-y-6 rounded-md bg-slate-50 p-9 ${gridTemplate}`}
    >
      <div className='flex flex-col items-start justify-between gap-x-14 gap-y-4 sm:flex-row lg:flex-col 2xl:flex-row'>
        <span className='w-full text-lg font-semibold sm:text-xl'>
          Province par region
        </span>
        <span className='self-end text-sm'>
          <div className='flex items-center gap-3'>
            <label className='text-slate-500' htmlFor='region'>
              Region
            </label>
            <select className='rounded-lg px-2 py-2 text-xs' name='region' id='region'>
              <option>Marrakech-Safi</option>
              <option>Souss-Massa</option>
              <option>Settat-Casablanca</option>
              <option>Beni Mellal-Khénifra</option>
            </select>
          </div>
        </span>
      </div>
      <table className='w-full'>
        <tr className='h-12'>
          <td className='text-sm text-slate-500'>Marrakech</td>
          <td className='text-sm text-slate-500'>25 Communes</td>
        </tr>
        <tr className='h-12 border-t-2'>
          <td className='text-sm text-slate-500'>Chichaoua</td>
          <td className='text-sm text-slate-500'>12 Communes</td>
        </tr>
        <tr className='h-12 border-t-2'>
          <td className='text-sm text-slate-500'>Al Haouz</td>
          <td className='text-sm text-slate-500'>8 Communes</td>
        </tr>
        <tr className='h-12 border-t-2'>
          <td className='text-sm text-slate-500'>El Kelâa des Sraghna</td>
          <td className='text-sm text-slate-500'>5 Communes</td>
        </tr>
      </table>
    </div>
  );
}

function IndicatorTypeC({ gridTemplate }) {
  return (
    <div
      className={`flex h-full w-full flex-col items-center flex-wrap gap-5 rounded-md bg-slate-50 p-9 ${gridTemplate}`}
    >
      <div className="w-full max-w-lg min-w-lg flex flex-col gap-10">
      <div className='flex flex-col justify-between gap-8 sm:flex-row lg:flex-col'>
        <span className='w-full text-lg font-semibold sm:text-xl'>
          Population des Douars par Commune
        </span>
        <div className='flex items-center gap-3 self-end'>
          <label className='text-slate-500' htmlFor='region'>
            Region
          </label>
          <select className='rounded-lg px-2 py-2 text-xs' name='region' id='region'>
            <option>Marrakech-Safi</option>
            <option>Souss-Massa</option>
            <option>Settat-Casablanca</option>
            <option>Beni Mellal-Khénifra</option>
          </select>
        </div>
      </div>
        <Bar data={population} options={PopOptions} />
      </div>
    </div>
  );
}

function IndicatorTypeD({ title, value, icon }) {
  return (
    <div className='flex h-full w-full flex-col justify-between gap-5 rounded-md bg-slate-50 p-9'>
      <span className='text-start text-lg sm:text-xl'>{title}</span>
      <div className='flex items-center gap-4'>
        <div className='rounded-xl bg-blue-100 p-4'>
          <FontAwesomeIcon size='xl' className='text-blue-500' icon={icon} />
        </div>
        <span className='text-6xl'>
          <CountUp end={value} />
        </span>
      </div>
    </div>
  );
}

export default function Dashboard() {
  return (
    <>
      <Header />
      <div className="flex relative">
        <SideBar />
        <div className='indicators grid h-full w-full ml-16 grid-cols-2 items-center gap-5 self-center p-5 lg:grid-cols-3'>
          <div className='col-start-1 col-end-3 grid w-full grid-cols-1 gap-5 text-lg font-semibold sm:grid-cols-2 lg:col-start-1 lg:col-end-3'>
            <IndicatorTypeD
              title={"Nombre de douar"}
              value={250}
              icon={faHouseChimney}
            />
            <IndicatorTypeD
              title={"Nombre de sous douar"}
              value={80}
              icon={faTents}
            />
            <IndicatorTypeD
              title={"Nombre de Resaux hydro"}
              value={120}
              icon={faWater}
            />
            <IndicatorTypeD title={"Nombre de voirie"} value={30} icon={faRoad} />
          </div>
          <IndicatorTypeB gridTemplate='col-start-1 col-end-3 lg:col-start-3 lg:col-end-4' />
          <IndicatorTypeA
            title={"Nombre d'Etablisement Scolaire par Province"}
            gridTemplate='col-start-1 col-end-3 sm:col-start-1 sm:col-end-2'
          />
          <IndicatorTypeA
            title={"Nombre d'Etablisement Santé par Province"}
            gridTemplate='col-start-1 col-end-3 sm:col-start-2 sm:col-end-3'
          />
          <IndicatorTypeC gridTemplate='col-start-1 col-end-3 lg:col-start-3 lg:col-end-4' />
        </div>
      </div>
    </>
  );
}
