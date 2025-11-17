import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNotifications } from "../../../Context/chat/NotificationContext";
import { createReclamation } from "../../services/User/UserService";

type ReclamationFormInputs = {
  fullname: string;
  email: string;
  text: string;
};

const ReclaimForm: React.FC = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset, 
  } = useForm<ReclamationFormInputs>();

  const { createNotification } = useNotifications();
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const onClaim = async (data: ReclamationFormInputs) => {
    console.log("Reclamation data:", data);
    try {
      const response = await createReclamation(data);
      console.log("Reclamation response", response);

      const notificationData = {
        type: "NEW_RECLAMATION",
        message: "You have a new reclamation, please check it!",
        isRead: false,
      };
      console.log("Notification data of the reclamation:", notificationData);
      const CreateResponse = await createNotification(notificationData);
      console.log("Create Notification:", CreateResponse);

      setSuccessMessage("Your claim has been submitted successfully!");
      reset(); 
    } catch (error) {
      console.error("Failed to submit the claim", error);
    }
  };

  return (
    <div>
      <div className="mx-auto max-w-2xl space-y-4 mb-4 text-center">
        <h2 className="text-2xl font-bold text-black tracking-tighter">
          Your Property, Our Priority
        </h2>
        <p className="text-gray-500 md:text-lg">
          Rest easy knowing your rental and real estate information is in safe
          hands. Our secure reclamation service ensures your personal data is
          protected and accurately managed.
        </p>
      </div>

      {successMessage && (
        <div className="max-w-md mx-auto mb-4 p-4 text-white bg-green-500 rounded-xl text-center">
          {successMessage}
        </div>
      )}

      <form
        onSubmit={handleSubmit(onClaim)}
        className="max-w-md mx-auto space-y-4"
      >
        <div>
          <label className="block text-base font-medium">Full Name</label>
          <input
            type="text"
            {...register("fullname", { required: "Full Name is required" })}
            className="w-full border-2 border-gray-100 rounded-xl p-2 mt-1 bg-transparent"
            placeholder="Enter your full name"
          />
          {errors.fullname && (
            <p className="text-red-500">{errors.fullname.message}</p>
          )}
        </div>

        <div>
          <label className="block text-base font-medium">Email</label>
          <input
            type="email"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]{2,6}$/,
                message: "Invalid email address",
              },
            })}
            className="w-full border-2 border-gray-100 rounded-xl p-2 mt-1 bg-transparent"
            placeholder="Enter your email"
          />
          {errors.email && (
            <p className="text-red-500">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label className="block text-base font-medium">Description</label>
          <textarea
            {...register("text", {
              required: "Description is required",
            })}
            className="w-full border-2 border-gray-100 rounded-xl p-2 mt-1 bg-transparent min-h-[100px]"
            placeholder="Describe your reclamation"
          />
          {errors.text && <p className="text-red-500">{errors.text.message}</p>}
        </div>

        <button
          type="submit"
          className="bg-yellow-500 hover:bg-yellow-400 text-white text-lg font-bold py-2 w-full rounded-xl active:scale-[.98] active:duration-75 transition-all hover:scale-[1.01] ease-in-out"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default ReclaimForm;
