import React, { useState, useEffect } from "react";
import { axiosPrivate } from "../../../api/auth";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation , Pagination} from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import BASE_URL from "../../../config";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { VHPostDetails } from "../../../Types/postsDataTypes";
import { useBreadcrumbs } from "../../../Context/BreadCrumbsContext";
import Breadcrumbs from "../../Util/Breadcrumbs";
import telephone from "../../../img/telephone.png";
import PropertyCard from "../Components/ListingDetailsPost/PropertyCard";

const VehicleListingDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [listings, setListings] = useState<VHPostDetails | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const { setBreadcrumbs } = useBreadcrumbs();
  const navigate = useNavigate();

   useEffect(() => {
     const fetchPostDetails = async () => {
       try {
         const response = await axios.get(
           `${BASE_URL}/api/v1/posts/${id}`,
           {
             headers: { "Content-Type": "application/json" },
           }
         );
         console.log("API Consulter announce:", response)
         setListings(response.data.data);
         setLoading(false);

         setBreadcrumbs([
           { path: "/", label: "Home" },
           { path: "/vehicle-home", label: "Vehicle Home" },
           {
             path:
               response.data.data.action === "sell"
                 ? "/vehicles/posts-for-sell"
                 : "/vehicles/posts-for-rent",
             label:
               response.data.data.action === "sell"
                 ? "Posts For Sell"
                 : "Posts For Rent",
           },
           {
             path: `/vehicle/listing//${id}`,
             label: `Listing Post Details`,
           },
         ]);
       } catch (error: any) {
         setError(
           `Failed to fetch data: ${
             error.response ? error.response.data.message : error.message
           }`
         );
         setLoading(false);
       }
     };
     fetchPostDetails();
   }, [id, setBreadcrumbs]);

  

    const handleOpenConversation = async () => {
      try {
        console.log("post ID:", id);
        const response = await axiosPrivate.post(
          `${BASE_URL}/api/v1/chat`,
          {
            postId: id,
          }
        );
        console.log("Response:", response);

        const conversationId = response.data.data._id;
        console.log("Conversation ID :", conversationId);
        navigate(`/chat/${conversationId}`);
      } catch (error) {
        console.error("Failed to open conversation:", error);
      }
    };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!listings) return <div>No listing found.</div>;

  const images = listings.Image.path || [];

  return (
    <div className="mx-auto px-8  max-w-screen-xl py-24">
      <header className="text-center mb-10">
        <h1 className="text-lg md:text-3xl font-bold text-black">
          Discover Your Dream Property
        </h1>
        <p className="text-lg md:text-xl text-gray-700 mt-2 mb-4">
          Now Available for {listings.action}!
        </p>
        <Breadcrumbs />
      </header>
      {/* <Swiper
          modules={[Navigation]}
          spaceBetween={30}
          slidesPerView={1}
          navigation
          className="mySwiper w-1/2"
        >
          {images.map((image, index) => (
            <SwiperSlide key={index}>
              <img
                src={image}
                alt={`Listing ${index}`}
                className=" w-full object-cover  rounded-3xl"
              />
            </SwiperSlide>
          ))}
        </Swiper> */}

      <div className="flex flex-col items-center justify-center md:flex-row">
        <div className="w-1/2">
          <Swiper
            modules={[Navigation, Pagination]}
            spaceBetween={10}
            slidesPerView={1}
            navigation
            pagination={{ clickable: true }}
            className="w-full h-full"
          >
            {images.map((image, index) => (
              <SwiperSlide key={index}>
                <img
                  className="w-full h-96 object-cover "
                  src={image}
                  alt={`${listings.category} ${listings.subCategory} ${index}`}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <div className="md:w-1/2 w-full mt-6 p-4 md:ml-6 bg-base-100 shadow-md rounded-3xl">
          <div className="flex flex-col  space-y-4 mx-4">
            <p className="text-lg md:text-xl font-semibold text-black">
              {listings.subCategory} for {listings.action} -
              {listings.Address.city}, {listings.Address.street},
              {listings.Address.postal_code}
            </p>
            <div className="text-base md:text-lg text-black">
              <strong>Description</strong>
              <div className="mt-1 whitespace-pre-line">
                {listings.description}
              </div>
            </div>
            <div className="text-base md:text-lg text-black">
              <strong>Available date to see the property</strong>
              <div className="mt-1 whitespace-pre-line">
                {listings.availableDate}
              </div>
            </div>
            {listings.action === "rent" && (
              <div>
                <div className="text-base md:text-lg text-black">
                  <strong>Available date to rent the property</strong>
                  <div className="mt-1 whitespace-pre-line">
                    {listings.availableDateforRent}
                  </div>
                </div>
                <div className="text-lg md:text-xl md:pt-20 pt-10 font-bold text-black">
                  <p>{listings.RentPrice} TND per day</p>
                </div>
              </div>
            )}

            {listings.action === "sell" && (
              <p className="text-lg md:text-xl md:pt-20 pt-10 font-bold text-black">
                {listings.SalePrice} TND
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row mx-4 justify-between gap-4 mt-8">
        {/* Vehicle Details Section */}
        <div className="md:w-1/2 w-full p-4 border border-gray-200 rounded-xl">
          <div className="flex flex-col gap-4">
            <p className="text-lg font-semibold mb-4">Vehicle More Details</p>
            <div>
              {listings.subCategory === "Cars" && (
                <div className="grid  grid-cols-2 md:grid-cols-3 gap-4">
                  <div className=" w-3/4 p-3 bg-red-100	 text-center border border-gray-300 rounded-lg shadow">
                    <p className="font-semibold">Sub-Category</p>
                    <p>{listings.subCategory}</p>
                  </div>
                  <div className=" w-3/4 p-3 bg-red-100 text-center border border-gray-300 rounded-lg shadow">
                    <p className="font-semibold">Brand</p>
                    <p>{listings.Brand}</p>
                  </div>
                  <div className=" w-3/4 p-3 bg-red-100	 text-center border border-gray-300 rounded-lg shadow">
                    <p className="font-semibold">Model</p>
                    <p>{listings.Model}</p>
                  </div>
                  <div className=" w-3/4 p-3 bg-lime-100	text-center border border-gray-300 rounded-lg shadow">
                    <p className="font-semibold">Year</p>
                    <p>{listings.Year}</p>
                  </div>
                  <div className=" w-3/4 p-3	bg-lime-100 text-center border border-gray-300 rounded-lg shadow">
                    <p className="font-semibold">Mileage</p>
                    <p>{listings.Mileage} km</p>
                  </div>
                  <div className=" w-3/4 p-3 bg-lime-100	 text-center border border-gray-300 rounded-lg shadow">
                    <p className="font-semibold">Color</p>
                    <p>{listings.Color}</p>
                  </div>
                  <div className=" w-3/4 p-3 bg-orange-100	text-center border border-gray-300 rounded-lg shadow">
                    <p className="font-semibold">Fuel</p>
                    <p>{listings.Fuel}</p>
                  </div>
                  <div className=" w-3/4 p-3 bg-orange-100	text-center border border-gray-300 rounded-lg shadow">
                    <p className="font-semibold">Fiscal Power</p>
                    <p>{listings.FiscalPower}</p>
                  </div>
                  <div className=" w-3/4 p-3 bg-orange-100	 text-center border border-gray-300 rounded-lg shadow">
                    <p className="font-semibold">Vehicle Transmission</p>
                    <p>{listings.Transmission}</p>
                  </div>
                  <div className=" w-3/4 p-3 bg-blue-50	 text-center border border-gray-300 rounded-lg shadow">
                    <p className="font-semibold">Vehicle Condition</p>
                    <p>{listings.Condition}</p>
                  </div>
                  <div className=" w-3/4 p-3  bg-blue-50	 text-center border border-gray-300 rounded-lg shadow">
                    <p className="font-semibold">Vehicle Displacement</p>
                    <p>{listings.Vehicledisplacement} L</p>
                  </div>
                  <div className=" w-3/4 p-3 bg-blue-50	 text-center border border-gray-300 rounded-lg shadow">
                    <p className="font-semibold">Body Type</p>
                    <p>{listings.BodyType}</p>
                  </div>
                </div>
              )}

              {listings.subCategory === "Motos" && (
                <div className="grid grid-cols-3 gap-4">
                  <div className=" w-3/4 p-3 bg-red-100 text-center border border-gray-300 rounded-lg shadow">
                    <p className="font-semibold">Sub-Category</p>
                    <p>{listings.subCategory}</p>
                  </div>
                  <div className=" w-3/4 p-3 bg-red-100 text-center border border-gray-300 rounded-lg shadow">
                    <p className="font-semibold">Moto Type</p>
                    <p>{listings.MotoSubType}</p>
                  </div>
                  <div className=" w-3/4 p-3 bg-red-100 text-center border border-gray-300 rounded-lg shadow">
                    <p className="font-semibold">Brand</p>
                    <p>{listings.Brand}</p>
                  </div>
                  <div className=" w-3/4 p-3 bg-lime-100	 text-center border border-gray-300 rounded-lg shadow">
                    <p className="font-semibold">Model</p>
                    <p>{listings.Model}</p>
                  </div>
                  <div className=" w-3/4 p-3	bg-lime-100 text-center border border-gray-300 rounded-lg shadow">
                    <p className="font-semibold">Mileage</p>
                    <p>{listings.Mileage} km</p>
                  </div>
                  <div className=" w-3/4 p-3 bg-lime-100 text-center border border-gray-300 rounded-lg shadow">
                    <p className="font-semibold">Color</p>
                    <p>{listings.Color}</p>
                  </div>
                  <div className=" w-3/4 p-3 bg-orange-100 text-center border border-gray-300 rounded-lg shadow">
                    <p className="font-semibold">Moto Transmission</p>
                    <p>{listings.Transmission}</p>
                  </div>
                  <div className=" w-3/4 p-3 bg-orange-100	text-center border border-gray-300 rounded-lg shadow">
                    <p className="font-semibold">Fuel</p>
                    <p>{listings.Fuel}</p>
                  </div>
                  <div className=" w-3/4 p-3 bg-orange-100 text-center border border-gray-300 rounded-lg shadow">
                    <p className="font-semibold">Moto Condition</p>
                    <p>{listings.Condition}</p>
                  </div>
                  <div className=" w-3/4 p-3 bg-blue-50 text-center border border-gray-300 rounded-lg shadow">
                    <p className="font-semibold">Moto Displacement</p>
                    <p>{listings.displacementMoto}</p>
                  </div>
                  <div className=" w-3/4 p-3 bg-blue-50	text-center border border-gray-300 rounded-lg shadow">
                    <p className="font-semibold">Fiscal Power</p>
                    <p>{listings.FiscalPower}</p>
                  </div>
                  <div className=" w-3/4 p-3 bg-blue-50 text-center border border-gray-300 rounded-lg shadow">
                    <p className="font-semibold">Year</p>
                    <p>{listings.Year}</p>
                  </div>
                </div>
              )}

              {listings.subCategory === "Truck" && (
                <div className="grid grid-cols-3 gap-4">
                  <div className=" w-3/4 p-3 bg-red-100 text-center border border-gray-300 rounded-lg shadow">
                    <p className="font-semibold">Sub-Category</p>
                    <p>{listings.subCategory}</p>
                  </div>
                  <div className=" w-3/4 p-3 bg-red-100 text-center border border-gray-300 rounded-lg shadow">
                    <p className="font-semibold">Truck Type</p>
                    <p>{listings.TruckType}</p>
                  </div>
                  <div className=" w-3/4 p-3 bg-red-100 text-center border border-gray-300 rounded-lg shadow">
                    <p className="font-semibold">Brand</p>
                    <p>{listings.Brand}</p>
                  </div>
                  <div className=" w-3/4 p-3 bg-lime-100	 text-center border border-gray-300 rounded-lg shadow">
                    <p className="font-semibold">Model</p>
                    <p>{listings.Model}</p>
                  </div>
                  <div className=" w-3/4 p-3 bg-lime-100 text-center border border-gray-300 rounded-lg shadow">
                    <p className="font-semibold">Mileage</p>
                    <p>{listings.Mileage} km</p>
                  </div>
                  <div className=" w-3/4 p-3 bg-lime-100 text-center border border-gray-300 rounded-lg shadow">
                    <p className="font-semibold">Color</p>
                    <p>{listings.Color}</p>
                  </div>
                  <div className=" w-3/4 p-3  bg-orange-100	 text-center border border-gray-300 rounded-lg shadow">
                    <p className="font-semibold">Vehicle Displacement</p>
                    <p>{listings.Vehicledisplacement} L</p>
                  </div>
                  <div className=" w-3/4 p-3 bg-orange-100 text-center border border-gray-300 rounded-lg shadow">
                    <p className="font-semibold">Truck Transmission</p>
                    <p>{listings.Transmission}</p>
                  </div>
                  <div className=" w-3/4 p-3 bg-orange-100 text-center border border-gray-300 rounded-lg shadow">
                    <p className="font-semibold">Truck Condition</p>
                    <p>{listings.Condition}</p>
                  </div>
                  <div className=" w-3/4 p-3 bg-blue-50 text-center border border-gray-300 rounded-lg shadow">
                    <p className="font-semibold">Fuel</p>
                    <p>{listings.Fuel}</p>
                  </div>
                  <div className=" w-3/4 p-3 bg-blue-50	text-center border border-gray-300 rounded-lg shadow">
                    <p className="font-semibold">Fiscal Power</p>
                    <p>{listings.FiscalPower}</p>
                  </div>
                  <div className=" w-3/4 p-3 bg-blue-50 text-center border border-gray-300 rounded-lg shadow">
                    <p className="font-semibold">Year</p>
                    <p>{listings.Year}</p>
                  </div>
                </div>
              )}

              {listings.subCategory === "Other" && (
                <div className="grid grid-cols-3 gap-4">
                  <div className=" w-3/4 p-3 bg-red-100 text-center border border-gray-300 rounded-lg shadow">
                    <p className="font-semibold">Sub-Category</p>
                    <p>{listings.subCategory}</p>
                  </div>
                  <div className=" w-5/6 p-3 bg-red-100 text-center border border-gray-300 rounded-lg shadow">
                    <p className="font-semibold">Other Type</p>
                    <p>{listings.OtherType}</p>
                  </div>
                  <div className=" w-3/4 p-3 bg-red-100 text-center border border-gray-300 rounded-lg shadow">
                    <p className="font-semibold">Brand</p>
                    <p>{listings.Brand}</p>
                  </div>
                  <div className=" w-3/4 p-3 bg-lime-100 text-center border border-gray-300 rounded-lg shadow">
                    <p className="font-semibold">Model</p>
                    <p>{listings.Model}</p>
                  </div>
                  <div className=" w-3/4 p-3 bg-lime-100 text-center border border-gray-300 rounded-lg shadow">
                    <p className="font-semibold">Mileage</p>
                    <p>{listings.Mileage} km</p>
                  </div>

                  <div className=" w-3/4 p-3 bg-lime-100 text-center border border-gray-300 rounded-lg shadow">
                    <p className="font-semibold">Color</p>
                    <p>{listings.Color}</p>
                  </div>
                  <div className=" w-3/4 p-3  bg-orange-100	 text-center border border-gray-300 rounded-lg shadow">
                    <p className="font-semibold">Vehicle Displacement</p>
                    <p>{listings.Vehicledisplacement} L</p>
                  </div>
                  <div className=" w-3/4 p-3 bg-orange-100 text-center border border-gray-300 rounded-lg shadow">
                    <p className="font-semibold">Transmission</p>
                    <p>{listings.Transmission}</p>
                  </div>
                  <div className=" w-3/4 p-3 bg-orange-100 text-center border border-gray-300 rounded-lg shadow">
                    <p className="font-semibold">Condition</p>
                    <p>{listings.Condition}</p>
                  </div>
                  <div className=" w-3/4 p-3 bg-blue-50 text-center border border-gray-300 rounded-lg shadow">
                    <p className="font-semibold">Fuel</p>
                    <p>{listings.Fuel}</p>
                  </div>
                  <div className=" w-3/4 p-3 bg-blue-50	text-center border border-gray-300 rounded-lg shadow">
                    <p className="font-semibold">Fiscal Power</p>
                    <p>{listings.FiscalPower}</p>
                  </div>
                  <div className=" w-3/4 p-3 bg-blue-50 text-center border border-gray-300 rounded-lg shadow">
                    <p className="font-semibold">Year</p>
                    <p>{listings.Year}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Existing Contact Owner Section */}
        <div className="md:w-1/2  flex flex-row items-center justify-between  w-full p-4 border border-gray-200 rounded-xl">
          <div className="flex flex-row gap-4">
            <img src={telephone} alt="contact" className="w-16 h-16" />
            <div>
              <p className="text-lg font-semibold">Contact Owner</p>
              <p>{listings.FullName}</p>
              <p>
                <span>Phone Number</span>
                <div className="mt-1 whitespace-pre-line">{listings.phone}</div>
              </p>
            </div>
          </div>
          <button
            onClick={handleOpenConversation}
            className="btn w-32 max-w-xs text-md rounded-xl px-2 bg-yellow-500 text-white hover:bg-yellow-400"
          >
            Send message
          </button>
        </div>
      </div>
    </div>
  );
};

export default VehicleListingDetails;
