import React from 'react'
import { useFormContext } from "react-hook-form";
import { MyFormData, tunisianCities } from "../../../Types/FormTypes";


const StepTwoRE: React.FC = () => {

    const { register, formState: { errors } } = useFormContext<MyFormData>();

  return (
    <div className="flex flex-col justify-center items-center">
      <label className="form-control w-full max-w-xs">
        <div className="label">
          <span className="label-text font-bold text-xl py-2">City</span>
        </div>
        <select
          {...register("Address.city", { required: "City is required" })}
          className="select select-bordered w-full max-w-xs"
        >
          <option disabled selected value="">
            Select a city
          </option>
          {tunisianCities.map((city) => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </select>
        {errors.Address?.city && (
          <p className="text-red-500">{errors.Address.city.message}</p>
        )}
      </label>

      <label className="form-control w-full max-w-xs">
        <div className="label">
          <span className="label-text font-bold text-xl py-2">
            Street address
          </span>
        </div>
        <input
          {...register("Address.street", {
            required: "Street Address is required",
          })}
          type="text"
          placeholder="Type here"
          className="input input-bordered w-full max-w-xs"
        />
        {errors.Address?.street && (
          <p className="text-red-500">{errors.Address.street.message}</p>
        )}
      </label>

      <label className="form-control w-full max-w-xs">
        <div className="label">
          <span className="label-text font-bold text-xl py-2">
           Zip Code
          </span>
        </div>
        <input
          {...register("Address.postal_code", {
            required: "Zip Code is required",
          })}
          type="number"
          placeholder="Type here"
          className="input input-bordered w-full max-w-xs"
        />
        {errors.Address?.postal_code && (
          <p className="text-red-500">{errors.Address.postal_code.message}</p>
        )}
      </label>

      <label className="form-control w-full max-w-xs">
        <div className="label">
          <span className="label-text font-bold text-xl py-2">
            Property type
          </span>
        </div>
        <select
          className="select select-bordered"
          {...register("subCategory", {
            required: "subCategory is required",
          })}
        >
          <option disabled selected value="pickOne">
            Pick one
          </option>
          <option value="Apartment">Apartment</option>
          <option value="Villa">Villa</option>
          <option value="Office">Office</option>
          <option value="Building">Building</option>
          <option value="Shop">Shop</option>
        </select>
        {errors.subCategory && (
          <p className="text-red-500">{errors.subCategory.message}</p>
        )}
      </label>
    </div>
  );
}

export default StepTwoRE