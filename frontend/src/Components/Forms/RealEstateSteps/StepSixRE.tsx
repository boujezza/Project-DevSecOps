import React, {useState} from 'react'
import { useFormContext } from 'react-hook-form';
import { MyFormData } from '../../../Types/FormTypes';
import { useFormContext as useCustomFormContext } from "../../../Context/FormDataContext";




const StepSixRE: React.FC<{ navigateToEditStep: (editStep: number) => void }> = ({ navigateToEditStep }) => {
    const {getValues, watch} = useFormContext<MyFormData>();
    const {images} = useCustomFormContext()
    const formData = getValues();
    const action = watch("action");
    const REType = watch("subCategory")
    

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
              <p>Sub-Category: {formData.subCategory}</p>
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
              <p>City: {formData.Address.city}</p>
              <p>Street Address: {formData.Address.street}</p>
              <p>Zip Code: {formData.Address.postal_code}</p>
              <p>Constraction year: {formData.ConstructionYear}</p>
            </div>
            <button
              onClick={() => navigateToEditStep(2)}
              className="text-sm md:text-base text-white bg-yellow-500 hover:bg-yellow-400 px-2 md:px-4 py-1 md:py-2 rounded"
            >
              Edit
            </button>
          </div>
        </div>

        {/* Listing Details */}
        <div className="mb-8 w-full">
          <h3 className="font-semibold mb-2">Listing Details</h3>
          <div className="flex flex-col md:flex-row justify-between gap-4 md:gap-64 items-center border border-gray-200 shadow-sm rounded-lg p-4 w-full">
            <div className="flex flex-col items-start mb-2 w-full">
              <h3 className="font-semibold text-md text-red-500 py-2">
                Rooms Details
              </h3>
              <ul>
                {formData.Piece?.map((item, index) => (
                  <li key={index}>
                    {item.type}: {item.NbPiece}
                  </li>
                ))}
              </ul>
              {REType === "Villa" && (
                <>
                  <p>Number of Floors: {formData.Nbfloor}</p>
                  {formData.garden && <p>Garden: Yes</p>}
                  {formData.swimmingPool && <p>Swimming Pool: Yes</p>}
                </>
              )}

              {REType === "Office" && (
                <>
                  {formData.floorNum && (
                    <p>Number of Floors: {formData.floorNum}</p>
                  )}
                  {formData.officeCapacity && (
                    <p>Office Capacity: {formData.officeCapacity}</p>
                  )}
                </>
              )}

              {REType === "Apartment" && (
                <>
                  {formData.floorNum && (
                    <p>Number of Floors: {formData.floorNum}</p>
                  )}
                  {formData.PetsAllowed && <p>Pets Allowed: Yes</p>}
                </>
              )}

              {REType === "Building" && (
                <>
                  {formData.Nbfloor && (
                    <p>Number of Floors: {formData.Nbfloor}</p>
                  )}
                  {formData.BuildingType && (
                    <p>Building Type: {formData.BuildingType}</p>
                  )}
                </>
              )}

              {REType === "Shop" && (
                <>
                  {formData.floorNum && (
                    <p>Number of Floors: {formData.floorNum}</p>
                  )}
                  {formData.BusinessType && (
                    <p>Business Type: {formData.BusinessType}</p>
                  )}
                </>
              )}

              {formData.RentPrice ? (
                <>
                  <h3 className="font-semibold text-md text-red-500 pt-4 pb-2">
                    Furniture Details
                  </h3>
                  {/* <ul>
                    {Object.entries(formData.Furniture || {}).map(
                      ([key, value]) => (
                        <li key={key}>
                          {key}: {value}
                        </li>
                      )
                    )}
                  </ul> */}
                  {/* <ul>
                    {formData.furniture?.map((item, index) => (
                      <li key={index}>
                        {item.type}: {item.nbFurniture}
                      </li>
                    ))}
                  </ul> */}
                  <ul>
                    {formData.Furniture?.map((item, index) => (
                      <li key={index}>
                        {item.type}: {item.NbFurniture}
                      </li>
                    ))}
                  </ul>
                  <p className="pt-2">
                    Rent Price: {formData.RentPrice} TND per{" "}
                    {formData.rentDuration}
                  </p>
                </>
              ) : (
                <p>Price: {formData.SalePrice} TND</p>
              )}

              <p>Space: {formData.Space} m²</p>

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

        {/* Final Details */}
        <div className="mb-8 w-full">
          <h3 className="font-semibold mb-2">Final Details</h3>
          <div className="flex flex-col md:flex-row justify-between gap-4 md:gap-64 items-center border border-gray-200 shadow-sm rounded-lg p-4 w-full">
            <div className="flex flex-col items-start mb-2">
              <p>Full Name: {formData.FullName}</p>
              <p>Phone Number: {formData.phone}</p>
              {action === "rent" && (
                <>
                  <p>
                    Available Date for Rent:{" "}
                    {formData.availableDateforRent
                      ? new Date(
                          formData.availableDateforRent
                        ).toLocaleDateString()
                      : "Not set"}
                  </p>
                  <p>Rent Duration: {formData.rentDuration}</p>
                </>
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

export default StepSixRE;
