// import React, { useState, useEffect } from "react";
// import { MdModeEditOutline } from "react-icons/md";
// import Card from "../../../Admin-dashboard/Components/Card";
// import { useAuth } from "../../../../Hooks/AuthProvider";
// import {
//   initiateEmailChange,
//   saveUserProfile,
//   UserEditableFields,
//   Address,
// } from "../../../services/User/UserService";
// import { verifyCode } from "../../../services/auth/AuthService";

// const UserInfo: React.FC = () => {
//   const { userFirstName, userLastName, userEmail } = useAuth();

//   const defaultAddress: Address = {
//     city: "",
//     street: "",
//     postal_code: 0,
//   };

//   const [isEditing, setIsEditing] = useState(false);
//   const [isVerifying, setIsVerifying] = useState(false);
//   const [verificationCode, setVerificationCode] = useState("");
//   const [verificationError, setVerificationError] = useState("");
//   const [user, setUser] = useState<UserEditableFields>({
//     firstname: userFirstName || "",
//     lastname: userLastName || "",
//     email: userEmail || "",
//     Address: defaultAddress,
//   });

//   const [newEmail, setNewEmail] = useState<string>(userEmail || "");

//   useEffect(() => {
//     setUser({
//       firstname: userFirstName || "",
//       lastname: userLastName || "",
//       email: userEmail || "",
//       Address: { ...defaultAddress },
//     });
//   }, [userFirstName, userLastName, userEmail]);

//   useEffect(() => {
//     sessionStorage.setItem("userFirstName", user.firstname);
//     sessionStorage.setItem("userLastName", user.lastname);
//     sessionStorage.setItem("userEmail", user.email);
//   }, [user]);

//   const handleChange = (field: keyof UserEditableFields, value: string) => {
//     setUser({ ...user, [field]: value });
//   };

//   const handleAddressChange = (
//     field: keyof Address,
//     value: string | number
//   ) => {
//     setUser({
//       ...user,
//       Address: { ...user.Address, [field]: value } as Address,
//     });
//   };

//   const handleEmailChange = (value: string) => {
//     setNewEmail(value);
//   };

//   const confirmEmailChange = async () => {
//     if (newEmail === user.email || !newEmail) {
//       return;
//     }
//     try {
//       const response = await initiateEmailChange(newEmail);
//       console.log("Email change initiation response:", response);
//       setIsVerifying(true);
//     } catch (error) {
//       console.error("Error initiating email change", error);
//     }
//   };

//   const verifyEmailChange = async () => {
//     try {
//       const response = await verifyCode(newEmail, verificationCode);
//       console.log("Email updated successfully", response);
//       setUser((prev) => ({
//         ...prev,
//         email: newEmail,
//       }));
//       setIsVerifying(false);
//       setNewEmail("");
//       await saveChanges(false);
//     } catch (error) {
//       setVerificationError("Verification failed, please try again.");
//       console.error("Failed to verify new email", error);
//     }
//   };

//   const toggleEditMode = () => {
//     setIsEditing(!isEditing);
//     setNewEmail(user.email);
//   };

//   const saveChanges = async (isEmailChange = true) => {
//     if (isEmailChange && newEmail !== user.email) {
//       await confirmEmailChange();
//     } else {
//       try {
//         const response = await saveUserProfile(user);
//         console.log("Profile update response:", response);
//         toggleEditMode();
//       } catch (error) {
//         console.error("Failed to update user information", error);
//       }
//     }
//   };

//   return (
//     <Card extra={"w-full p-4 h-full md:ml-4"}>
//       <div className="mb-8 w-full">
//         <h4 className="text-xl font-bold text-black">User Information</h4>
//         <p className="mt-2 text-base text-black">
//           Here you can find more details about your profile.
//         </p>
//       </div>

//       {user && (
//         <>
//           <EditableField
//             label="FirstName"
//             value={user.firstname}
//             isEditing={isEditing}
//             onChange={(value) => handleChange("firstname", value)}
//             toggleEditMode={toggleEditMode}
//           />
//           <EditableField
//             label="LastName"
//             value={user.lastname}
//             isEditing={isEditing}
//             onChange={(value) => handleChange("lastname", value)}
//             toggleEditMode={toggleEditMode}
//           />
//           <EditableField
//             label="Email"
//             value={isEditing ? newEmail : user.email}
//             isEditing={isEditing}
//             onChange={handleEmailChange}
//             toggleEditMode={toggleEditMode}
//           />
//           {isVerifying && (
//             <div className="mt-3">
//               <p className="text-sm text-gray-600 mt-2">
//                 Please verify your new email address. We have sent a code to
//                 your new email.
//               </p>
//               <input
//                 type="text"
//                 placeholder="Enter verification code"
//                 value={verificationCode}
//                 onChange={(e) => setVerificationCode(e.target.value)}
//                 className="form-input rounded-sm"
//               />
//               <button
//                 onClick={verifyEmailChange}
//                 className="mt-2 rounded bg-yellow-500 py-2 px-4 ml-2 text-white hover:bg-yellow-400"
//               >
//                 Verify Code
//               </button>
//               {verificationError && (
//                 <p className="text-red-500">{verificationError}</p>
//               )}
//             </div>
//           )}

          
//           <EditableField
//             label="City"
//             value={user.Address?.city || ""}
//             isEditing={isEditing}
//             onChange={(value) => handleAddressChange("city", value)}
//             toggleEditMode={toggleEditMode}
//           />
//           <EditableField
//             label="Street"
//             value={user.Address?.street || ""}
//             isEditing={isEditing}
//             onChange={(value) => handleAddressChange("street", value)}
//             toggleEditMode={toggleEditMode}
//           />
//           <EditableField
//             label="Postal Code"
//             value={user.Address?.postal_code.toString() || ""}
//             isEditing={isEditing}
//             onChange={(value) => handleAddressChange("postal_code", value)}
//             toggleEditMode={toggleEditMode}
//           />

