// Data that shows number of population by coummunes
// const labels = Utils.months({ count: 7 });

export const population = {
  labels: ["Marrakech", "Chichaoua", "Al Haouz", "El Kelâa des Sraghna"],
  datasets: [
    {
      label: "Population",
      data: [65, 59, 80, 81],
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

export const PopOptions = {
  indexAxis: "y",
  responsive: true,
  plugins: {
    legend: {
      display: false,
      position: "bottom",
    },
    title: {
      display: false,
      text: "Chart.js Bar Chart",
    },
  },
};

// Data that show number of school by communes
export const etablissement = {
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

export const etabOptions = {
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
