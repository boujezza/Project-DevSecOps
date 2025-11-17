import React from "react";
import { useMemo } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { REPostDetails } from "../../../../../../Types/postsDataTypes";

import { REproportyTypeEnum } from "../../../../../../Types/FormTypes";

interface ViewREModalProps {
  isOpen: boolean;
  onClose: () => void;
  postDetails: REPostDetails;
}

const RealEstateModal: React.FC<ViewREModalProps> = ({
  isOpen,
  onClose,
  postDetails,
}) => {
  if (!isOpen) {
    return null;
  }

  const { Image, Address, availableDate, action } = postDetails;

  const dates: string[] = Array.isArray(availableDate) ? availableDate : [];


  const getSubCategorySpecificFields = () => {
    switch (postDetails.subCategory) {
      case REproportyTypeEnum.Villa:
        return (
          <>
            <div className=" flex flex-row gap-x-3 mb-4">
              <label className="block pb-2 font-semibold">
                Number of Floors:
              </label>
              <p>{postDetails.Nbfloor || "N/A"}</p>
            </div>
            <div className="flex flex-row gap-x-10">
              <div className=" flex flex-row gap-x-3 mb-4">
                <label className="block pb-2 font-semibold">Garden:</label>
                <p>{postDetails.garden ? "Yes" : "No"}</p>
              </div>
              <div className=" flex flex-row gap-x-3 mb-4">
                <label className="block pb-2 font-semibold">
                  Swimming Pool:
                </label>
                <p>{postDetails.swimmingPool ? "Yes" : "No"}</p>
              </div>
            </div>
          </>
        );
      case REproportyTypeEnum.Apartment:
        return (
          <>
            <div className=" flex flex-row gap-x-3 mb-4">
              <label className="block pb-2 font-semibold">Floor Number:</label>
              <p>{postDetails.floorNum || "N/A"}</p>
            </div>
            <div className=" flex flex-row gap-x-3 mb-4">
              <label className="block pb-2 font-semibold">Pets Allowed:</label>
              <p>{postDetails.PetsAllowed ? "Yes" : "No"}</p>
            </div>
          </>
        );
      case REproportyTypeEnum.Office:
        return (
          <>
            <div className=" flex flex-row gap-x-3 mb-4">
              <label className="block pb-2 font-semibold">Floor Number:</label>
              <p>{postDetails.floorNum || "N/A"}</p>
            </div>
            <div className=" flex flex-row gap-x-3 mb-4">
              <label className="block pb-2 font-semibold">
                Office Capacity:
              </label>
              <p>{postDetails.officeCapacity || "N/A"}</p>
            </div>
          </>
        );
      case REproportyTypeEnum.Shop:
        return (
          <>
            <div className=" flex flex-row gap-x-3 mb-4">
              <label className="block pb-2 font-semibold">Floor Number:</label>
              <p>{postDetails.floorNum || "N/A"}</p>
            </div>
            <div className=" flex flex-row gap-x-3 mb-4">
              <label className="block pb-2 font-semibold">Business Type:</label>
              <p>{postDetails.BusinessType || "N/A"}</p>
            </div>
          </>
        );
      case REproportyTypeEnum.Building:
        return (
          <>
            <div className=" flex flex-row gap-x-3 mb-4">
              <label className="block pb-2 font-semibold">
                Number of Floors:
              </label>
              <p>{postDetails.Nbfloor || "N/A"}</p>
            </div>
            <div className=" flex flex-row gap-x-3 mb-4">
              <label className="block pb-2 font-semibold">Building Type:</label>
              <p>{postDetails.BuildingType || "N/A"}</p>
            </div>
          </>
        );
      default:
        return null;
    }
  };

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
          View Real Estate Post
        </h2>
        <div className="overflow-auto h-full">
          {/* Image Grid Section */}
          <div className="mb-4 w-full">
            <label className="block pb-2 font-semibold">Images:</label>
            <p className="text-sm text-gray-600 pb-2">
              Primary image is highlighted.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2">
              {Image.path.map((image, index) => (
                <div key={index} className="relative">
                  <img
                    src={image}
                    alt={`Real Estate ${index}`}
                    className={`w-full h-24 object-cover border ${
                      Image.primaryImage === image ? "border-lime-500" : ""
                    }`}
                  />
                  {Image.primaryImage === image && (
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
              <p>{Address.city}</p>
            </div>
            <div className=" flex flex-row gap-x-3 mb-4">
              <label className="block pb-2 font-semibold">Street:</label>
              <p>{Address.street}</p>
            </div>
            <div className=" flex flex-row gap-x-3 mb-4">
              <label className="block pb-2 font-semibold">Zip Code:</label>
              <p>{Address.postal_code}</p>
            </div>
            <div className=" flex flex-row gap-x-3 mb-4">
              <label className="block pb-2 font-semibold">Phone Number:</label>
              <p>{postDetails.phone}</p>
            </div>
            <div className=" flex flex-row gap-x-3 mb-4">
              <label className="block pb-2 font-semibold">Sub-Category:</label>
              <p>{postDetails.subCategory}</p>
            </div>
            <div className=" flex flex-row gap-x-3 mb-4">
              <label className="block pb-2 font-semibold">Space:</label>
              <p>{postDetails.Space} m²</p>
            </div>
            <div className=" flex flex-row gap-x-3 mb-4">
              <label className="block pb-2 font-semibold">Description:</label>
              <p>{postDetails.description}</p>
            </div>
            <div className=" flex flex-row gap-x-3 mb-4">
              <label className="block pb-2 font-semibold">
                Available dates for property viewing:
              </label>
              <div className="flex flex-wrap">
                {dates.map((date, index) => (
                  <div
                    key={index}
                    className="flex items-center bg-yellow-100 rounded-lg p-2 m-1"
                  >
                    <span>{new Date(date).toISOString().split("T")[0]}</span>
                  </div>
                ))}
              </div>
            </div>

            {action === "rent" ? (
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

            {/* Sub-category specific fields */}
            {getSubCategorySpecificFields()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RealEstateModal;
