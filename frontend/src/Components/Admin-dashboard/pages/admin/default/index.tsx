import React, { useEffect, useState } from "react";
import Static from "./Components/Static";
import PieChart from "./Components/PieChart";
import BarChart from "./Components/BarChart";
import REPolarAreaChart from "./Components/REPolarAreaChart";
import VHPolarAreaChart from "./Components/VHPolarAreaChart";
import {
  fetchStatistics,
  Statistics,
} from "../../../../services/admin/StaticService";

const MainDashboard: React.FC = () => {
  const [data, setData] = useState<Statistics>({
    postCount: 0,
    postForRentCount: 0,
    postForSellCount: 0,
    realEstateCount:0,
    realEstateCounts: {
      apartment: 0,
      villa: 0,
      shop: 0,
      office: 0,
    },
    vehicleCounts: {
      cars:0,
      motos:0,
      other:0,
      truck:0,
    },
    userCount: 0,
    vehicleCount: 0,
  });

  useEffect(() => {
    const getStatistics = async () => {
      try {
        const statistics = await fetchStatistics();
        console.log("statics:", statistics);
        setData(statistics);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    getStatistics();
  }, []);

  return (
    <div className="mb-10">
      <Static {...data} />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8 h-full">
        <div className="flex flex-col items-center justify-center  h-full w-64">
          <h2 className="text-2xl font-bold mb-4">Posts Distribution</h2>
          <PieChart
            postForSellCount={data.postForSellCount}
            postForRentCount={data.postForRentCount}
          />
        </div>

        <div className="flex flex-col items-center justify-center h-full w-64">
          <h2 className="text-2xl font-bold mb-4">
            Vehicle Posts Distribution
          </h2>
          <VHPolarAreaChart
            carsCount={data.vehicleCounts.cars}
            motosCount={data.vehicleCounts.motos}
            otherCount={data.vehicleCounts.other}
            truckCount={data.vehicleCounts.truck}
          />
        </div>

        <div className="flex flex-col items-center justify-center h-full w-64">
          <h2 className="text-2xl font-bold mb-4">
            Real Estate Posts Distribution
          </h2>
          <REPolarAreaChart
            apartmentCount={data.realEstateCounts.apartment}
            villaCount={data.realEstateCounts.villa}
            shopCount={data.realEstateCounts.shop}
            officeCount={data.realEstateCounts.office}
          />
        </div>
      </div>

      {/* <div className="flex flex-col items-center top-0 w-64 h-full">
        <h2 className="text-2xl font-bold mb-4 md:mb-32">
          Real Estate and Vehicle Posts
        </h2>
        <BarChart
          realEstateCount={data.realEstateCount}
          vehicleCount={data.vehicleCount}
        />
      </div> */}
    </div>
  );
};

export default MainDashboard;
