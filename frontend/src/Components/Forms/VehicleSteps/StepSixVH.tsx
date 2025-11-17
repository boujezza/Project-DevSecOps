import React from 'react'
import { useFormContext } from 'react-hook-form';
import { MyFormData } from '../../../Types/FormTypes';



const StepSixVH: React.FC<{ navigateToEditStep: (editStep: number) => void }> = ({ navigateToEditStep }) => {
    const {getValues, watch} = useFormContext<MyFormData>();

    const formData = getValues();
    const action = watch("action");
    
  return (
    <div className="flex flex-col items-center">
      <h2 className="text-lg font-bold align-middle mb-4">
        Summary of Your Listing
      </h2>

      <div className="mb-8 w-full">
        <h3 className="font-semibold mb-2">Category and action</h3>
        <div className="flex flex-col md:flex-row justify-between gap-4 md:gap-64 items-center border border-gray-200 shadow-sm rounded-lg p-4 w-full">
          <div className="flex flex-col items-start mb-2 w-full">
            <p>Category: {formData.category}</p>
            <p>Action: {formData.action}</p>
          </div>
          <button
            onClick={() => navigateToEditStep(1)}
            className="text-sm md:text-base text-white bg-yellow-500 hover:bg-yellow-400 px-2 md:px-4 py-1 md:py-2 rounded"
          >
            Edit
          </button>
        </div>
      </div>

      <div className="mb-8 w-full">
        <h3 className="font-semibold mb-2">Property Information</h3>
        <div className="flex flex-col md:flex-row justify-between gap-4 md:gap-64 items-center border border-gray-200 shadow-sm rounded-lg p-4 w-full">
          <div className="flex flex-col items-start mb-2 w-full">
            <p>Vehicle type: {formData.subCategory}</p>
            {formData.subCategory === "Cars" && (
              <div>
                <p>Mileage: {formData.Mileage} Km</p>
                <p>Vehicle color: {formData.Color}</p>
                <p>Vehicle condition: {formData.Condition}</p>
                <p>Vehicle transmission: {formData.Transmission}</p>
                <p>Vehicle Displacement: {formData.Vehicledisplacement} L</p>
                <p>Year: {formData.Year}</p>
                <p>Brand: {formData.Brand}</p>
                <p>Model: {formData.Model}</p>
                <p>Fiscal power: {formData.FiscalPower} cc</p>
                <p>Body type: {formData.BodyType}</p>
                <p>Fuel: {formData.Fuel}</p>
              </div>
            )}

            {formData.subCategory === "Motos" && (
              <div>
                {(formData.MotoSubType === "Moped" ||
                  formData.MotoSubType === "Scooter" ||
                  formData.MotoSubType === "Standard" ||
                  formData.MotoSubType === "Sportbike" ||
                  formData.MotoSubType === "Cruiser" ||
                  formData.MotoSubType === "Bicycle" ||
                  formData.MotoSubType === "Touring") && (
                  <div>
                    <p>Sub-Type: {formData.MotoSubType}</p>
                    <p>Brand: {formData.Brand}</p>
                    <p>Model: {formData.Model}</p>
                    <p>Mileage: {formData.Mileage} Km</p>
                    <p>Moto condition: {formData.Condition}</p>
                    <p>Moto transmission: {formData.Transmission}</p>
                    <p>Moto Displacement: {formData.displacementMoto} cc</p>
                    <p>Moto color: {formData.Color}</p>
                    <p>Fuel: {formData.Fuel}</p>
                    <p>Fiscal power: {formData.FiscalPower} cc</p>
                    <p>Year: {formData.Year}</p>
                  </div>
                )}
              </div>
            )}

            {formData.subCategory === "Truck" && (
              <div>
                {(formData.TruckType === "Bus" ||
                  formData.TruckType === "Truck" ||
                  formData.TruckType === "SemiTrailerTruck") && (
                  <div>
                    <p>Sub-Type: {formData.TruckType}</p>
                    <p>Brand: {formData.Brand}</p>
                    <p>Model: {formData.Model}</p>
                    <p>Mileage: {formData.Mileage} Km</p>
                    <p>Vehicle condition: {formData.Condition}</p>
                    <p>Vehicle transmission: {formData.Transmission}</p>
                    <p>
                      Vehicle Displacement: {formData.Vehicledisplacement} L
                    </p>
                    <p>Vehicle color: {formData.Color}</p>
                    <p>Fuel: {formData.Fuel}</p>
                    <p>Fiscal power: {formData.FiscalPower} cc</p>
                    <p>Body type: {formData.BodyType}</p>
                    <p>Year: {formData.Year}</p>
                  </div>
                )}
              </div>
            )}

            {formData.subCategory === "Other" && (
              <div>
                {(formData.OtherType === "Forklift" ||
                  formData.OtherType === "ConstructionMachine" ||
                  formData.OtherType === "Trailer" ||
                  formData.OtherType === "AgriculturalVehicle") && (
                  <div>
                    <p>Sub-Type: {formData.OtherType}</p>
                    <p>Brand: {formData.Brand}</p>
                    <p>Model: {formData.Model}</p>
                    <p>Mileage: {formData.Mileage} Km</p>
                    <p>Vehicle condition: {formData.Condition}</p>
                    <p>Vehicle transmission: {formData.Transmission}</p>
                    <p>
                      Vehicle Displacement: {formData.Vehicledisplacement} L
                    </p>
                    <p>Vehicle color: {formData.Color}</p>
                    <p>Fuel: {formData.Fuel}</p>
                    <p>Fiscal power: {formData.FiscalPower} cc</p>
                    <p>Body type: {formData.BodyType}</p>
                    <p>Year: {formData.Year}</p>
                  </div>
                )}
              </div>
            )}
          </div>
          <button
            onClick={() => navigateToEditStep(2)}
            className="text-sm md:text-base text-white bg-yellow-500 hover:bg-yellow-400 px-2 md:px-4 py-1 md:py-2 rounded"
          >
            Edit
          </button>
        </div>
      </div>

      <div className="mb-8 w-full">
        <h3 className="font-semibold mb-2">Listing Details</h3>
        <div className="flex flex-col md:flex-row justify-between gap-4 md:gap-64 items-center border border-gray-200 shadow-sm rounded-lg p-4 w-full">
          <div className="flex flex-col items-start mb-2 w-full">
            <p>City: {formData.Address.city}</p>
            <p>Address: {formData.Address.street}</p>
            <p>Zip code: {formData.Address.postal_code}</p>

            {formData.RentPrice ? (
              <p>Rent Price: {formData.RentPrice} TND</p>
            ) : (
              <p>Price: {formData.SalePrice} TND</p>
            )}

            <p>Description: {formData.description}</p>
          </div>
          <button
            onClick={() => navigateToEditStep(3)}
            className="text-sm md:text-base text-white bg-yellow-500 hover:bg-yellow-400 px-2 md:px-4 py-1 md:py-2 rounded"
          >
            Edit
          </button>
        </div>
      </div>

      {/* Media */}
      <div className="mb-8 w-full">
        <h3 className="font-semibold mb-2">Media</h3>
        <div className="flex flex-col md:flex-row justify-between gap-4 md:gap-64 items-center border border-gray-200 shadow-sm rounded-lg p-4 w-full">
          <div className="flex flex-col items-start mb-2 w-full">
            {formData.Image && formData.Image.path.length > 0 ? (
              <div className="grid grid-cols-3 gap-4">
                {formData.Image.path.map((image, index) => (
                  <img
                    key={index}
                    src={image}
                    alt={`Uploaded Image ${index}`}
                    className="w-full h-auto object-cover"
                  />
                ))}
              </div>
            ) : (
              <p>No images uploaded.</p>
            )}
          </div>
          <button
            onClick={() => navigateToEditStep(4)}
            className="text-sm md:text-base text-white bg-yellow-500 hover:bg-yellow-400 px-2 md:px-4 py-1 md:py-2 rounded"
          >
            Edit
          </button>
        </div>
      </div>

      <div className="mb-8 w-full">
        <h3 className="font-semibold mb-2">Final Details</h3>
        <div className="flex flex-col md:flex-row justify-between gap-4 md:gap-64 items-center border border-gray-200 shadow-sm rounded-lg p-4 w-full">
          <div className="flex flex-col items-start mb-2">
            <p>Full Name: {formData.FullName}</p>
            <p>Phone Number: {formData.phone}</p>
            {action === "rent" && (
              <div>
                <p>
                  Available Date for Rent:{" "}
                  {formData.availableDateforRent
                    ? new Date(
                        formData.availableDateforRent
                      ).toLocaleDateString()
                    : "Not set"}
                </p>
                <p>Rent Duration per {formData.rentDuration}</p>
              </div>
            )}
            <p>Tour Dates: {formData.availableDate}</p>
            <p className="font-semibold text-xl my-4">Tags:</p>
            <ul className="list-disc ml-5">
              {formData.Tag?.tagName?.map((tag, index) => (
                <li key={index} className="text-base text-gray-700">
                  {tag}
                </li>
              ))}
            </ul>
          </div>
          <button
            onClick={() => navigateToEditStep(5)}
            className="text-sm md:text-base text-white bg-yellow-500 hover:bg-yellow-400 px-2 md:px-4 py-1 md:py-2 rounded"
          >
            Edit
          </button>
        </div>
      </div>
    </div>
  );
  
}

export default StepSixVH