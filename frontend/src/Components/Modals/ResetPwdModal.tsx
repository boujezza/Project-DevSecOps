import React, { useState } from "react";
import { resetPassword } from "../services/auth/AuthService";
import { useModals } from "../../Context/ModalContext";
import { IoClose, IoEye, IoEyeOff } from "react-icons/io5";

const ResetPwdModal: React.FC = () => {
  const [newPassword, setNewPwd] = useState("");
  const [confirmPwd, setConfirmPwd] = useState("");
  const [error, setError] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const { currentModal, openModal, closeModal, email } = useModals();

  if (currentModal !== "resetPwd") return null;

  const handleSaveNewPassword = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!newPassword.trim() || !confirmPwd.trim()) {
      setError("Please enter and confirm your new password.");
      return;
    }

    if (newPassword !== confirmPwd) {
      setError("Passwords do not match.");
      return;
    }

    try {
      console.log("Email:", email);

      const response = await resetPassword(email, newPassword);
      console.log("Password updated successfully:", response.data);
      closeModal();
      openModal("signIn");
    } catch (error) {
      console.error("Password update failed:", error);
      setError("Password update failed, please try again.");
    }
  };

  return (
    <div className="fixed inset-0 backdrop-blur-sm flex justify-center items-center">
      <div className="relative bg-white p-6 px-16 rounded-2xl w-full max-w-md">
        <h2 className="text-xl lg:text-2xl text-center font-bold text-gray-900">
          Reset Password
        </h2>
        <form onSubmit={handleSaveNewPassword}>
          <div className="flex flex-col py-8 items-center justify-center">
            <label htmlFor="newPwd" className="self-start mb-2 font-medium">
              New Password
            </label>
            <div className="relative w-full max-w-xs">
              <input
                id="newPwd"
                type={showNewPassword ? "text" : "password"}
                value={newPassword}
                onChange={(e) => setNewPwd(e.target.value)}
                placeholder="Enter new password"
                className="input self-start input-bordered w-full"
              />
              <button
                type="button"
                onClick={() => setShowNewPassword(!showNewPassword)}
                className="absolute inset-y-0 right-3 flex items-center text-gray-500"
              >
                {showNewPassword ? <IoEyeOff /> : <IoEye />}
              </button>
            </div>
            <label
              htmlFor="confirmPwd"
              className="self-start mt-4 mb-2 font-medium"
            >
              Confirm Password
            </label>
            <div className="relative w-full max-w-xs">
              <input
                id="confirmPwd"
                type={showConfirmPassword ? "text" : "password"}
                value={confirmPwd}
                onChange={(e) => setConfirmPwd(e.target.value)}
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
            {error && (
              <p className="text-red-500 text-md my-2 items-center">{error}</p>
            )}
            <button
              type="submit"
              className="btn w-80 max-w-xs mt-4 border-yellow-500 input-bordered bg-white text-xl hover:text-white hover:bg-yellow-500"
            >
              Save
            </button>
          </div>
        </form>
        <button
          onClick={closeModal}
          className="absolute top-0 right-0 m-2 text-xl rounded-full bg-yellow-500 text-white p-2 hover:bg-yellow-400"
          aria-label="Close modal"
        >
          <IoClose />
        </button>
      </div>
    </div>
  );
};

export default ResetPwdModal;
