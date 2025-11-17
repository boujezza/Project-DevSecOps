import React, { useState, FormEvent } from "react";
import { axiosPrivate } from "../../../api/auth";
import { useModals } from "../../../Context/ModalContext";
import { useAuth } from "../../../Hooks/AuthProvider";
import { changePassword, deleteAccount } from "../../services/auth/AuthService"
import { IoEye, IoEyeOff } from "react-icons/io5";

const CnxAndSecurity: React.FC = () => {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [passwordError, setPasswordError] = useState("");
  const [passwordSuccess, setPasswordSuccess] = useState("");
  const [deleteError, setDeleteError] = useState("");
  const [deleteSuccess, setDeleteSuccess] = useState("");
  const { openModal } = useModals();
  const { logout } = useAuth();

   const [showCurrentPassword, setShowCurrentPassword] = useState(false);
   const [showNewPassword, setShowNewPassword] = useState(false);
   const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handlePasswordChange = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!currentPassword || !newPassword || !confirmPassword) {
      setPasswordError("Please enter all fields.");
      return;
    }

    if (currentPassword === newPassword) {
      setPasswordError("New password must be different from current password.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordError("Confirm password does not match the new password.");
      return;
    }

    if (newPassword.length < 8) {
      setPasswordError("Password must be at least 8 characters long.");
      return;
    }

    try {
      const response = await changePassword(currentPassword, newPassword);
      console.log(" change pwd response:", response);
      setPasswordSuccess("Password successfully updated!");
      //openModal('signIn');
      setPasswordError("");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (error: any) {
      setPasswordError(
        error.response?.data?.message || "Failed to update password"
      );
      setPasswordSuccess("");
    }
  };

  const handleDeleteAccount = async () => {
    if (
      window.confirm(
        "Are you sure you want to delete your account? This cannot be undone."
      )
    ) {
      try {
        const response = await deleteAccount();
        console.log("delete response:", response);
        setDeleteSuccess("Account deleted successfully.");
        setDeleteError("");
        logout();
        openModal("signIn");
      } catch (error: any) {
        setDeleteError(
          error.response?.data?.message || "Failed to delete account"
        );
        setDeleteSuccess("");
      }
    }
  };

  return (
    <div className="flex flex-col justify-center items-center p-4">
      <div className="w-full max-w-xl px-4 ">
        <h1 className="text-xl font-semibold mb-4 text-center text-yellow-600">
          Change Password
        </h1>
        <form onSubmit={handlePasswordChange} className="space-y-4">
          <div>
            <label
              htmlFor="currentPassword"
              className="text-sm font-medium text-gray-700"
            >
              Current Password
            </label>
            <div className="relative w-full ">
              <input
                id="currentPassword"
                type={showCurrentPassword ? "text" : "password"}
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder="Enter  your current password"
                className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md"
              />
              <button
                type="button"
                onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                className="absolute inset-y-0 right-3 flex items-center text-gray-500"
              >
                {showCurrentPassword ? <IoEyeOff /> : <IoEye />}
              </button>
            </div>
          </div>
          <div>
            <label
              htmlFor="newPassword"
              className="text-sm font-medium text-gray-700"
            >
              New Password
            </label>
            <div className="relative w-full">
              <input
                id="newPassword"
                type={showNewPassword ? "text" : "password"}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Enter new password"
                className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md"
              />
              <button
                type="button"
                onClick={() => setShowNewPassword(!showNewPassword)}
                className="absolute inset-y-0 right-3 flex items-center text-gray-500"
              >
                {showNewPassword ? <IoEyeOff /> : <IoEye />}
              </button>
            </div>
          </div>
          <div>
            <label
              htmlFor="confirmPassword"
              className="text-sm font-medium text-gray-700"
            >
              Confirm Password
            </label>
            <div className="relative w-full ">
              <input
                id="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm new password"
                className="input self-start input-bordered w-full"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute inset-y-0 right-3 flex items-center text-gray-500"
              >
                {showConfirmPassword ? <IoEyeOff /> : <IoEye />}
              </button>
            </div>
          </div>
          <button
            type="submit"
            className="w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-yellow-500 hover:bg-yellow-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500"
          >
            Change Password
          </button>
          {passwordError && (
            <p className="mt-2 text-sm text-red-600">{passwordError}</p>
          )}
          {passwordSuccess && (
            <p className="mt-2 text-sm text-green-600">{passwordSuccess}</p>
          )}
        </form>
        <div className="mt-8">
          <h1 className="text-xl font-semibold mb-4 text-center text-yellow-600">
            Delete Account
          </h1>
          <button
            onClick={handleDeleteAccount}
            className="w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-600"
          >
            Delete Account
          </button>
          {deleteError && (
            <p className="mt-2 text-sm text-red-600">{deleteError}</p>
          )}
          {deleteSuccess && (
            <p className="mt-2 text-sm text-green-600">{deleteSuccess}</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default CnxAndSecurity;
