import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useModals } from "../../Context/ModalContext";
import { UserData } from '../../Types/UserTypes';
import { sendVerificationCode } from "../services/auth/AuthService";
import axios from 'axios';
import { FaEye, FaEyeSlash } from 'react-icons/fa';

interface RegistreProps {
  onRegistrationSuccess?: () => void;
}

const Registre: React.FC<RegistreProps> = () => {
  const [error, setError] = useState<string>("");
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<UserData>();

  const { openModal, closeModal, setUserData } = useModals();

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const onSubmit = async (data: UserData) => {
    console.log("Registre data:", data);
    try {
      await sendVerificationCode(data.email, "signup");
      setUserData(data);
      closeModal();
      openModal("SignUpVerifyCode", data.email, data, "signup");
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const serverMessage = error.response?.data.message;
        if (serverMessage) {
          setError(serverMessage);
        } else {
          setError("An unexpected error occurred. Please try again later.");
        }
      } else {
        setError(
          "An unexpected error occurred. Please check your network connection and try again."
        );
      }
    }
  };

  return (
    <div className="flex w-full justify-center items-center h-full">
      <div className="md:max-w-[700px] w-full px-4 rounded-3xl bg-white">
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="mt-2">
            <div className="text-center my-8">
              <h2 className="text-2xl font-bold text-gray-800">
                Bienvenue à Lahbazi
              </h2>
              <p className="text-md text-gray-600 mt-2">
                Remplir les détails pour créer votre compte
              </p>
            </div>

            <div>
              <label className="text-base font-medium">Prénom</label>
              <input
                type="text"
                {...register("firstname", {
                  required: "First name is required",
                })}
                className="w-full border-2 border-gray-100 rounded-xl p-2 mt-1 bg-transparent"
                placeholder="Entrer votre prenom"
              />
              {errors.firstname && (
                <p className="text-red-500">{errors.firstname.message}</p>
              )}
            </div>

            <div>
              <label className="text-base font-medium">Nom</label>
              <input
                type="text"
                {...register("lastname", { required: "Last name is required" })}
                className="w-full border-2 border-gray-100 rounded-xl p-2 mt-1 bg-transparent"
                placeholder="Entrer votre nom"
              />
              {errors.lastname && (
                <p className="text-red-500">{errors.lastname.message}</p>
              )}
            </div>

            <div>
              <label className="text-base font-medium">Email</label>
              <input
                type="email"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]{2,6}$/,
                    message:
                      "Please use a valid email format (e.g., email@gmail.com)",
                  },
                })}
                className="w-full border-2 border-gray-100 rounded-xl p-2 mt-1 bg-transparent"
                placeholder="Entrer votre email"
              />
              {errors.email && (
                <p className="text-red-500">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label className="text-base font-medium">Mot de passe</label>
              <div className="relative w-full">
                <input
                  type={showPassword ? "text" : "password"}
                  {...register("password", {
                    required: "Mot de passe est obligatoire",
                    minLength: {
                      value: 8,
                      message: "Mot de passe doit contenir au moins 8 caractères",
                    },
                    pattern: {
                      value: /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])[a-zA-Z0-9]{8,}$/,
                      message:
                        "Password must contain at least one uppercase letter, one lowercase letter, and one number",
                    },
                  })}
                  className="w-full border-2 border-gray-100 rounded-xl p-2 mt-1 bg-transparent"
                  placeholder="Entrer votre mot de passe"
                />
                <button
                  type="button"
                  onClick={togglePasswordVisibility}
                  className="absolute inset-y-0 right-3 flex items-center text-gray-500"
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
              {errors.password && (
                <p className="text-red-500">{errors.password.message}</p>
              )}
            </div>

            {/* NEW FIELD: Type (individuel / agence) */}
            <div className="mt-4">
              <label className="text-base font-medium">Type</label>
              <div className="flex gap-x-6 mt-2">
                <label className="flex items-center space-x-2">
                  <input
                    type="radio"
                    value="individuel"
                    {...register("type", { required: "Veuillez choisir un type" })}
                  />
                  <span>Individuel</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input
                    type="radio"
                    value="agence"
                    {...register("type", { required: "Veuillez choisir un type" })}
                  />
                  <span>Agence</span>
                </label>
              </div>
              {errors.type && (
                <p className="text-red-500">{errors.type.message}</p>
              )}
            </div>

            {error && <p className="text-red-500 text-md my-1">{error}</p>}

            <div className="mt-6 flex flex-col gap-y-4">
              <button
                type="submit"
                className="bg-yellow-500 hover:bg-yellow-400 text-white text-lg font-bold py-2 rounded-xl active:scale-[.98] active:duration-75 transition-all hover:scale-[1.01] ease-in-out"
              >
                Créer Compte
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Registre;