//           {isEditing ? (
//             <button
//               onClick={() => saveChanges(false)}
//               className="mt-4 rounded bg-yellow-500 py-2 px-4 text-white hover:bg-yellow-400"
//             >
//               Save Changes
//             </button>
//           ) : (
//             <button
//               onClick={toggleEditMode}
//               className="mt-4 rounded bg-yellow-500 py-2 px-4 text-white text-lg font-semibold hover:bg-yellow-400"
//             >
//               Edit
//             </button>
//           )}
//         </>
//       )}
//     </Card>
//   );
// };

// const EditableField = ({
//   label,
//   value,
//   isEditing,
//   onChange,
//   toggleEditMode,
// }: {
//   label: string;
//   value: string;
//   isEditing: boolean;
//   onChange: (value: string) => void;
//   toggleEditMode: () => void;
// }) => (
//   <div className="mt-3 flex w-full items-center justify-between rounded-2xl bg-white p-3 shadow-3xl shadow-shadow-500 dark:!bg-navy-700 dark:shadow-none">
//     <div className="flex items-center">
//       <div className="ml-4">
//         <p className="text-base font-medium text-navy-700 dark:text-white">
//           {label}
//         </p>
//         {isEditing ? (
//           <input
//             type="text"
//             className="mt-2 form-input w-full rounded-md border-gray-300 shadow-sm"
//             value={value}
//             onChange={(e) => onChange(e.target.value)}
//           />
//         ) : (
//           <p className="mt-2 text-sm text-gray-600">{value}</p>
//         )}
//       </div>
//     </div>
//     <div className="mr-4 flex items-center justify-center text-gray-600 dark:text-white">
//       <MdModeEditOutline onClick={toggleEditMode} />
//     </div>
//   </div>
// );

// export default UserInfo;


import React, { useState, useEffect } from "react";
import { MdModeEditOutline } from "react-icons/md";
import Card from "../../../Admin-dashboard/Components/Card";
import { useAuth } from "../../../../Hooks/AuthProvider";
import {
  fetchUserInfo,
  initiateEmailChange,
  saveUserProfile,
  UserEditableFields,
  Address,
} from "../../../services/User/UserService";
import { verifyCode } from "../../../services/auth/AuthService";

