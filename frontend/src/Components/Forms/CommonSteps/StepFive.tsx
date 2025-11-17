// import React from "react";
// import { useFormContext, Controller } from "react-hook-form";
// import MultiSelect from "../../Util/MultiSelect";
// import { MyFormData } from "../../../Types/FormTypes";
// import AvailabilitySelector from "../../Util/AvailabilitySelector";

// interface StepFiveProps {
//   isForRent: boolean;
// }

// interface OptionType {
//   value: string;
//   tag: string;
// }

// const StepFive: React.FC<StepFiveProps> = ({ isForRent }) => {
//   const {
//     control,
//     register,
//     watch,
//     formState: { errors },
//     setValue,
//   } = useFormContext<MyFormData>();

//   const selectedTags = watch("tags", []);

//   const handleTagsChange = (selectedOptions: OptionType[]) => {
//     setValue(
//       "tags",
//       selectedOptions.map((option) => option.tag)
//     );
//   };

//   return (
//     <div className="flex flex-col justify-center items-center">
//       <span className="text-xl md:text-2xl font-semibold text-black my-4 pb-1 block text-start">
//         Who's listing this property for sell?
//       </span>
//       <p>
//         Enter your information, unless you're creating the listing for someone
//         else and they should be the main contact person.
//       </p>

//       <div className="form-control w-full max-w-xs mt-4">
//         <div className="label">
//           <span className="label-text font-semibold text-xl">Full Name</span>
//         </div>
//         <div className="relative">
//           <input
//             {...register("FullName", { required: "Full Name is required" })}
//             type="text"
//             placeholder="FullName"
//             className="input input-bordered w-full"
//           />
//           {errors.FullName && (
//             <p className="text-red-500">{errors.FullName.message}</p>
//           )}
//         </div>
//       </div>

//       <div className="form-control w-full max-w-xs mt-4">
//         <div className="label">
//           <span className="label-text font-semibold text-xl">Phone Number</span>
//         </div>
//         <div className="relative">
//           <input
//             {...register("phone", { required: "Phone Number is required" })}
//             type="tel"
//             placeholder="+216 25 304 606"
//             className="input input-bordered w-full"
//           />
//         </div>
//         {errors.phone && <p className="text-red-500">{errors.phone.message}</p>}
//       </div>

//       <div className="form-control w-full max-w-xs mt-4">
//         <div className="label">
//           <span className="label-text font-semibold text-xl">Tags</span>
//         </div>
//         <Controller
//           name="tags"
//           control={control}
//           render={({ field }) => (
//             <MultiSelect
//               onChange={(selectedOptions: OptionType[]) =>
//                 field.onChange(selectedOptions.map((option) => option.tag))
//               }
//               value={field.value?.map((tag: string) => ({ value: tag, tag }))}
//             />
//           )}
//         />
//       </div>

//       {isForRent && (
//         <label className="form-control w-full max-w-xs mt-4">
//           <h3 className="font-semibold text-xl my-4 whitespace-nowrap">
//             When is the property available for rent?
//           </h3>
//           <div className="relative">
//             <input
//               {...register("availableDateforRent", {
//                 required: "Available date is required",
//               })}
//               type="date"
//               className="input input-bordered w-full pr-16"
//             />
//             {errors.availableDateforRent && (
//               <p className="text-red-500">
//                 {errors.availableDateforRent.message}
//               </p>
//             )}
//           </div>
//         </label>
//       )}

//       <div className="mt-6">
//         {/* Assuming AvailabilitySelector is another component */}
//         <AvailabilitySelector />
//       </div>
//     </div>
//   );
// };

// export default StepFive;



import React from "react";
import { useFormContext, Controller } from "react-hook-form";
import MultiSelect from "../../Util/MultiSelect";
import { MyFormData } from "../../../Types/FormTypes";
import AvailabilitySelector from "../../Util/AvailabilitySelector";



interface StepFiveProps {
  isForRent: boolean;
}

interface OptionType {
  value: string;
  tag: string;
}

const StepFive: React.FC<StepFiveProps> = ({ isForRent }) => {
  const {
    control,
    register,
    formState: { errors },
  } = useFormContext<MyFormData>();

  return (
    <div className="flex flex-col justify-center items-center">
      <span className="text-xl md:text-2xl font-semibold text-black my-4 pb-1 block text-start">
        Who's listing this property for sell?
      </span>
      <p>
        Enter your information, unless you're creating the listing for someone
        else and they should be the main contact person.
      </p>

      <div className="form-control w-full max-w-xs mt-4">
        <div className="label">
          <span className="label-text font-semibold text-xl">Full Name</span>
        </div>
        <div className="relative">
          <input
            {...register("FullName", { required: "Full Name is required" })}
            type="text"
            placeholder="FullName"
            className="input input-bordered w-full"
          />
          {errors.FullName && (
            <p className="text-red-500">{errors.FullName.message}</p>
          )}
        </div>
      </div>

      <div className="form-control w-full max-w-xs mt-4">
        <div className="label">
          <span className="label-text font-semibold text-xl">Phone Number</span>
        </div>
        <div className="relative">
          <input
            {...register("phone", { required: "Phone Number is required" })}
            type="tel"
            placeholder="+216 25 304 606"
            className="input input-bordered w-full"
          />
        </div>
        {errors.phone && <p className="text-red-500">{errors.phone.message}</p>}
      </div>

      <div className="form-control w-full max-w-xs mt-4">
        <div className="label">
          <span className="label-text font-semibold text-xl">Tags</span>
        </div>
        <Controller
          name="Tag.tagName"
          control={control}
          render={({ field }) => (
            <MultiSelect
              onChange={(selectedOptions: OptionType[]) =>
                field.onChange(selectedOptions.map((option) => option.tag))
              }
              value={field.value?.map((tag: string) => ({ value: tag, tag }))}
            />
          )}
        />
      </div>

      {isForRent && (
        <label className="form-control w-full max-w-xs mt-4">
          <h3 className="font-semibold text-xl my-4 whitespace-nowrap">
            When is the property available for rent?
          </h3>
          <div className="relative">
            <input
              {...register("availableDateforRent", {
                required: "Available date is required",
              })}
              type="date"
              className="input input-bordered w-full pr-16"
            />
            {errors.availableDateforRent && (
              <p className="text-red-500">
                {errors.availableDateforRent.message}
              </p>
            )}
          </div>
        </label>
      )}

      <div className="mt-6">
        <AvailabilitySelector />
      </div>
    </div>
  );
};

export default StepFive;
