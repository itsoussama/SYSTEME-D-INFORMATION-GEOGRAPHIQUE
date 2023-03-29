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
  plugins: {
    legend: {
      display: false,
    },
  },
};

// Data that show number of school by communes
export const etabScolere = {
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

export const etabScolereOptions = {
  plugins: {
    legend: {
      display: true,
      position: "bottom",
      labels: {
        boxWidth: 20,
        boxHeight: 7,
        font: {
          size: 14,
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

// Data that show number of health center by communes
export const etabSante = {
  labels: ["Marrakech", "Chichaoua", "Al Haouz", "El Kelâa des Sraghna"],
  datasets: [
    {
      label: "csrf",
      data: [12, 19, 3, 5],
      backgroundColor: "#f72585",
      borderWidth: 0,
    },
    {
      label: "ld",
      data: [18, 2, 15, 1],
      backgroundColor: "#7209b7",
      borderWidth: 0,
    },
  ],
};

export const etabSanteOptions = {
  plugins: {
    legend: {
      display: true,
      position: "bottom",
      labels: {
        boxWidth: 20,
        boxHeight: 7,
        font: {
          size: 14,
        },
        hidden: true,
        padding: 5,
        usePointStyle: true,
        pointStyle: "circle",
        color: "gray",
      },
    },
    interaction: {
      mode: "index",
      intersect: false,
    },
    scales: {
      x: {
        stacked: true,
      },
      y: {
        stacked: true,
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
export const etabSanteEquipeMed = {
  labels: [
    "hopitaux 1",
    "hopitaux 2",
    "hopitaux 3",
    "hopitaux 4",
    "hopitaux 5",
    "hopitaux 6",
    "hopitaux 7",
    "hopitaux 8",
  ],
  datasets: [
    {
      label: "Médecins",
      data: [2, 0, 3, 5, 4, 1, 0, 2],
      backgroundColor: "#f72585",
      borderWidth: 0,
      stack: "Stack 0",
    },
    {
      label: "infirmiers",
      data: [4, 2, 2, 1, 0, 5, 4, 2],
      backgroundColor: "#7209b7",
      borderWidth: 0,
      stack: "Stack 0",
    },
  ],
};

export const etabSanteEquipeMedOptions = {
  responsive: true,
  interaction: {
    mode: "index",
    intersect: false,
  },
  scales: {
    x: {
      stacked: true,
    },
    y: {
      stacked: true,
    },
  },
  plugins: {
    legend: {
      display: true,
      position: "bottom",
      labels: {
        boxWidth: 20,
        boxHeight: 7,
        font: {
          size: 14,
        },
        hidden: true,
        padding: 5,
        usePointStyle: true,
        pointStyle: "circle",
        color: "gray",
      },
    },
    // interaction: {
    //   mode: "index",
    //   intersect: false,
    // },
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
