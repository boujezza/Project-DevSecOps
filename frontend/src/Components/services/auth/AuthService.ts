import axios, { AxiosResponse } from "axios";
import { axiosPrivate } from "../../../api/auth";
import BASE_URL from "../../../config";


export const signUp = async (userData: any) => {
  try {
    const response = await axios.post(`${BASE_URL}/api/v1/signup`, userData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  CreateUser: {
    profilePicUrl?: string;
  };
}

export const loginRequest = async (email: string, password: string): Promise<LoginResponse> => {
  const response = await axios.post(
    `${BASE_URL}/api/v1/login`,
    { email, password },
    { headers: { "Content-Type": "application/json" } }
  );
  console.log("login response:", response)
  return response.data.data;
};

export const resetPassword = async (email: string, newPassword: string) => {
  try {
    const response = await axios.post(`${BASE_URL}/api/v1/resetPassword`,
 {
      email: email,
      newPassword: newPassword,
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};


export const sendVerificationCode = async (email: string, reason: string) => {
  try {
    const response = await axios.post(`${BASE_URL}/api/v1/posts/sendVerifCode`, { user_email: email, request_type: reason});
    console.log('request_type', reason)
    console.log("Verification code sent", response.data);
    return response.data; 
  } catch (error) {
    console.error("Failed to send verification code", error);
    throw error; 
  }
};

export const verifyCode = async (
  email: string,
  code: string
): Promise<AxiosResponse<any>> => {
  try {
    const response = await axios.post(
      `${BASE_URL}/api/v1/posts/verifyCode`,
      {
        user_email: email,
        verificationCode: code,
      }
    );
    console.log("Code verified successfully!");
    return response;
  } catch (error:any) {
    console.error("Verification failed:", error.response?.data?.message || error.message);
    throw new Error(error.response?.data?.message || "Verification failed due to a server error.");
  }
};


export const resendVerificationCode = async (
    email: string, 
    reason : string
  ): Promise<AxiosResponse<any>> => {
    try {
      const response = await axios.post(
        `${BASE_URL}/api/v1/posts/sendVerifCode`,
        { user_email: email, request_type: reason  }
      );
      console.log("Resend successful:", response.data);
      return response;
    } catch (error) {
      console.error("Resend failed:", error);
      throw error; 
    }
  };


export const changePassword = async (currentPassword: string, newPassword: string) => {
  try {
    const response = await axiosPrivate.put(`${BASE_URL}/api/v1/profile/changepassword`, {
      currentPassword,
      newPassword,
    });
    return response.data;
  } catch (error: any) {
    throw new Error(error.response?.data?.message || "Failed to update password");
  }
};

export const deleteAccount = async () => {
  try {
    const response = await axiosPrivate.delete(`${BASE_URL}/api/v1/profile/deletedAccount`);
    return response.data;
  } catch (error: any) {
    throw new Error(error.response?.data?.message || "Failed to delete account");
  }
};



