import { axiosPrivate } from "../../../api/auth";
import axios, { AxiosResponse } from "axios";
import BASE_URL from "../../../config";

export interface Address {
  city: string;
  street: string;
  postal_code: number;
}
export interface UserEditableFields {
  firstname: string;
  lastname: string;
  email: string;
  newEmail?: string;
  Address?: Address;
}

export const createReclamation = async (data: any) => {
  const response = await axiosPrivate.post(
    `${BASE_URL}/api/v1/claim/createClaim`,
    data
  );
  console.log(response)
  return response.data;
};




export const initiateEmailChange = async (newEmail: string): Promise<AxiosResponse<any>> => {
  try {
    const response = await axiosPrivate.post(
      `${BASE_URL}/api/v1/posts/sendVerifCode`,
      { user_email: newEmail, request_type: "profileSettings" }
    );
    console.log(response)
    return response;
  } catch (error: any) {
    console.error("Error initiating email change", error.response?.data?.message || error.message);
    throw new Error(error.response?.data?.message || "Email change initiation failed.");
  }
};



export const saveUserProfile = async (user: UserEditableFields): Promise<AxiosResponse<any>> => {
  try {
    const response = await axiosPrivate.put(
      `${BASE_URL}/api/v1/profile/updateProfile`,
      user
    );
    console.log(response)
    return response;
  } catch (error: any) {
    console.error("Failed to update user information", error.response?.data?.message || error.message);
    throw new Error(error.response?.data?.message || "Profile update failed.");
  }
};


export const fetchFavoriteListings = async () => {
  const response = await axiosPrivate.get(`${BASE_URL}/api/v1/favorite/myfavoris`);
  console.log("favorite response:", response)
  return response.data;
};


export const fetchUserInfo = async () => {
  try {
    const response = await axiosPrivate.get(`${BASE_URL}/api/v1/profile/myProfile`); 
    return response.data;
  } catch (error) {
    console.error('Error fetching user info:', error);
    throw error;
  }
};


