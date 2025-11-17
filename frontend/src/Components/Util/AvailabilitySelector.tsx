import React, { useState, useEffect } from "react";
import { useFormContext } from "react-hook-form";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { format } from "date-fns";

const AvailabilitySelector: React.FC = () => {
  const {
    register,
    setValue,
    watch,
    formState: { errors },
  } = useFormContext();
  const [availableDate, setavailableDate] = useState<Date[]>([]);

  useEffect(() => {
    register("availableDate", { required: "Please select at least one date" });
  }, [register]);

  useEffect(() => {
    // Format and set the value for the hidden input
    const formattedDates = availableDate.map((date) =>
      format(date, "yyyy-MM-dd")
    );
    setValue("availableDate", formattedDates.join(", "), {
      shouldValidate: true,
    });
  }, [availableDate, setValue]);

  const handleDateChange = (date: Date) => {
    // Toggle date selection
    if (
      availableDate.find(
        (selectedDate) =>
          format(selectedDate, "yyyy-MM-dd") === format(date, "yyyy-MM-dd")
      )
    ) {
      setavailableDate(
        availableDate.filter(
          (selectedDate) =>
            format(selectedDate, "yyyy-MM-dd") !== format(date, "yyyy-MM-dd")
        )
      );
    } else {
      setavailableDate([...availableDate, date]);
    }
  };

  const availableDateValue = watch("availableDate");

  return (
    <div className="flex items-center  ">
      <div className="w-full max-w-4xl">
        <h3 className="font-semibold text-xl mb-4 text-center">
          When are you available?
        </h3>
        <p className="mb-4 text-black text-center">
          To facilitate visits from potential buyers or renters, please mark the
          dates on which you and the property are available. Select your
          available days by clicking on the calendar below. This information
          will help coordinate visits more efficiently.
        </p>
        <div className="flex justify-center">
          <DatePicker
            onChange={handleDateChange}
            highlightDates={availableDate}
            inline
          />
        </div>
        <input
          type="hidden"
          {...register("availableDate")}
          value={availableDateValue || ""}
        />
        {errors.availableDate &&
          typeof errors.availableDate.message === "string" && (
            <p className="text-red-500 text-center">
              {errors.availableDate.message}
            </p>
          )}
      </div>
    </div>
  );
};

export default AvailabilitySelector;





// import React, { useState, useEffect } from "react";
// import { useFormContext } from "react-hook-form";
// import DatePicker from "react-datepicker";
// import "react-datepicker/dist/react-datepicker.css";
// import { format } from "date-fns";

// const AvailabilitySelector: React.FC = () => {
//   const {
//     register,
//     setValue,
//     watch,
//     formState: { errors },
//   } = useFormContext();
//   const [selectedDates, setSelectedDates] = useState<Date[]>([]);

//   useEffect(() => {
//     register("availableDate", { required: "Please select at least one date" });
//   }, [register]);

//   useEffect(() => {
//     // Format and set the value for the hidden input
//     const formattedDates = selectedDates.map((date) =>
//       format(date, "yyyy-MM-dd")
//     );
//     setValue("availableDate", formattedDates.join(", "), {
//       shouldValidate: true,
//     });
//   }, [selectedDates, setValue]);

//   const handleDateChange = (date: Date | null) => {
//     if (date) {
//       setSelectedDates((prevDates) =>
//         prevDates.some((d) => d.getTime() === date.getTime())
//           ? prevDates.filter((d) => d.getTime() !== date.getTime())
//           : [...prevDates, date]
//       );
//     } else {
//       setSelectedDates([]);
//     }
//   };

//   const availableDateValue = watch("availableDate");

//   return (
//     <div className="flex items-center">
//       <div className="w-full max-w-4xl">
//         <h3 className="font-semibold text-xl mb-4 text-center">
//           When are you available?
//         </h3>
//         <p className="mb-4 text-black text-center">
//           To facilitate visits from potential buyers or renters, please mark the
//           dates on which you and the property are available. Select your
//           available days by clicking on the calendar below. This information
//           will help coordinate visits more efficiently.
//         </p>
//         <div className="flex justify-center">
//           <DatePicker
//             selected={null}
//             onChange={handleDateChange}
//             inline
//             highlightDates={selectedDates}
//           />
//         </div>
//         <input
//           type="hidden"
//           {...register("availableDate")}
//           value={availableDateValue || ""}
//         />
//         {errors.availableDate &&
//           typeof errors.availableDate.message === "string" && (
//             <p className="text-red-500 text-center">
//               {errors.availableDate.message}
//             </p>
//           )}
//       </div>
//     </div>
//   );
// };

// export default AvailabilitySelector;
