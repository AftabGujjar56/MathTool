"use client";

import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

export default function Graph({ originalFn, resultFn }) {
  const xValues = [];
  for (let i = -10; i <= 10; i += 0.5) xValues.push(i);

  const originalY = xValues.map(x => {
    return originalFn.reduce((sum, term) => {
      const coeff = term.coeff.num / term.coeff.den;
      return sum + coeff * Math.pow(x, term.power);
    }, 0);
  });

  const resultY = xValues.map(x => {
    return resultFn.reduce((sum, term) => {
      const coeff = term.coeff.num / term.coeff.den;
      return sum + coeff * Math.pow(x, term.power);
    }, 0);
  });

  const data = {
    labels: xValues,
    datasets: [
      {
        label: "Original Function",
        data: originalY,
        borderColor: "rgba(75,192,192,1)",
        borderWidth: 2,
        fill: false
      },
      {
        label: "Result Function",
        data: resultY,
        borderColor: "rgba(255,99,132,1)",
        borderWidth: 2,
        fill: false
      }
    ]
  };

  const options = {
    responsive: true,
    plugins: {
      tooltip: {
        mode: 'index',
        intersect: false
      },
      legend: {
        position: 'top'
      }
    },
    interaction: {
      mode: 'nearest',
      axis: 'x',
      intersect: false
    },
    scales: {
      x: { title: { display: true, text: "x" } },
      y: { title: { display: true, text: "y" } }
    }
  };

  return <Line data={data} options={options} />;
}
