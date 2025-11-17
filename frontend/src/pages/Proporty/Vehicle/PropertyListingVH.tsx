import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { VHPostDetails } from "../../../Types/postsDataTypes";
import VHPostCard from "../../../Components/Posts/Components/VHPostCard";
import BASE_URL from "../../../config";
import PostCard from "../../../Components/Posts/Components/PostCard";
import Pagination from "../../../Components/Pagination/Pagination";
import useFavorites from "../../../Hooks/useFavorites";
import axios from "axios";
import "react-responsive-carousel/lib/styles/carousel.min.css";

const PropertyListingVH = () => {
  const { type } = useParams();
  const navigate = useNavigate();
  const [listings, setListings] = useState<VHPostDetails[]>([]);
   const [favorites, setFavorites] = useState<{ [key: string]: boolean }>({});
   const { toggleFavorite } = useFavorites();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [postsPerPage] = useState(8);

  useEffect(() => {
    const fetchListingsByType = async () => {
      try {
        console.log("Sub-Category:", type);
        const response = await axios.get(
          `${BASE_URL}/api/v1/posts/all`,
          {
            params: { subCategory: type },
          }
        );
        console.log("Api response for subCategory select:", response.data);
        if (
          response.data &&
          response.data.data &&
          response.data.data.docs &&
          Array.isArray(response.data.data.docs)
        ) {
          setListings(response.data.data.docs);
          setError(null);
        } else {
          throw new Error("Data received is not formatted correctly");
        }
      } catch (err) {
        const error = err as Error;
        setError(error.message);
        console.error("Failed to fetch listings:", error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchListingsByType();
  }, [type]);

  const handleToggleFavorite = (
    event: React.MouseEvent<HTMLButtonElement, MouseEvent>,
    id: string
  ) => {
    event.stopPropagation();
    toggleFavorite(event, id, favorites, setFavorites);
  };

   const paginate = (pageNumber: number) => setCurrentPage(pageNumber);


  if (loading) return <div>Loading...</div>;

  if (error) {
    return <div>Error fetching listings: {error}</div>;
  }

  const totalPages = Math.ceil(listings.length / postsPerPage);
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentListings = listings.slice(indexOfFirstPost, indexOfLastPost);


  const handleCardClick = (_id: string): void => {
    navigate(`/vehicle/listing/${_id}`);
  };

  return (
    <div className="pt-24 text-center">
      <div className="pb-16">
        <h1 className="text-2xl font-semibold text-black pb-6">
          Discover and Choose: Our Selection of Vehicles for Sale and Rent
        </h1>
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


export default PropertyListingVH;
