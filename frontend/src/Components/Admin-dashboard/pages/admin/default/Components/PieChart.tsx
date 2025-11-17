import React from "react";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

interface PieChartProps {
  postForSellCount: number;
  postForRentCount: number;
}

const PieChart: React.FC<PieChartProps> = ({
  postForSellCount,
  postForRentCount,
}) => {
  const data = {
    labels: ["Posts for Sell", "Posts for Rent"],
    datasets: [
      {
        data: [postForSellCount, postForRentCount],
        backgroundColor: ["#2fcf9e", "#2a8dfc"],
        hoverBackgroundColor: ["#2fcf9e", "#2a8dfc"],
      },
    ],
  };

  return <Pie data={data} />;
};

export default PieChart;
