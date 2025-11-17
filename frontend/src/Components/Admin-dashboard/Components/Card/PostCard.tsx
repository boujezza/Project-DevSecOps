import React from "react";
import Card from ".";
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
  extra?: string;
  onCardClick: () => void;
  onApprove: () => void;
  onDelete?: () => void;
}

const PostCard: React.FC<PostCardProps> = ({
  Image,
  action,
  Address,
  subCategory,
  FullName,
  price,
  extra,
  onCardClick,
  onApprove,
  onDelete,
}) => {
  const { city, street, postal_code } = Address;

   const { path, primaryImage } = Image;

   const allImages = [
     primaryImage,
     ...path.filter((image) => image !== primaryImage),
   ];

  return (
    <div className="w-full sm:w-1/2 md:w-1/3  p-4" onClick={onCardClick}>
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
            {city}, {street}
          </p>
          <p className="text-sm text-gray-500 ">
            {subCategory} for {action}
          </p>
          <p className="mt-1 text-sm text-gray-500 ">By {FullName}</p>

          <div className="">
            <p className="text-sm font-bold text-brand-500">Price: {price}</p>
          </div>
        </div>
        <div className="flex flex-row justify-between">
          <div className="flex justify-end">
            <button
              className="btn w-22 bg-lime-500 hover:bg-lime-400 text-white text-md font-medium"
              onClick={(event) => {
                event.stopPropagation();
                onApprove();
              }}
            >
              Approve
            </button>
          </div>

          {onDelete && (
            <div className="flex justify-start">
              <button
                className="btn w-22 bg-rose-500 hover:bg-rose-400 text-white text-md font-medium"
                onClick={(event) => {
                  event.stopPropagation();
                  onDelete();
                }}
              >
                Reject
              </button>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
};

export default PostCard;
