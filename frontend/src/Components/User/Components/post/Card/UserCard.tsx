import React, { useState } from "react";
import { axiosPrivate } from "../../../../../api/auth";
import Card from "../../../../Admin-dashboard/Components/Card";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import BASE_URL from "../../../../../config";


interface Address {
  city: string;
  street: string;
  postal_code: number;
}
interface Images {
  path: string[];
  primaryImage: string;
}

interface PostCardProps {
  Image: Images;
  action: string;
  Address: Address;
  subCategory: string;
  FullName: string;
  RentPrice: number;
  SalePrice: number;
  extra?: string;
  postId?: string;
  postOwnerId?: string;
  onCardClick: () => void;
  onEdit?: () => void;
  onModifyState?: (newState: string) => void;
  showEditButton?: boolean;
  onDelete?: () => void;
}

const UserCard: React.FC<PostCardProps> = ({
  Image,
  action,
  Address,
  subCategory,
  FullName,
  RentPrice,
  SalePrice,
  extra,
  postId,
  onCardClick,
  onEdit,
  onModifyState,
  showEditButton = false,
  onDelete,
}) => {
  const [isAvailable, setIsAvailable] = useState(true);

  const handleToggleAvailability = async (
    e: React.MouseEvent<HTMLButtonElement>
  ) => {
    e.stopPropagation();
    const newStatus = isAvailable ? "Unavailable" : "Available";
    try {
      const response = await axiosPrivate.patch(
        `${BASE_URL}/api/v1/posts/${postId}`,
        { State: newStatus }
      );
      console.log("Response change the state:", response);

      // Update the local state
      setIsAvailable(!isAvailable);
      console.log(`Status updated to: ${newStatus}`);

      // Call the parent handler if provided
      if (onModifyState) {
        onModifyState(newStatus);
      }
    } catch (error) {
      console.error("Failed to update status:", error);
    }
  };

  const { path, primaryImage } = Image;

  const allImages = [
    primaryImage,
    ...path.filter((image) => image !== primaryImage),
  ];

  return (
    <div className="w-full sm:w-1/2 md:w-1/3 p-4" onClick={onCardClick}>
      <Card
        extra={`flex flex-col w-full h-full !p-4 3xl:p-![18px] bg-white ${
          extra || ""
        }`}
      >
        <div className="relative w-full">
          <Carousel showArrows={true} showThumbs={false} showStatus={false}>
            {allImages.map((image, index) => (
              <div key={index}>
                <img
                  src={image}
                  alt={`Image ${index}`}
                  className="h-64 w-full rounded-md object-cover"
                />
              </div>
            ))}
          </Carousel>
        </div>
        <div className="mb-3 flex flex-col px-1">
          <p className="text-md font-bold text-black">
            {Address.city}, {Address.street}
          </p>
          <p className="text-sm text-gray-500 ">
            {subCategory} for {action}
          </p>
          <p className="mt-1 text-sm text-gray-500 ">By {FullName}</p>
          <div className="">
            <p className="text-sm font-bold text-brand-500">
              Price: {action === "rent" ? RentPrice : SalePrice}
            </p>
          </div>
        </div>
        <div className="flex flex-row justify-between">
          {showEditButton && onEdit && (
            <div className="flex justify-end">
              <button
                className="btn w-22 bg-yellow-500 hover:bg-yellow-400 text-white text-md font-medium"
                onClick={(e) => {
                  e.stopPropagation();
                  onEdit();
                }}
              >
                Edit
              </button>
            </div>
          )}

          {onModifyState && (
            <div className="flex justify-end mt-2">
              <button
                className={`btn w-22 ${
                  isAvailable
                    ? "bg-lime-500 hover:bg-lime-400"
                    : "bg-red-500 hover:bg-red-400"
                } text-white text-md font-medium`}
                onClick={handleToggleAvailability}
              >
                {isAvailable ? "Available" : "Unavailable"}
              </button>
            </div>
          )}

          {onDelete && (
            <div className="flex justify-start">
              <button
                className="btn w-22 bg-red-500 hover:bg-red-400 text-white text-md font-medium flex items-center"
                onClick={(event) => {
                  event.stopPropagation();
                  onDelete();
                }}
              >
                Delete
              </button>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
};

export default UserCard;
