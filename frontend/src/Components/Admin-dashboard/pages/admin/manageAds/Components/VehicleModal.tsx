import React, { useState, useEffect, useRef } from "react";
import {VHproportyTypeEnum} from "../../../../../../Types/FormTypes";
import { VHPostDetails, Images } from "../../../../../../Types/postsDataTypes";
interface VHModalProps {
  isOpen: boolean;
  onClose: () => void;
  postDetails: VHPostDetails;
}

const VehicleModal: React.FC<VHModalProps> = ({
  isOpen,  
  onClose,
  postDetails,
}) => {
 
  const renderSubCategoryFields = () => {
    switch (postDetails.subCategory) {
      case VHproportyTypeEnum.Other:
        return (
          <>
            <div className=" flex flex-row gap-x-3 mb-4">
              <label className="block pb-2 font-semibold">Other Type:</label>
              <p>{postDetails.OtherType}</p>
            </div>
            <div className=" flex flex-row gap-x-3 mb-4">
              <label className="block pb-2 font-semibold">Mileage:</label>
              <p>{postDetails.Mileage} Km</p>
            </div>
            <div className=" flex flex-row gap-x-3 mb-4">
              <label className="block pb-2 font-semibold">Brand:</label>
              <p>{postDetails.Brand}</p>
            </div>
            <div className=" flex flex-row gap-x-3 mb-4">
              <label className="block pb-2 font-semibold">Model:</label>
              <p>{postDetails.Model}</p>
            </div>
            <div className=" flex flex-row gap-x-3 mb-4">
              <label className="block pb-2 font-semibold">Year:</label>
              <p>{postDetails.Year}</p>
            </div>
            <div className=" flex flex-row gap-x-3 mb-4">
              <label className="block pb-2 font-semibold">Color:</label>
              <p>{postDetails.Color}</p>
            </div>
            <div className=" flex flex-row gap-x-3 mb-4">
              <label className="block pb-2 font-semibold">Fuel:</label>
              <p>{postDetails.Fuel}</p>
            </div>
            <div className=" flex flex-row gap-x-3 mb-4">
              <label className="block pb-2 font-semibold">Fiscal Power:</label>
              <p>{postDetails.FiscalPower} CC</p>
            </div>
            <div className=" flex flex-row gap-x-3 mb-4">
              <label className="block pb-2 font-semibold">Condition:</label>
              <p>{postDetails.Condition}</p>
            </div>
            <div className=" flex flex-row gap-x-3 mb-4">
              <label className="block pb-2 font-semibold">Transmission:</label>
              <p>{postDetails.Transmission}</p>
            </div>
            <div className=" flex flex-row gap-x-3 mb-4">
              <label className="block pb-2 font-semibold">Displacement:</label>
              <p>{postDetails.Vehicledisplacement} L</p>
            </div>
          </>
        );
      case VHproportyTypeEnum.Motos:
        return (
          <>
            <div className=" flex flex-row gap-x-3 mb-4">
              <label className="block pb-2 font-semibold">Moto Type:</label>
              <p>{postDetails.MotoSubType}</p>
            </div>
            <div className=" flex flex-row gap-x-3 mb-4">
              <label className="block pb-2 font-semibold">Color:</label>
              <p>{postDetails.Color}</p>
            </div>
            <div className=" flex flex-row gap-x-3 mb-4">
              <label className="block pb-2 font-semibold">Condition:</label>
              <p>{postDetails.Condition}</p>
            </div>
            <div className=" flex flex-row gap-x-3 mb-4">
              <label className="block pb-2 font-semibold">Transmission:</label>
              <p>{postDetails.Transmission}</p>
            </div>
            <div className=" flex flex-row gap-x-3 mb-4">
              <label className="block pb-2 font-semibold">Mileage:</label>
              <p>{postDetails.Mileage} Km</p>
            </div>
            <div className=" flex flex-row gap-x-3 mb-4">
              <label className="block pb-2 font-semibold">Fuel:</label>
              <p>{postDetails.Fuel}</p>
            </div>
            <div className=" flex flex-row gap-x-3 mb-4">
              <label className="block pb-2 font-semibold">Brand:</label>
              <p>{postDetails.Brand}</p>
            </div>
            <div className=" flex flex-row gap-x-3 mb-4">
              <label className="block pb-2 font-semibold">Model:</label>
              <p>{postDetails.Model}</p>
            </div>
            <div className=" flex flex-row gap-x-3 mb-4">
              <label className="block pb-2 font-semibold">Fiscal Power:</label>
              <p>{postDetails.FiscalPower} cc</p>
            </div>
            <div className=" flex flex-row gap-x-3 mb-4">
              <label className="block pb-2 font-semibold">Year:</label>
              <p>{postDetails.Year}</p>
            </div>
            <div className=" flex flex-row gap-x-3 mb-4">
              <label className="block pb-2 font-semibold">Displacement:</label>
              <p>{postDetails.displacementMoto} L</p>
            </div>
          </>
        );
      case VHproportyTypeEnum.Cars:
        return (
          <>
            <div className=" flex flex-row gap-x-3 mb-4">
              <label className="block pb-2 font-semibold">Vehicle Type:</label>
              <p>{postDetails.subCategory}</p>
            </div>
            <div className=" flex flex-row gap-x-3 mb-4">
              <label className="block pb-2 font-semibold">Mileage:</label>
              <p>{postDetails.Mileage} Km</p>
            </div>
            <div className=" flex flex-row gap-x-3 mb-4">
              <label className="block pb-2 font-semibold">Fiscal Power:</label>
              <p>{postDetails.FiscalPower} cc</p>
            </div>
            <div className=" flex flex-row gap-x-3 mb-4">
              <label className="block pb-2 font-semibold">Brand:</label>
              <p>{postDetails.Brand}</p>
            </div>
            <div className=" flex flex-row gap-x-3 mb-4">
              <label className="block pb-2 font-semibold">Model:</label>
              <p>{postDetails.Model}</p>
            </div>
            <div className=" flex flex-row gap-x-3 mb-4">
              <label className="block pb-2 font-semibold">Year:</label>
              <p>{postDetails.Year}</p>
            </div>
            <div className=" flex flex-row gap-x-3 mb-4">
              <label className="block pb-2 font-semibold">Color:</label>
              <p>{postDetails.Color}</p>
            </div>
            <div className=" flex flex-row gap-x-3 mb-4">
              <label className="block pb-2 font-semibold">Fuel:</label>
              <p>{postDetails.Fuel}</p>
            </div>
            <div className=" flex flex-row gap-x-3 mb-4">
              <label className="block pb-2 font-semibold">Condition:</label>
              <p>{postDetails.Condition}</p>
            </div>
            <div className=" flex flex-row gap-x-3 mb-4">
              <label className="block pb-2 font-semibold">Transmission:</label>
              <p>{postDetails.Transmission}</p>
            </div>
            <div className=" flex flex-row gap-x-3 mb-4">
              <label className="block pb-2 font-semibold">Displacement:</label>
              <p>{postDetails.Vehicledisplacement} L</p>
            </div>
            <div className=" flex flex-row gap-x-3 mb-4">
              <label className="block pb-2 font-semibold">Body Type:</label>
              <p>{postDetails.BodyType}</p>
            </div>
          </>
        );
      case VHproportyTypeEnum.Truck:
        return (
          <>
            <div className=" flex flex-row gap-x-3 mb-4">
              <label className="block pb-2 font-semibold">Vehicle Type:</label>
              <p>{postDetails.subCategory}</p>
            </div>
            <div className=" flex flex-row gap-x-3 mb-4">
              <label className="block pb-2 font-semibold">Truck Type:</label>
              <p>{postDetails.TruckType}</p>
            </div>
            <div className=" flex flex-row gap-x-3 mb-4">
              <label className="block pb-2 font-semibold">Brand:</label>
              <p>{postDetails.Brand}</p>
            </div>
            <div className=" flex flex-row gap-x-3 mb-4">
              <label className="block pb-2 font-semibold">Model:</label>
              <p>{postDetails.Model}</p>
            </div>
            <div className=" flex flex-row gap-x-3 mb-4">
              <label className="block pb-2 font-semibold">Year:</label>
              <p>{postDetails.Year}</p>
            </div>
            <div className=" flex flex-row gap-x-3 mb-4">
              <label className="block pb-2 font-semibold">Color:</label>
              <p>{postDetails.Color}</p>
            </div>
            <div className=" flex flex-row gap-x-3 mb-4">
              <label className="block pb-2 font-semibold">Fuel:</label>
              <p>{postDetails.Fuel}</p>
            </div>
            <div className=" flex flex-row gap-x-3 mb-4">
              <label className="block pb-2 font-semibold">Condition:</label>
              <p>{postDetails.Condition}</p>
            </div>
            <div className=" flex flex-row gap-x-3 mb-4">
              <label className="block pb-2 font-semibold">Transmission:</label>
              <p>{postDetails.Transmission}</p>
            </div>
            <div className=" flex flex-row gap-x-3 mb-4">
              <label className="block pb-2 font-semibold">Displacement:</label>
              <p>{postDetails.Vehicledisplacement}</p>
            </div>
          </>
        );
      default:
        return null;
    }
  };

  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="bg-white px-6 py-10 pb-32 rounded-xl w-full max-w-2xl h-full max-h-[90vh] overflow-hidden">
        <div className="flex justify-end">
          <button
            onClick={onClose}
            className="text-gray-600 hover:text-black focus:outline-none"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
        <h2 className="text-center text-2xl text-yellow-500 font-semibold pb-4">
          View Vehicle Post
        </h2>
        <div className="overflow-auto h-full">
          {/* Image Grid Section */}
          <div className="mb-4 w-full">
            <label className="block pb-2 font-semibold">Images:</label>
            <p className="text-sm text-gray-600 pb-2">
              Primary image is highlighted.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2">
              {postDetails.Image.path.map((image: string, index: number) => (
                <div key={index} className="relative">
                  <img
                    src={image}
                    alt={`Vehicle ${index}`}
                    className={`w-full h-24 object-cover border ${
                      postDetails.Image.primaryImage === image
                        ? "border-lime-500"
                        : ""
                    }`}
                  />
                  {postDetails.Image.primaryImage === image && (
                    <div className="absolute bottom-0 left-0 -mb-1 text-xl rounded-full p-1 text-yellow-500">
                      ★
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Common fields */}
          <div className="flex flex-col  text-black">
            <div className=" flex flex-row gap-x-3 mb-4">
              <label className="block pb-2 font-semibold">Full Name:</label>
              <p>{postDetails.FullName}</p>
            </div>
            <div className=" flex flex-row gap-x-3 mb-4">
              <label className="block pb-2 font-semibold">City:</label>
              <p>{postDetails.Address.city}</p>
            </div>
            <div className=" flex flex-row gap-x-3 mb-4">
              <label className="block pb-2 font-semibold">Street:</label>
              <p>{postDetails.Address.street}</p>
            </div>
            <div className=" flex flex-row gap-x-3 mb-4">
              <label className="block pb-2 font-semibold">Zip Code:</label>
              <p>{postDetails.Address.postal_code}</p>
            </div>
            <div className=" flex flex-row gap-x-3 mb-4">
              <label className="block pb-2 font-semibold">Phone Number:</label>
              <p>{postDetails.phone}</p>
            </div>
            {postDetails.action === "rent" ? (
              <>
                <div className=" flex flex-row gap-x-3 mb-4">
                  <label className="block pb-2 font-semibold">
                    Rent Price:
                  </label>
                  <p>{postDetails.RentPrice} TND</p>
                </div>
                <div className=" flex flex-row gap-x-3 mb-4">
                  <label className="block pb-2 font-semibold">
                    Rent Duration:
                  </label>
                  <p>{postDetails.rentDuration}</p>
                </div>
                <div className=" flex flex-row gap-x-3 mb-4">
                  <label className="block pb-2 font-semibold">
                    Available Date:
                  </label>
                  <p>{postDetails.availableDateforRent}</p>
                </div>
              </>
            ) : (
              <div className=" flex flex-row gap-x-3 mb-4">
                <label className="block pb-2 font-semibold">Sale Price:</label>
                <p>{postDetails.SalePrice} TND</p>
              </div>
            )}
          </div>

          {/* Sub-category specific fields */}
          {renderSubCategoryFields()}
          {/* Save Button */}
          {/* <div className="flex justify-end mt-4">
            <button
              onClick={onClose}
              className="btn bg-red-500 hover:bg-red-400 text-white mr-2"
            >
              Close
            </button>
          </div> */}
        </div>
      </div>
    </div>
  );
};

export default VehicleModal;