const UserInfo: React.FC = () => {
  const { userFirstName, userLastName, userEmail } = useAuth();

  const [isEditing, setIsEditing] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationCode, setVerificationCode] = useState("");
  const [verificationError, setVerificationError] = useState("");
  const [user, setUser] = useState<UserEditableFields | null>(null);
  const [newEmail, setNewEmail] = useState<string>(userEmail || "");

  useEffect(() => {
    const getUserInfo = async () => {
      try {
        const response = await fetchUserInfo();
        if (response.statusCode === 200) {
          const userInfo = response.data;
          setUser(userInfo);
          setNewEmail(userInfo.email || "");
        } else {
          console.error("Failed to fetch user information:", response.message);
        }
      } catch (error) {
        console.error("Failed to fetch user information", error);
      }
    };

    getUserInfo();
  }, []);

  useEffect(() => {
    if (user) {
      sessionStorage.setItem("userFirstName", user.firstname);
      sessionStorage.setItem("userLastName", user.lastname);
      sessionStorage.setItem("userEmail", user.email);
    }
  }, [user]);

  const handleChange = (field: keyof UserEditableFields, value: string) => {
    setUser((prev) => (prev ? { ...prev, [field]: value } : null));
  };

  const handleAddressChange = (
    field: keyof Address,
    value: string | number
  ) => {
    setUser((prev) =>
      prev
        ? {
            ...prev,
            Address: { ...prev.Address, [field]: value } as Address,
          }
        : null
    );
  };

  const handleEmailChange = (value: string) => {
    setNewEmail(value);
  };

  const confirmEmailChange = async () => {
    if (newEmail === user?.email || !newEmail) {
      return;
    }
    try {
      const response = await initiateEmailChange(newEmail);
      console.log("Email change initiation response:", response);
      setIsVerifying(true);
    } catch (error) {
      console.error("Error initiating email change", error);
    }
  };

  const verifyEmailChange = async () => {
    try {
      const response = await verifyCode(newEmail, verificationCode);
      console.log("Email updated successfully", response);
      setUser((prev) =>
        prev
          ? {
              ...prev,
              email: newEmail,
            }
          : null
      );
      setIsVerifying(false);
      setNewEmail("");
      await saveChanges(false);
    } catch (error) {
      setVerificationError("Verification failed, please try again.");
      console.error("Failed to verify new email", error);
    }
  };

  const toggleEditMode = () => {
    setIsEditing(!isEditing);
    if (user) {
      setNewEmail(user.email || "");
    }
  };

  const saveChanges = async (isEmailChange = true) => {
    if (isEmailChange && newEmail !== user?.email) {
      await confirmEmailChange();
    } else {
      try {
        if (user) {
          const response = await saveUserProfile(user);
          console.log("Profile update response:", response);
        }
        toggleEditMode();
      } catch (error) {
        console.error("Failed to update user information", error);
      }
    }
  };

  return (
    <Card extra={"w-full p-4 h-full md:ml-4"}>
      <div className="mb-8 w-full">
        <h4 className="text-xl font-bold text-black">User Information</h4>
        <p className="mt-2 text-base text-black">
          Here you can find more details about your profile.
        </p>
      </div>

      {user && (
        <>
          <EditableField
            label="FirstName"
            value={userFirstName}
            isEditing={isEditing}
            onChange={(value) => handleChange("firstname", value)}
            toggleEditMode={toggleEditMode}
          />
          <EditableField
            label="LastName"
            value={userLastName}
            isEditing={isEditing}
            onChange={(value) => handleChange("lastname", value)}
            toggleEditMode={toggleEditMode}
          />
          <EditableField
            label="Email"
            value={isEditing ? newEmail : userEmail}
            isEditing={isEditing}
            onChange={handleEmailChange}
            toggleEditMode={toggleEditMode}
          />
          {isVerifying && (
            <div className="mt-3">
              <p className="text-sm text-gray-600 mt-2">
                Please verify your new email address. We have sent a code to
                your new email.
              </p>
              <input
                type="text"
                placeholder="Enter verification code"
                value={verificationCode}
                onChange={(e) => setVerificationCode(e.target.value)}
                className="form-input rounded-sm"
              />
              <button
                onClick={verifyEmailChange}
                className="mt-2 rounded bg-yellow-500 py-2 px-4 ml-2 text-white hover:bg-yellow-400"
              >
                Verify Code
              </button>
              {verificationError && (
                <p className="text-red-500">{verificationError}</p>
              )}
            </div>
          )}

          {user.Address && (
            <>
              <EditableField
                label="City"
                value={user.Address.city}
                isEditing={isEditing}
                onChange={(value) => handleAddressChange("city", value)}
                toggleEditMode={toggleEditMode}
              />
              <EditableField
                label="Street"
                value={user.Address.street}
                isEditing={isEditing}
                onChange={(value) => handleAddressChange("street", value)}
                toggleEditMode={toggleEditMode}
              />
              <EditableField
                label="Postal Code"
                value={user.Address.postal_code.toString()}
                isEditing={isEditing}
                onChange={(value) => handleAddressChange("postal_code", value)}
                toggleEditMode={toggleEditMode}
              />
            </>
          )}

          {isEditing ? (
            <button
              onClick={() => saveChanges(false)}
              className="mt-4 rounded bg-yellow-500 py-2 px-4 text-white hover:bg-yellow-400"
            >
              Save Changes
            </button>
          ) : (
            <button
              onClick={toggleEditMode}
              className="mt-4 rounded bg-yellow-500 py-2 px-4 text-white text-lg font-semibold hover:bg-yellow-400"
            >
              Edit
            </button>
          )}
        </>
      )}
    </Card>
  );
};

const EditableField = ({
  label,
  value,
  isEditing,
  onChange,
  toggleEditMode,
}: {
  label: string;
  value: string;
  isEditing: boolean;
  onChange: (value: string) => void;
  toggleEditMode: () => void;
}) => (
  <div className="mt-3 flex w-full items-center justify-between rounded-2xl bg-white p-3 shadow-3xl shadow-shadow-500 dark:!bg-navy-700 dark:shadow-none">
    <div className="flex items-center">
      <div className="ml-4">
        <p className="text-base font-medium text-navy-700 dark:text-white">
          {label}
        </p>
        {isEditing ? (
          <input
            type="text"
            className="mt-2 form-input w-full rounded-md border-gray-300 shadow-sm"
            value={value}
            onChange={(e) => onChange(e.target.value)}
          />
        ) : (
          <p className="mt-2 text-sm text-gray-600">{value}</p>
        )}
      </div>
    </div>
    <div className="mr-4 flex items-center justify-center text-gray-600 dark:text-white">
      <MdModeEditOutline onClick={toggleEditMode} />
    </div>
  </div>
);

export default UserInfo;
