import { useRef, useEffect, useState } from "react";
import { useModals } from "../../../../Context/ModalContext";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../../../../Hooks/AuthProvider";
import { decodeTokenAndGetRole } from "../../../../Hooks/decodeToken";
import { sendVerificationCode } from "../../../services/auth/AuthService";
import BASE_URL from "../../../../config";
type LoginFormInputs = {
  email: string;
  password: string;
};

const AdminLogin: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const errRef = useRef<HTMLParagraphElement | null>(null);
  const [apiError, setApiError] = useState<string | null>(null);
  const [emailError, setEmailError] = useState<string | null>(null);
  const { email, reason, openModal, closeModal, setEmail } = useModals();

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

  const onSubmit = async (data: LoginFormInputs) => {
    console.log("Login data:", data);

    try {
      const response = await axios.post(
        `${BASE_URL}/api/v1/login`,
        data,
        {
          headers: { "Content-Type": "application/json" },
        }
      );
      console.log("Login response:", response);

      const { accessToken, refreshToken } = response.data.data;

      console.log("accessToken:", accessToken);
      console.log("refreshToken:", refreshToken);

      const Role = decodeTokenAndGetRole(accessToken);
      console.log("User Role:", Role);

      if (Role !== "ADMIN") {
        setApiError("Access Denied. Admins only.");
        return;
      }

      login(accessToken, refreshToken);
      navigate("/admin/default", { replace: true });
    } catch (err: any) {
      if (!err?.response) {
        setApiError("No Server Response");
      } else if (err.response?.status === 400) {
        setApiError("User Not Registered !");
      } else if (err.response?.status === 401) {
        setApiError("Unauthorized");
      } else {
        setApiError("Login Failed");
      }
      errRef.current?.focus();
    }
  };


  return (
    <div className="flex w-full justify-center items-center h-full">
      <div className="md:max-w-[700px] w-full px-4 rounded-3xl bg-white">
        <div className="text-center my-8">
          <h4 className="mb-2.5 text-4xl font-bold text-navy-700 dark:text-white">
            Sign In
          </h4>
          <p className="mb-9 ml-1 text-base text-gray-600">
            Enter your email and password to sign in!
          </p>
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
              placeholder="Enter your email"
            />
            {errors.email && (
              <p className="text-red-500">{errors.email.message}</p>
            )}
            {emailError && <p className="text-red-500">{emailError}</p>}
          </div>

          <div>
            <label className="text-base font-medium">Password</label>
            <input
              type="password"
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 8,
                  message: "Password must be at least 8 characters long",
                },
                pattern: {
                  value: /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])[a-zA-Z0-9]{8,}$/,
                  message:
                    "Password must contain at least one uppercase letter, one lowercase letter, and one number",
                },
              })}
              className="w-full border-2 border-gray-100 rounded-xl p-2 mt-1 bg-transparent"
              placeholder="Enter your password"
            />
            {errors.password && (
              <p className="text-red-500">{errors.password.message}</p>
            )}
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
              Sign in
            </button>
            <p
              ref={errRef}
              className={
                apiError ? "errmsg text-red-500 text-center" : "offscreen"
              }
              aria-live="assertive"
            >
              {apiError}
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};
export default AdminLogin;
