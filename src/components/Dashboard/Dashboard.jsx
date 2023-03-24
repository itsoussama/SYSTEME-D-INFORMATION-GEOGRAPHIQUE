import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Doughnut } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);

export const data = {
  labels: ["Marrakech", "Chichaoua", "Al Haouz", "El Kelâa des Sraghna"],
  datasets: [
    {
      label: "Etablisement",
      data: [12, 19, 3, 5],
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
};

const options = {
  plugins: {
    legend: {
      display: true,
      position: "bottom",
      labels: {
        boxWidth: 20,
        boxHeight: 7,
        font: {
          size: 10,
        },
        hidden: true,
        padding: 20,
        usePointStyle: true,
        pointStyle: "circle",
        color: "gray",
      },
    },
    tooltip: {
      // backgroundColor: 'rgb(255,255,255,0.7)',
      usePointStyle: true,
      pointStyle: "circle",
      xAlign: "left",
      titleSpacing: 15,
      padding: 10,
      boxPadding: 10,
    },
  },
};

function IndicatorTypeA() {
  return (
    <div className='flex h-full w-72 flex-col gap-5 rounded-md bg-slate-50 p-6'>
      <span className='text-lg font-semibold'>
        Nombre d'Etablisement Scolaire par Province
      </span>
      <Doughnut data={data} options={options} />
    </div>
  );
}

function IndicatorTypeB() {
  return (
    <div className='h-full w-fit space-y-6 rounded-md bg-slate-50 p-6'>
      <div className='flex items-center gap-x-14'>
        <span className='w-28 text-lg font-medium'>Province par region</span>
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

export default function Dashboard() {
    return (
        <div className=" grid w-full h-full grid-flow-col max-w-max gap-3 items-center">
            <IndicatorTypeB />
            <IndicatorTypeA />
        </div>
  )
}
