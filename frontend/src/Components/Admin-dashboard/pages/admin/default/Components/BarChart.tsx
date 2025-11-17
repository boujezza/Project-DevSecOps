import React from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

Chart.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

interface BarChartProps {
  realEstateCount: number;
  vehicleCount: number;
}

const BarChart: React.FC<BarChartProps> = ({
  realEstateCount,
  vehicleCount,
}) => {
  const data = {
    labels: ["Real Estate", "Vehicles"],
    datasets: [
      {
        label: "Real Estate Count",
        data: [realEstateCount, 0],
        backgroundColor: "#42A5F5",
        borderColor: "#1E88E5",
        borderWidth: 2,
      },
      {
        label: "Vehicle Count",
        data: [0, vehicleCount],
        backgroundColor: "#FF6384",
        borderColor: "#FF6384",
        borderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "top" as const,
        labels: {
          usePointStyle: true,
          pointStyle: "rectRounded",
        },
      },
      title: {
        display: true,
        text: "Real Estate and Vehicle Counts",
      },
    },
    scales: {
      x: {
        stacked: true,
      },
      y: {
        stacked: true,
      },
    },
  };

  return <Bar data={data} options={options} />;
};

export default BarChart;
