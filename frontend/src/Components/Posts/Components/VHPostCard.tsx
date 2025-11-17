import React, { useState } from "react";
import axios from "axios"; // Add axios for API requests
import Card from "../../Admin-dashboard/Components/Card";
import { IoHeartOutline, IoHeart } from "react-icons/io5";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { axiosPrivate } from "../../../api/auth";

interface Address {
  City: string;
  Street: string;
}

export interface Images {
  path: string[];
  primaryImage: string;
}

interface PostCardProps {
  images: Images;
  action: string;
  address: Address;
  subCategory: string;
  FullName: string;
  price: string | number;
  Brand?: string;
  extra?: string;
  postId?: string;
  postOwnerId?: string;
  isFavorite?: boolean;
  onToggleFavorite?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  onCardClick: () => void;
  onEdit?: () => void;
  onModifyState?: (newState: string) => void;
  showEditButton?: boolean;
}

const VHPostCard: React.FC<PostCardProps> = ({
  images,
  action,
  address,
  subCategory,
  FullName,
  Brand,
  price,
  extra,
  postId,
  isFavorite,
  onToggleFavorite,
  onCardClick,
  onEdit,
  onModifyState,
  showEditButton = false,
}) => {
 const [isAvailable, setIsAvailable] = useState(true);
 const { path, primaryImage } = images;

 const allImages = [
   primaryImage,
   ...path.filter((image) => image !== primaryImage),
 ];

 const handleToggleAvailability = async () => {
   const newStatus = isAvailable ? "Unavailable" : "Available";
   try {
     // Make an API request to update the status in the database
     await axiosPrivate.put(`/api/posts/${postId}/status`, {
       status: newStatus,
     });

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

  return (
    <div className="w-full sm:w-1/2 md:w-1/4 p-4" onClick={onCardClick}>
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
          <button
            onClick={onToggleFavorite}
            className="absolute right-3 top-3 flex items-center justify-center rounded-md bg-white p-2 text-brand-500 hover:cursor-pointer"
            aria-label={
              isFavorite ? "Remove from favorites" : "Add to favorites"
            }
          >
            {isFavorite ? (
              <IoHeart className="text-brand-500" />
            ) : (
              <IoHeartOutline />
            )}
          </button>
        </div>
        <div className="mb-3 flex flex-col px-1">
          <p className="text-md font-bold text-black">
            {address.City}, {address.Street}
          </p>
          <p className="text-sm text-gray-500 ">
            {subCategory} for {action}
          </p>
          <p className="text-sm text-gray-500 ">{Brand}</p>
          <p className="mt-1 text-sm text-gray-500 ">By {FullName}</p>
          <div className="">
            <p className="text-sm font-bold text-brand-500">Price: {price}</p>
          </div>
          {showEditButton && onEdit && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onEdit();
              }}
              className="btn w-22 bg-yellow-500 hover:bg-yellow-400 text-white text-md font-medium"
            >
              Edit
            </button>
          )}
          {onModifyState && (
            <div className="flex justify-end mt-2">
              <button
                className={`btn w-22 ${
                  isAvailable
                    ? "bg-lime-500 hover:bg-lime-400"
                    : "bg-red-500 hover:bg-red-400"
                } text-white text-md font-medium`}
                onClick={(e) => {
                  e.stopPropagation();
                  handleToggleAvailability();
                }}
              >
                {isAvailable ? "Available" : "Unavailable"}
              </button>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
};

export default VHPostCard;
