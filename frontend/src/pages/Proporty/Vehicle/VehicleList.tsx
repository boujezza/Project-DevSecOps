import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import useFavorites from "../../../Hooks/useFavorites";

import "react-responsive-carousel/lib/styles/carousel.min.css";

import { Carousel } from "react-responsive-carousel";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import VHPostCard from "../../../Components/Posts/Components/VHPostCard";
import PostCard from "../../../Components/Posts/Components/PostCard";
import RealEstateFilter from "../../../Components/Filter/RealEstateFilter"; 
import { VHPostDetails } from "../../../Types/postsDataTypes";
import Pagination from "../../../Components/Pagination/Pagination";

import Breadcrumbs from "../../../Components/Util/Breadcrumbs";
import BASE_URL from "../../../config";

interface QueryParams {
  category: string;
  isApproved: boolean;
  action?: string;
  // City?: string;
  subCategory?: string;
}

const VehiculeList: React.FC = () => {
  const [listings, setListings] = useState<VHPostDetails[]>([]);
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);
  const [favorites, setFavorites] = useState<{ [key: string]: boolean }>({});
  const { toggleFavorite } = useFavorites();
  const [filters, setFilters] = useState({
    action: "",
    // City: "",
    subCategory: "",
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [postsPerPage] = useState(8);


  useEffect(() => {
    const fetchListings = async () => {
      try {
        const { action, subCategory } = filters;

        const params: QueryParams = {
          category: "vehicle",
          isApproved: true,
        };

        if (action) params.action = action;
        // if (City) params.City = City;
        if (subCategory) params.subCategory = subCategory;

        console.log("Sending API request with params:", params);

        const response = await axios.get(
          `${BASE_URL}/api/v1/posts/all`,
          { params }
        );
        console.log("API Response:", response.data);

        if (
          response.data &&
          response.data.data &&
          response.data.data.docs &&
          Array.isArray(response.data.data.docs)
        ) {
          setListings(response.data.data.docs);
        } else {
          throw new Error("Data received is not formatted correctly");
        }
      } catch (err) {
        const error = err as Error;
        setError(error.message);
        console.error("Failed to fetch listings:", error.message);
      }
    };

    fetchListings();
  }, [filters]);

  const handleToggleFavorite = (
    event: React.MouseEvent<HTMLButtonElement, MouseEvent>,
    id: string
  ) => {
    event.stopPropagation();
    toggleFavorite(event, id, favorites, setFavorites);
  };

  const handleCardClick = (_id: string): void => {
    navigate(`/vehicle/listing/${_id}`);
  };

 const paginate = (pageNumber: number) => setCurrentPage(pageNumber);

 if (error) {
   return <div>Error fetching listings: {error}</div>;
 }

 const totalPages = Math.ceil(listings.length / postsPerPage);
 const indexOfLastPost = currentPage * postsPerPage;
 const indexOfFirstPost = indexOfLastPost - postsPerPage;
 const currentListings = listings.slice(indexOfFirstPost, indexOfLastPost);

  return (
    <div className="pt-24 text-center">
      <div className="pb-10">
        <h1 className="md:text-2xl text-xl px- font-semibold text-black pb-6">
          Discover and Choose: Our Selection of Vehicles for Sale and Rent
        </h1>
        {/* <RealEstateFilter
          filters={filters}
          onChange={(field, value) =>
            setFilters({ ...filters, [field]: value })
          }
        /> */}
        <div className="mx-32 mt-4">
          <Breadcrumbs />
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-center">
        {currentListings.map((listing) => (
          <PostCard
            key={listing._id}
            Image={{
              path: listing.Image.path,
              primaryImage: listing.Image.primaryImage,
            }}
            action={listing.action}
            Address={listing.Address}
            subCategory={listing.subCategory}
            TruckType={
              listing.subCategory === "Truck" ? listing.TruckType : undefined
            }
            OtherType={
              listing.subCategory === "Other" ? listing.OtherType : undefined
            }
            MotoSubType={
              listing.subCategory === "Motos" ? listing.MotoSubType : undefined
            }
            FullName={listing.FullName}
            rentDuration={listing.rentDuration}
            price={
              listing.action === "rent"
                ? listing.RentPrice || 0
                : listing.SalePrice || 0
            }
            postId={listing._id}
            isFavorite={!!favorites[listing._id]}
            onToggleFavorite={(event) =>
              handleToggleFavorite(event, listing._id)
            }
            onCardClick={() => handleCardClick(listing._id)}
          />
        ))}
      </div>
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        paginate={paginate}
      />
    </div>
  );
};


export default VehiculeList;
