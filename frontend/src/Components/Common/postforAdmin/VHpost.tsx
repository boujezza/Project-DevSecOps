//3 posts in user and admin interface

import React, { useState } from "react";
import Card from "../../Admin-dashboard/Components/Card";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";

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
  price: string | number;
  Brand?: string;
  extra?: string;
  postId?: string;
  postOwnerId?: string;
  onCardClick: () => void;
  onEdit?: () => void;
  onModifyState?: (newState: string) => void;
  showEditButton?: boolean;
}

const VHpost: React.FC<PostCardProps> = ({
  Image,
  action,
  Address,
  subCategory,
  FullName,
  Brand,
  price,
  extra,
  postId,
  onCardClick,
  onEdit,
  onModifyState,
  showEditButton = false,
}) => {
  const [currentAction, setCurrentAction] = useState(action);

   const { path, primaryImage } = Image;

   const allImages = [
     primaryImage,
     ...path.filter((image) => image !== primaryImage),
   ];


  return (
    <div className="w-full sm:w-1/2  md:w-1/3 p-4" onClick={onCardClick}>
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
            {subCategory} for {currentAction}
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
        </div>
      </Card>
    </div>
  );
};

export default VHpost;
