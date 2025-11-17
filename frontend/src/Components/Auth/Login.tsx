import { useRef, useEffect, useState } from "react";
import { useModals } from "../../Context/ModalContext";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../../Hooks/AuthProvider";
import { decodeTokenAndGetRole } from "../../Hooks/decodeToken";
import {
  sendVerificationCode,
  loginRequest,
} from "../services/auth/AuthService";
import GoogleLoginButton from "./Components/GoogleLoginButton";
import Avatar from "../../img/Avatar.png";
import { FaEye, FaEyeSlash } from "react-icons/fa";

type LoginFormInputs = {
  email: string;
  password: string;
};

const Login: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const errRef = useRef<HTMLParagraphElement | null>(null);
  const [Error, setError] = useState<string | null>(null);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const { email, openModal, closeModal, setEmail } = useModals();

  const {
    register,
    handleSubmit,
    formState: { errors },
    clearErrors,
    watch,
  } = useForm<LoginFormInputs>();
  const emailInput = watch("email");

  useEffect(() => {
    setEmail(emailInput);
    setEmailError(null);
    clearErrors();
  }, [emailInput, clearErrors, setEmail]);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const onSubmit = async (data: LoginFormInputs) => {
    try {
      const response = await loginRequest(data.email, data.password);
      const { accessToken, refreshToken, CreateUser } = response;
      const profilePicUrl = CreateUser.profilePicUrl || Avatar;
      sessionStorage.setItem("profilePicUrl", profilePicUrl);

      const role = decodeTokenAndGetRole(accessToken);
      if (role !== "USER") {
        setError("Access Denied. Users only.");
        return;
      }

      login(accessToken, refreshToken);
      closeModal();
      navigate("/user");
    } catch (err: any) {
      if (!err?.response) {
        setError("No Server Response");
      } else if (err.response?.status === 400) {
        setError("User Not Registered");
      } else if (err.response?.status === 401) {
        setError("Password incorrect !");
      } else {
        setError("Login Failed");
      }
      errRef.current?.focus();
    }
  };

  const handleForgotPwd = async () => {
    if (!email) {
      setEmailError("Please enter your email address to reset your password.");
    } else {
      try {
        const result = await sendVerificationCode(email, "forgotpassword");
        if (result.success) {
          closeModal();
          openModal("ForgotPwdVerifyCode", email, undefined, "forgotpassword");
        } else {
          setEmailError("Failed to send verification code. Please try again.");
        }
      } catch (error: any) {
        if (error.response) {
          const errorMessage =
            error.response.data?.message ||
            "Failed to send verification code. Please try again later.";
          setEmailError(errorMessage);
        } else {
          setEmailError(
            "Failed to send verification code. Please try again later."
          );
        }
      }
    }
  };

  return (
    <div className="flex w-full justify-center items-center h-full">
      <div className="md:max-w-[700px] w-full px-4 rounded-3xl bg-white">
        <div className="text-center my-8">
          <h2 className="text-xl lg:text-2xl font-bold text-gray-900">
            Bienvenue
          </h2>
        </div>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="mt-1">
            <label className="text-base font-medium">Email</label>
            <input
              type="email"
              {...register("email", {
                required: "Email is required",
                pattern: /^[^\s@]+@[^\s@]+\.[^\s@]{2,6}$/,
              })}
              className="w-full border-2 border-gray-100 rounded-xl p-2 mt-1 bg-transparent"
              placeholder="Email"
            />
            {errors.email && (
              <p className="text-red-500">{errors.email.message}</p>
            )}
            {emailError && <p className="text-red-500">{emailError}</p>}
          </div>

          <div className="mt-1">
            <label className="text-base font-medium">Mot De Passe</label>
            <div className="relative w-full">
              <input
                type={showPassword ? "text" : "password"}
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 8,
                    message: "Password must be at least 8 characters long",
                  },
                  pattern: {
                    value: /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])[a-zA-Z0-9]{8,}$/,
                    message:
                      "Le mot de passe doit contenir au moins une lettre majuscule, une lettre minuscule et un chiffre.",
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

          <div className="mt-4 flex flex-row-reverse">
            <button
              type="button"
              className="font-medium text-base text-yellow-500"
              onClick={handleForgotPwd}
            >
              Mot de passe oubliée?
            </button>
          </div>

          <div className="mt-4 flex flex-col gap-y-4">
            <button
              type="submit"
              className="bg-yellow-500 hover:bg-yellow-400
                          text-white text-lg 
                          font-bold py-2 rounded-xl 
                          active:scale-[.98]
                          active:duration-75
                          transition-all
                          hover:scale-[1.01]
                          ease-in-out"
            >
              Se Connecter
            </button>
            {/* <p
              ref={errRef}
              className={
                Error ? "errmsg text-red-500 text-center" : "offscreen"
              }
              aria-live="assertive"
            >
              {Error}
            </p>

            <button
              type="button"
              className="flex items-center justify-center gap-2 
                                border-2 py-2 rounded-xl
                                active:scale-[.98]
                                active:duration-75
                                transition-all
                                hover:scale-[1.01]
                                ease-in-out"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 320 512"
                width="24"
                height="24"
                fill="#4A90E2"
              >
                <path d="M279.14 288l14.22-92.66h-88.91V142.4c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.69 0-121.08 44.96-121.08 127.24v70.46h-81.23V288h81.23v224h100.02V288z" />
              </svg>
              Sign in with facbook
            </button>
            <GoogleLoginButton /> */}
          </div>
        </form>
      </div>
    </div>
  );
};
export default Login;
