// // Fetch Real Estate all posts 

// import axios from "axios";
// import { REPostDetails } from "../../../Types/postsDataTypes";

// interface QueryParams {
//   category: string;
//   action: string;
//   Country?: string;
//   propertyType?: string;
// }

// // Define the structure of the API response
// interface ApiResponse {
//   data: {
//     docs: REPostDetails[];
//   };
// }

// export const fetchListings = async (filters: {
//   Country?: string;
//   propertyType?: string;
// }): Promise<REPostDetails[]> => {
//   try {
//     const { Country, propertyType } = filters;

//     const params: QueryParams = {
//       category: "realEstate",
//       action: "sell",
//     };

//     if (Country) params.Country = Country;
//     if (propertyType) params.propertyType = propertyType;

//     console.log("Sending API request with params:", params);

//     // Use ApiResponse as the type for axios response
//     const response = await axios.get<ApiResponse>(
//       "http://localhost:3000/api/v1/posts/all",
//       { params }
//     );
//     console.log("API Response:", response.data);

//     // Return the docs property from the API response
//     return response.data.data.docs;
//   } catch (err) {
//     const error = err as Error;
//     console.error("Failed to fetch listings:", error.message);
//     throw error;
//   }
// };

// postService.ts

import { axiosPrivate } from "../../../api/auth";
import BASE_URL from "../../../config";

export const getPostType = async (postId: string): Promise<string> => {
  try {
    const response = await axiosPrivate.get(
      `${BASE_URL}/api/v1/posts/${postId}`
    );
    console.log("post type :", response)
    console.log("category:", response.data.data.category)
    return response.data.data.category;
  } catch (error) {
    console.error("Error fetching post:", error);
    return "";
  }
};

