import React, { useEffect, useRef } from "react";
import Chart, { ChartConfiguration } from "chart.js/auto";

interface PolarAreaChartProps {
  carsCount: number;
  motosCount: number;
  otherCount: number;
  truckCount: number;
}

const VHPolarAreaChart: React.FC<PolarAreaChartProps> = ({
  carsCount,
  motosCount,
  otherCount,
  truckCount,
}) => {
  const chartRef = useRef<HTMLCanvasElement>(null);
  const chartInstance = useRef<Chart<"polarArea"> | null>(null);

  useEffect(() => {
    if (chartRef.current) {
      if (chartInstance.current) {
        // Destroy the previous chart instance
        chartInstance.current.destroy();
      }

      const ctx = chartRef.current.getContext("2d");
      if (ctx) {
        chartInstance.current = new Chart(ctx, {
          type: "polarArea",
          data: {
            labels: ["cars", "motos", "other", "truck"],
            datasets: [
              {
                data: [carsCount, motosCount, otherCount, truckCount],
                backgroundColor: ["#2fcf9e", "#2a8dfc", "#e95dab", "#FACC16"],
                borderColor: ["#2fcf9e", "#2a8dfc", "#e95dab", "#FACC16"],
                borderWidth: 1,
              },
            ],
          },
          options: {
            scales: {
              r: {
                grid: {
                  color: "rgba(0, 0, 0, 0.1)",
                },
              },
            },
          },
        });
      }
    }

    return () => {
      // Cleanup: destroy the chart instance when the component unmounts
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, [carsCount, motosCount, otherCount, truckCount]);

  return <canvas ref={chartRef} />;
};


 

export default VHPolarAreaChart