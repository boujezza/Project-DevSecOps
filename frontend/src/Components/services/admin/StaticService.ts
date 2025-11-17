
import { axiosPrivate } from "../../../api/auth";
import BASE_URL from "../../../config";

// interface Stats {
//   postCount: number;
//   realEstateCount: number;
//   userCount: number;
//   vehicleCount: number;
//   postForRentCount?: Record<string, number>;
//   postForSellCount?: Record<string, number>;
// }

// export const getDashboardStats = async (): Promise<Stats> => {
//   const response = await axiosPrivate.get('http://localhost:3000/api/v1/posts/dashboard/stats');
//   console.log("Static response:", response.data);
//   return response.data;
// };

export interface Statistics {
  postCount: number;
  postForRentCount: number;
  postForSellCount: number;
  realEstateCount: number;
  vehicleCount: number;

  realEstateCounts: {
    apartment: number;
    villa: number;
    shop: number;
    office: number;
  };
  vehicleCounts: {
    cars: number;
    motos: number;
    other: number;
    truck: number;
  }
  userCount: number;
}


const API_URL = `${BASE_URL}/api/v1/posts/dashboard/stats`;

export const fetchStatistics = async (): Promise<Statistics> => {
  try {
    const response = await axiosPrivate.get(API_URL);
    return response.data;
  } catch (error) {
    throw new Error('Failed to fetch statistics');
  }
};


