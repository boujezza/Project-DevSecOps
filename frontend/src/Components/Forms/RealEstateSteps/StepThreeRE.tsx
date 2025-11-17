import React from "react";
import { useFormContext, Controller, useFieldArray } from "react-hook-form";
import Select from "react-select";

import {
  BulidingTypeEnum,
  MyFormData,
  REproportyTypeEnum,
  BusinessTypeEnum,
} from "../../../Types/FormTypes";
import {
  FurnitureSection,
  PiecesSection,
} from "../Components/FurnitureAndPieces";



interface StepThreeProps {
  isForRent: boolean;
}

const StepThreeRE: React.FC<StepThreeProps> = ({ isForRent }) => {
  const {
    control,
    register,
    watch,
    formState: { errors },
  } = useFormContext<MyFormData>();

  const { fields, append, remove } = useFieldArray({
    control,
    name: "Furniture",
  });

  
 
  const selectedSubCategory = watch("subCategory");

  const currentYear = new Date().getFullYear();
  const years: number[] = Array.from(
    { length: 100 },
    (_, index) => currentYear - index
  );
 

  return (
    <div className="flex mx-6">
      <div className="pr-4">
        {/* Rooms Section */}
        <PiecesSection/>
        {selectedSubCategory === REproportyTypeEnum.Villa && (
          <>
            <div className="grid grid-cols-3 gap-4 mt-4">
              <div>
                <label htmlFor="Nbfloor"> Number of Floors</label>
                <input
                  {...register("Nbfloor", {
                    required: "Floor Number is required",
                  })}
                  type="number"
                  placeholder="Number of floors"
                  className="input input-bordered w-full"
                />
                {errors.Nbfloor && (
                  <p className="text-red-500">{errors.Nbfloor.message}</p>
                )}
              </div>
              <div>
                <label className="form-control w-full">
                  <div className="flex items-center justify-center  space-x-2 py-8">
                    <input
                      {...register("garden")}
                      type="checkbox"
                      className="checkbox"
                    />
                    <span className="label-text font-semibold text-xl">
                      Garden
                    </span>
                  </div>
                </label>
              </div>
              <div>
                <label className="form-control w-full">
                  <div className="flex items-center justify-center space-x-2 py-8">
                    <input
                      {...register("swimmingPool"
                      )}
                      type="checkbox"
                      className="checkbox"
                    />
                    <span className="label-text font-semibold text-xl">
                      Swimming Pool
                    </span>
                  </div>
                </label>
              </div>
            </div>
          </>
        )}

        {selectedSubCategory === "Office" && (
          <>
            <div className=" w-1/2 mt-4">
              <div>
                <label className="form-control w-full">
                  <div className="label">
                    <span className="label-text font-bold text-xl py-2">
                      Floor Number
                    </span>
                  </div>
                  <select
                    {...register("floorNum", {
                      required: "Floor Number is required",
                    })}
                    className="input input-bordered w-full"
                  >
                    <option value="">Select floor</option>
                    {Array.from(Array(11).keys()).map((num) => (
                      <option key={num} value={num}>
                        {num}
                      </option>
                    ))}
                  </select>
                  <span className="text-gray-500 text-sm py-2">
                    Where the property is located (e.g., floor number)
                  </span>

                  {errors.floorNum && errors.floorNum && (
                    <p className="text-red-500">{errors.floorNum.message}</p>
                  )}
                </label>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mt-4">
              <label className="form-control w-full">
                <div className="label">
                  <span className="label-text font-bold text-xl py-2">
                    Office Capacity
                  </span>
                </div>
                <input
                  {...register("officeCapacity", {
                    required: "Office Capacity is required",
                  })}
                  type="number"
                  placeholder="Office Capacity "
                  className="input input-bordered w-full"
                />
                {errors.officeCapacity && (
                  <p className="text-red-500">
                    {errors.officeCapacity.message}
                  </p>
                )}
              </label>
            </div>
          </>
        )}

        {selectedSubCategory === "Apartment" && (
          <>
            <div>
              <label className="form-control w-full">
                <div className="label">
                  <span className="label-text font-bold text-xl py-2">
                    Floor Number
                  </span>
                </div>
                <select
                  {...register("floorNum", {
                    required: "Floor Number is required",
                  })}
                  className="input input-bordered w-full"
                >
                  <option value="">Select floor</option>
                  {Array.from(Array(11).keys()).map((num) => (
                    <option key={num} value={num}>
                      {num}
                    </option>
                  ))}
                </select>
                <span className="text-gray-500 text-sm py-2">
                  Where the property is located (e.g., floor number)
                </span>

                {errors.floorNum && errors.floorNum && (
                  <p className="text-red-500">{errors.floorNum.message}</p>
                )}
              </label>
            </div>

            <div>
              <label className="form-control w-full">
                <div className="flex items-center justify-center space-x-2 py-8">
                  <input
                    {...register("PetsAllowed")}
                    type="checkbox"
                    className="checkbox"
                  />
                  <span className="label-text font-semibold text-xl">
                    Pets allowed ?
                  </span>
                </div>
              </label>
            </div>
          </>
        )}

        {selectedSubCategory === "Building" && (
          <>
            <div className="grid grid-cols-3 gap-4 mt-4">
              <label className="form-control w-full">
                <div className="label">
                  <span className="label-text font-bold text-xl py-2">
                    Number of Floors in Building
                  </span>
                </div>
                <input
                  {...register("Nbfloor", {
                    required: "The Floor Number in a Building is required",
                  })}
                  type="number"
                  placeholder="Number of floors in building"
                  className="input input-bordered w-full"
                />
                {errors.Nbfloor && (
                  <p className="text-red-500">{errors.Nbfloor.message}</p>
                )}
              </label>
            </div>

            <div className="grid grid-cols-3 gap-4 mt-4">
              <label className="form-control w-full">
                <div className="label">
                  <span className="label-text font-bold text-xl py-2">
                    Building Type
                  </span>
                </div>
                <select
                  {...register("BuildingType", {
                    required: "Building Type is required",
                  })}
                  className="input input-bordered w-full"
                >
                  <option value="">Select Building Type</option>
                  <option value={BulidingTypeEnum.Commercial}>
                    Commercial
                  </option>
                  <option value={BulidingTypeEnum.Mixed}>Mixed</option>
                  <option value={BulidingTypeEnum.Residential}>
                    Residential
                  </option>
                  <option value={BulidingTypeEnum.Other}>Other</option>
                </select>
                {errors.BuildingType && (
                  <p className="text-red-500">{errors.BuildingType.message}</p>
                )}
              </label>
            </div>
          </>
        )}

        {selectedSubCategory === "Shop" && (
          <>
            <div className=" w-1/2 mt-4">
              <div>
                <label className="form-control w-full">
                  <div className="label">
                    <span className="label-text font-bold text-xl py-2">
                      Floor Number
                    </span>
                  </div>
                  <select
                    {...register("floorNum", {
                      required: "Floor Number is required",
                    })}
                    className="input input-bordered w-full"
                  >
                    <option value="">Select floor</option>
                    {Array.from(Array(11).keys()).map((num) => (
                      <option key={num} value={num}>
                        {num}
                      </option>
                    ))}
                  </select>
                  <span className="text-gray-500 text-sm py-2">
                    Where the property is located (e.g., floor number)
                  </span>

                  {errors.floorNum && errors.floorNum && (
                    <p className="text-red-500">{errors.floorNum.message}</p>
                  )}
                </label>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mt-4">
              <label className="form-control w-full">
                <div className="label">
                  <span className="label-text font-bold text-xl py-2">
                    Business Type
                  </span>
                </div>
                <select
                  {...register("BusinessType", {
                    required: "BusinessType is required",
                  })}
                  className="input input-bordered w-full"
                >
                  <option value="">Select Business Type</option>
                  <option value={BusinessTypeEnum.Retails}>Retails</option>
                  <option value={BusinessTypeEnum.Restaurant}>
                    Restaurant
                  </option>
                  <option value={BusinessTypeEnum.Officeservices}>
                    Officeservices
                  </option>
                  <option value={BusinessTypeEnum.Other}>Other</option>
                </select>
                {errors.BusinessType && (
                  <p className="text-red-500">{errors.BusinessType.message}</p>
                )}
              </label>
            </div>
          </>
        )}

        {/* Furniture Section */}
          {isForRent && (
            <FurnitureSection/>
          )}

        {/* {isForRent && (
          <label className="form-control w-full">
            <div className="label">
              <span className="label-text font-bold text-xl py-2">
                Furniture
              </span>
            </div>
            <div className="grid grid-cols-4 gap-4">
              <div>
                <label htmlFor="bed">Bed</label>
                <input
                  {...register("Furniture.bed")}
                  type="number"
                  placeholder="Number of beds"
                  className="input input-bordered w-full"
                />
                {errors.Furniture?.bed && (
                  <p className="text-red-500">{errors.Furniture.bed.message}</p>
                )}
              </div>
              <div>
                <label htmlFor="tv">TV</label>
                <input
                  {...register("Furniture.tv")}
                  type="number"
                  placeholder="Number of TVs"
                  className="input input-bordered w-full"
                />
                {errors.Furniture?.tv && (
                  <p className="text-red-500">{errors.Furniture.tv.message}</p>
                )}
              </div>
              <div>
                <label htmlFor="fridge">Fridge</label>
                <input
                  {...register("Furniture.fridge")}
                  type="number"
                  placeholder="Number of fridges"
                  className="input input-bordered w-full"
                />
                {errors.Furniture?.fridge && (
                  <p className="text-red-500">
                    {errors.Furniture.fridge.message}
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="table">Table</label>
                <input
                  {...register("Furniture.table")}
                  type="number"
                  placeholder="Number of tables"
                  className="input input-bordered w-full"
                />
                {errors.Furniture?.table && (
                  <p className="text-red-500">
                    {errors.Furniture.table.message}
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="chair">Chair</label>
                <input
                  {...register("Furniture.chair")}
                  type="number"
                  placeholder="Number of chairs"
                  className="input input-bordered w-full"
                />
                {errors.Furniture?.chair && (
                  <p className="text-red-500">
                    {errors.Furniture.chair.message}
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="freezer">Freezer</label>
                <input
                  {...register("Furniture.freezer")}
                  type="number"
                  placeholder="Number of freezers"
                  className="input input-bordered w-full"
                />
                {errors.Furniture?.freezer && (
                  <p className="text-red-500">
                    {errors.Furniture.freezer.message}
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="cooker">Cooker</label>
                <input
                  {...register("Furniture.cooker")}
                  type="number"
                  placeholder="Number of cookers"
                  className="input input-bordered w-full"
                />
                {errors.Furniture?.cooker && (
                  <p className="text-red-500">
                    {errors.Furniture.cooker.message}
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="microwave">Microwave</label>
                <input
                  {...register("Furniture.microwave")}
                  type="number"
                  placeholder="Number of microwaves"
                  className="input input-bordered w-full"
                />
                {errors.Furniture?.microwave && (
                  <p className="text-red-500">
                    {errors.Furniture.microwave.message}
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="wardrobe">Wardrobe</label>
                <input
                  {...register("Furniture.wardrobe")}
                  type="number"
                  placeholder="Number of wardrobes"
                  className="input input-bordered w-full"
                />
                {errors.Furniture?.wardrobe && (
                  <p className="text-red-500">
                    {errors.Furniture.wardrobe.message}
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="shower">Shower</label>
                <input
                  {...register("Furniture.shower")}
                  type="number"
                  placeholder="Number of showers"
                  className="input input-bordered w-full"
                />
                {errors.Furniture?.shower && (
                  <p className="text-red-500">
                    {errors.Furniture.shower.message}
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="bath">Bath</label>
                <input
                  {...register("Furniture.bath")}
                  type="number"
                  placeholder="Number of baths"
                  className="input input-bordered w-full"
                />
                {errors.Furniture?.bath && (
                  <p className="text-red-500">
                    {errors.Furniture.bath.message}
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="rug">Rug</label>
                <input
                  {...register("Furniture.rug")}
                  type="number"
                  placeholder="Number of rugs"
                  className="input input-bordered w-full"
                />
                {errors.Furniture?.rug && (
                  <p className="text-red-500">{errors.Furniture.rug.message}</p>
                )}
              </div>
              <div>
                <label htmlFor="sofa">Sofa</label>
                <input
                  {...register("Furniture.sofa")}
                  type="number"
                  placeholder="Number of sofas"
                  className="input input-bordered w-full"
                />
                {errors.Furniture?.sofa && (
                  <p className="text-red-500">
                    {errors.Furniture.sofa.message}
                  </p>
                )}
              </div>
            </div>
          </label>
        )} */}



        {/* {isForRent && (
          <div className="form-control w-full">
            <div className="label">
              <span className="label-text font-bold text-xl py-2">
                Furniture
              </span>
            </div>
            <div className="grid grid-cols-4 gap-4">
              {fields.map((item, index) => (
                <div key={item.id}>
                  <label htmlFor={`furniture[${index}].type`}>Type</label>
                  <Controller
                    name={`furniture.${index}.type`}
                    control={control}
                    render={({ field }) => (
                      <Select
                        {...field}
                        options={furnitureOptions}
                        className="basic-single"
                        classNamePrefix="select"
                        placeholder="Select furniture type"
                        onChange={
                          (option) => field.onChange(option ? option.value : "") // Ensure to handle the case when option is null
                        }
                        value={furnitureOptions.find(
                          (option) => option.value === field.value
                        )} // Set the value based on field.value
                      />
                    )}
                  />
                  {errors.furniture?.[index]?.type && (
                    <p className="text-red-500">
                      {(errors.furniture[index] as any)?.type?.message}
                    </p>
                  )}

                  <label htmlFor={`furniture[${index}].nbFurniture`}>
                    Number
                  </label>
                  <Controller
                    name={`furniture.${index}.nbFurniture`}
                    control={control}
                    render={({ field }) => (
                      <input
                        {...field}
                        type="number"
                        placeholder="Number of items"
                        className="input input-bordered w-full"
                      />
                    )}
                  />
                  {errors.furniture?.[index]?.nbFurniture && (
                    <p className="text-red-500">
                      {(errors.furniture[index] as any)?.nbFurniture?.message}
                    </p>
                  )}

                  <button
                    type="button"
                    onClick={() => remove(index)}
                    className="btn btn-danger"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={addFurnitureItem}
              className="btn btn-primary mt-4"
            >
              Add Furniture
            </button>
          </div>
        )} */}



        {/* the price info */}
        <div className="w-1/2">
          <label className="form-control w-full col-span-1 row-span-1">
            <div className="label">
              <span className="label-text font-bold text-xl py-2">Space</span>
            </div>
            <div className="relative">
              <input
                {...register("Space", { required: "Space is required" })}
                type="number"
                placeholder="Type here"
                className="input input-bordered w-full pr-16"
              />
              <span className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
                m²
              </span>
              {errors.Space && (
                <p className="text-red-500">{errors.Space.message}</p>
              )}
            </div>
          </label>
          <div className="w-full max-w-xs">
            <label className="form-control w-full">
              <div className="label">
                <span className="label-text font-bold text-xl py-2">
                  Construction Year
                </span>
              </div>
              <select
                {...register("ConstructionYear", {
                  required: "Construction Year is required",
                })}
                className="select select-bordered w-full"
                defaultValue=""
              >
                <option disabled value="">
                  Select a year
                </option>
                {years.map((year: number) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
              {errors.ConstructionYear && (
                <p className="text-red-500">
                  {errors.ConstructionYear.message}
                </p>
              )}
            </label>
          </div>

          {!isForRent ? (
            <label className="form-control w-full col-span-1 row-span-1">
              <div className="label">
                <span className="label-text font-bold text-xl py-2">Price</span>
              </div>
              <div className="relative">
                <input
                  {...register("SalePrice", {
                    required: "Price is required",
                  })}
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
            <div className="col-span-2 grid grid-cols-2 gap-4">
              <div className="col-span-2 grid grid-cols-2 gap-4">
                <div className="col-span-1">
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
                <label className="form-control w-full col-span-1">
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
              </div>
            </div>
          )}

          <label className="form-control w-full col-span-1 row-span-2">
            <div className="label">
              <span className="label-text font-bold text-xl py-2">
                Property Description
              </span>
            </div>
            <textarea
              {...register("description", {
                required: "Description is required",
              })}
              className="textarea textarea-bordered h-32 w-full"
              placeholder="Enter property description"
            />
            {errors.description && (
              <p className="text-red-500">{errors.description.message}</p>
            )}
          </label>
        </div>
      </div>
    </div>
  );
};

export default StepThreeRE;
