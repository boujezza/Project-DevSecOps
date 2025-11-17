import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

interface Address {
  city: string;
  street: string;
  postal_code: number;
}

interface Images {
  path: string[];
  primaryImage: string;
}

interface PropertyCardProps {
  category: string;
  action: string;
  description: string
  subCategory: string;
  price: number;
  rentDuration: string;
  address: Address;
  space?: number;
  state: string;
  Image: Images;
  Brand?: string;
}

const PropertyCard: React.FC<PropertyCardProps> = ({
  action,
  subCategory,
  description,
  category,
  price,
  rentDuration,
  address,
  space,
  state,
  Image,
  Brand,
}) => {

  const displayPrice =
    action === "rent" ? `${price} TND/${rentDuration}` : `${price} TND`;
  return (
    <div>
      <div className="max-w-5xl rounded overflow-hidden shadow-lg flex">
        <div className="w-1/2">
          <Swiper
            modules={[Navigation, Pagination]}
            spaceBetween={10}
            slidesPerView={1}
            navigation
            pagination={{ clickable: true }}
            className="w-full h-full"
          >
            {Image.path.map((image, index) => (
              <SwiperSlide key={index}>
                <img
                  className="w-full h-96 object-cover"
                  src={image}
                  alt={`${category} ${subCategory} ${index}`}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
        <div className="w-1/2 px-6 py-4 flex flex-col ">
          <div className="font-semibold text-2xl mb-10">
            {subCategory} for {action}
          </div>
          <ul className="list-none mb-4 text-md">
            <div className="">
              <li className="mb-4">{displayPrice}</li>
              <li>
                📍 {address.city}, {address.street}, {address.postal_code}
              </li>
            </div>
            <div>
              <li className="mb-4">📐 {space} sq m²</li>
              <li>
                <span className="font-bold text-black">Description:</span> {description}
              </li>
            </div>
          </ul>
        </div>
      </div>
      <div></div>
    </div>
  );
};

export default PropertyCard;
