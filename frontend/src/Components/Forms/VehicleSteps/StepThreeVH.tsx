import React from 'react';
import { useFormContext } from "react-hook-form";
import { tunisianCities } from "../../../Types/FormTypes";
import { MyFormData } from '../../../Types/FormTypes';

interface StepThreeProps {
    isForRent: boolean;
}

const StepThreeVH: React.FC<StepThreeProps> = ({ isForRent }) => {        
    const {
      register,
      formState: { errors },
    } = useFormContext<MyFormData>();

    return (
      <div>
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
            <span className="label-text font-bold text-xl py-2">Zip Code</span>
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

        {!isForRent ? (
          <label className="form-control w-full max-w-xs">
            <div className="label">
              <span className="label-text font-bold text-xl py-2">Price</span>
            </div>
            <div className="relative">
              <input
                {...register("SalePrice", { required: "Price is required" })}
                type="number"
                placeholder="Type here"
                className="input input-bordered w-full pr-16"
              />
              <span className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
                TND
              </span>
              {errors.SalePrice && (
                <p className="text-red-500">{errors.SalePrice.message}</p>
              )}
            </div>
          </label>
        ) : (
          <>
            <div>
              <h3 className="label-text font-bold text-xl my-4 whitespace-nowrap">
                Rent Duration Per:
              </h3>
              <select
                {...register("rentDuration", {
                  required: "Rent duration is required",
                })}
                className="input input-bordered w-full"
              >
                <option value="">Select duration</option>
                <option value="month">Month(s)</option>
                <option value="week">Week(s)</option>
                <option value="day">Day(s)</option>
              </select>
            </div>

            <label className="form-control w-full max-w-xs">
              <div className="label">
                <span className="label-text font-bold text-xl py-2">
                  Rent Price
                </span>
              </div>
              <div className="relative">
                <input
                  {...register("RentPrice", {
                    required: "Rent price is required",
                  })}
                  type="number"
                  placeholder="Type here"
                  className="input input-bordered w-full pr-16"
                />
                <span className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
                  TND
                </span>
                {errors.RentPrice && (
                  <p className="text-red-500">{errors.RentPrice.message}</p>
                )}
              </div>
            </label>
          </>
        )}

        <label className="form-control w-full">
          <div className="label">
            <span className="label-text font-bold text-xl py-2">
              Proporty description
            </span>
          </div>
          <textarea
            {...register("description", {
              required: "description is required",
            })}
            className="textarea textarea-bordered h-32 w-80"
            placeholder="Example: Please describe the vehicle: Equipped with a navigation system, backup camera, and heated seats for a comfortable drive. 
                            Regularly serviced with a recent oil change and new tires. Ideal for both city and highway driving."
          />
          {errors.description && (
            <p className="text-red-500">{errors.description.message}</p>
          )}
        </label>
      </div>
    );
}

export default StepThreeVH;
