import React from 'react'
import Banner from '../../Common/profile/Components/Banner'
import UserInfo from '../../Common/profile/Components/UserInfo'
const AccountSetting = () => {
  return (
    <div className='flex flex-col gap-y-4 md:mx-20 mb-10'>
      <Banner/>
      <UserInfo/>
    </div>
  )
}

export default AccountSetting




































/*import React, { useState, useEffect } from "react";
import { UserProfileInfo } from "../../services/UserTypes";
import { axiosPrivate } from "../../../api/axios";
import axios from "axios";

import { sendVerificationCode } from "../../services/apiService";
import { useModals } from "../../../Context/ModalContext";
import ProfileImage from "../../UserProfile/ProfileImage";

interface ApiResponse {
  message: string;
  statusCode: number;
  data: UserProfileInfo;
}
const AccountSetting: React.FC = () => {
  const [userInfo, setUserInfo] = useState<UserProfileInfo | null>(null);
  const [editingName, setEditingName] = useState(false);
  const [editingEmail, setEditingEmail] = useState(false);
  const [editedInfo, setEditedInfo] = useState({
    firstname: "",
    lastname: "",
    email: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState({
    type: "",
    message: "",
  });
  const { setEmail, openModal } = useModals();

  useEffect(() => {
    const fetchUserInfo = async () => {
      try {
        const response = await axiosPrivate.get<ApiResponse>(
          "http://localhost:3000/api/v1/profile/my"
        );
        setUserInfo(response.data.data);
        setEditedInfo({
          firstname: response.data.data.firstname,
          lastname: response.data.data.lastname,
          email: response.data.data.email,
        });
      } catch (error) {
        console.error("Failed to fetch user information", error);
        setFeedbackMessage({
          type: "error",
          message: "Failed to fetch user information",
        });
      }
    };
    fetchUserInfo();
  }, []);

  const handleEditName = () => setEditingName(true);
  const handleEditingEmail = () => setEditingEmail(true);

  const updateEmailInDatabase = async (newEmail: string) => {
    try {
      const response = await axiosPrivate.put(
        "http://localhost:3000/api/v1/profile/",
        {
          email: newEmail,
        }
      );
      if (response.status === 200) {
        // Make sure userInfo is not null before spreading and updating
        if (userInfo) {
          setUserInfo({ ...userInfo, email: newEmail });
          setFeedbackMessage({
            type: "success",
            message: "Email updated successfully.",
          });
          setEditingEmail(false);
        } else {
          // Handle case where userInfo might be null
          console.error(
            "Failed to update email because user info is not available."
          );
        }
      }
    } catch (error) {
      handleServerError(error);
    }
  };

  const validateInput = () => {
    if (!editedInfo.firstname.trim() || !editedInfo.lastname.trim()) {
      setFeedbackMessage({
        type: "error",
        message: "First name and last name cannot be empty.",
      });
      return false;
    }
    if (
      editingEmail &&
      !editedInfo.email.trim().match(/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/)
    ) {
      setFeedbackMessage({
        type: "error",
        message: "Please enter a valid email address.",
      });
      return false;
    }
    return true;
  };

 const handleSave = async (field: string) => {
    setIsLoading(true);
    setFeedbackMessage({ type: "", message: "" });

    if (!validateInput()) {
        setIsLoading(false);
        return;
    }

    let dataToSend = {};
    let hasChanges = false;

    if (field === "name") {
        if (editedInfo.firstname !== userInfo?.firstname) {
            dataToSend = { ...dataToSend, firstname: editedInfo.firstname };
            hasChanges = true;
        }
        if (editedInfo.lastname !== userInfo?.lastname) {
            dataToSend = { ...dataToSend, lastname: editedInfo.lastname };
            hasChanges = true;
        }
    } else if (field === "email" && editedInfo.email !== userInfo?.email) {
        hasChanges = true;
    }

    // Check if no data has been changed
    if (!hasChanges) {
        setFeedbackMessage({
            type: "error",
            message: "No changes to save!",
        });
        setIsLoading(false);
        return;
    
    } else if (field === "email" && editedInfo.email !== userInfo?.email) {
      try {
        const result = await sendVerificationCode(
          editedInfo.email,
          "profileSettings"
        );
        if (result.success) {
          setEmail(editedInfo.email);
          openModal(
            "VerifyEmailSetting",
            editedInfo.email,
            undefined,
            "profileSettings"
          );
          updateEmailInDatabase(editedInfo.email);
        } else {
          setFeedbackMessage({
            type: "error",
            message:
              result.errorMessage ||
              "Failed to send verification code. Please try again.",
          });
        }
        setIsLoading(false);
        return;
      } catch (error) {
        handleServerError(error);
      }
    }

    if (hasChanges) {
      try {
        const response = await axiosPrivate.put(
          "http://localhost:3000/api/v1/profile/",
          dataToSend
        );
        setUserInfo({ ...userInfo, ...response.data.data });
        setEditingName(false);
        setEditingEmail(false);
        setFeedbackMessage({
          type: "success",
          message: "Information updated successfully.",
        });
      } catch (error) {
        console.error("Failed to update", error);
        handleServerError(error);
       
      }
    } 
    setIsLoading(false);
  };

  const handleServerError = (error: any) => {
    if (axios.isAxiosError(error) && error.response) {
      setFeedbackMessage({
        type: "error",
        message:
          error.response.data.message ||
          "An unexpected error occurred. Please try again later.",
      });
    } else {
      setFeedbackMessage({
        type: "error",
        message:
          "An unexpected error occurred. Please check your network connection and try again.",
      });
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEditedInfo({ ...editedInfo, [e.target.name]: e.target.value });
  };

  if (!userInfo) {
    return <div>Loading...</div>;
  }

  return (
    <div className="p-4 md:p-8 rounded-lg">
      <h1 className="text-lg md:text-xl font-semibold mb-4 text-center text-yellow-600 tracking-widest">
        Account Settings
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-1 p-10">
          <div className="flex flex-col items-center mb-2">
            <ProfileImage />
          </div>
        </div>
        <div className="md:col-span-2 py-16">
          <div className="mb-4">
          
            <span className="text-base font-medium text-gray-700 tracking-tight pb-4">
              Full name
            </span>
            <div
              className={
                editingName
                  ? "flex flex-col md:flex-row items-center justify-between gap-2"
                  : "flex flex-row items-center justify-between"
              }
            >
              {editingName ? (
                <>
                  <input
                    type="text"
                    name="firstname"
                    placeholder="First Name"
                    value={editedInfo.firstname}
                    onChange={handleChange}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none sm:text-sm"
                  />
                  <input
                    type="text"
                    name="lastname"
                    placeholder="Last Name"
                    value={editedInfo.lastname}
                    onChange={handleChange}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none sm:text-sm"
                  />
                  <button
                    onClick={() => handleSave("name")}
                    className="mt-2 md:mt-0 md:ml-2 px-4 py-2 text-white bg-yellow-500 hover:bg-yellow-600 rounded-md focus:outline-none"
                  >
                    Save
                  </button>
                </>
              ) : (
                <>
                  <span className="font-light">{`${userInfo.firstname} ${userInfo.lastname}`}</span>
                  <button
                    onClick={handleEditName}
                    className="text-yellow-600 text-semibold underline hover:text-yellow-500 focus:outline-none"
                  >
                    Edit
                  </button>
                </>
              )}
            </div>
         
            <div className="mb-4 mt-4">
              <span className="text-base font-medium text-gray-700 tracking-tight">
                Email address
              </span>
              <div
                className={
                  editingEmail
                    ? "flex flex-col md:flex-row items-center justify-between"
                    : "flex flex-row items-center justify-between"
                }
              >
                {editingEmail ? (
                  <>
                    <input
                      type="email"
                      name="email"
                      placeholder="Email"
                      value={editedInfo.email}
                      onChange={handleChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none sm:text-sm"
                    />
                    <button
                      onClick={() => handleSave("email")}
                      className="mt-2 md:mt-0 md:ml-2 px-2 py-2 text-white bg-yellow-500 hover:bg-yellow-600 rounded-md focus:outline-none"
                    >
                      Save
                    </button>
                  </>
                ) : (
                  <>
                    <span className="font-light">{userInfo.email}</span>
                    <button
                      onClick={handleEditingEmail}
                      className="text-yellow-600 text-semibold underline hover:text-yellow-500 focus:outline-none"
                    >
                      Edit
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
          {feedbackMessage.message && (
            <div
              className={`${
                feedbackMessage.type === "error"
                  ? "text-red-600"
                  : "text-green-600"
              } p-2`}
            >
              {feedbackMessage.message}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AccountSetting;*/
