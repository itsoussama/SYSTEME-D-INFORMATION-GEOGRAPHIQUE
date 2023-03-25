import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
} from "chart.js";
import { Bar, Doughnut } from "react-chartjs-2";
import Header from "../Layout/Header";
import { etablissement, PopOptions, etabOptions, population } from "./Data";

import './Dashboard.css'
ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title
);

function IndicatorTypeA() {
  return (
    <div className='flex max-h-sm w-full max-w-md flex-col flex-wrap gap-5 rounded-md bg-slate-50 p-9'>
      <span className='text-lg font-semibold'>
        Nombre d'Etablisement Scolaire par Province
      </span>
      <Doughnut data={etablissement} options={etabOptions} />
    </div>
  );
}

function IndicatorTypeB() {
  return (
    <div className='h-full w-full space-y-6 rounded-md bg-slate-50 p-9'>
      <div className='flex items-center gap-x-14'>
        <span className='w-28 text-lg font-semibold'>Province par region</span>
        <span className='text-sm'>
          <div className='flex flex-col gap-y-3'>
            <div className='space-x-3'>
              <label className='text-slate-500' htmlFor='region'>
                Region
              </label>
              <select
                className='rounded-lg px-2 py-2'
                name='region'
                id='region'
              >
                <option>Marrakech-Safi</option>
                <option>Souss-Massa</option>
                <option>Settat-Casablanca</option>
                <option>Beni Mellal-Khénifra</option>
              </select>
            </div>
            {/* <div className='space-x-3'>
              <label className='text-slate-500' htmlFor='region'>
                Province
              </label>
              <select
                className='rounded-lg px-2 py-1'
                name='province'
                id='province'
              >
                <option>Marrakech</option>
                <option>Chichaoua</option>
                <option>Al Haouz</option>
                <option>El Kelâa des Sraghna</option>
              </select>
            </div> */}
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

function IndicatorTypeC() {
  return (
    <div className='flex h-full w-full min-w-max col-span-full sm:col-span-1 flex-col flex-wrap gap-5 rounded-md bg-slate-50 p-9'>
      <div className="flex justify-between gap-8">
        <span className='text-lg font-semibold w-52'>
          Population des Douars par Commune
        </span>
        <div className='flex items-center gap-3'>
          <label className='text-slate-500' htmlFor='region'>
            Region
          </label>
          <select className='rounded-lg px-2 py-2' name='region' id='region'>
            <option>Marrakech-Safi</option>
            <option>Souss-Massa</option>
            <option>Settat-Casablanca</option>
            <option>Beni Mellal-Khénifra</option>
          </select>
        </div>
      </div>
      <Bar data={population} options={ PopOptions } />
    </div>
  );
}

export default function Dashboard() {
  return (
    <>
      <Header />
      <div className='indicators grid h-full w-full max-w-max grid-cols-1 items-center px-5 gap-5 self-center sm:grid-cols-2 md:grid-cols-3'>
        <IndicatorTypeB />
        <IndicatorTypeA />
        <IndicatorTypeC />
      </div>
    </>
  );
}
