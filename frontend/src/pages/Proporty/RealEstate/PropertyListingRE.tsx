import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { REPostDetails } from "../../../Types/postsDataTypes";
import Pagination from "../../../Components/Pagination/Pagination";
import REPostCard from "../../../Components/Posts/Components/PostCard";
import PostCard from "../../../Components/Posts/Components/PostCard";
import useFavorites from "../../../Hooks/useFavorites";
import axios from "axios";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import BASE_URL from "../../../config";

const PropertyListing = () => {
  const { type } = useParams();
  const navigate = useNavigate();
  const [listings, setListings] = useState<REPostDetails[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [favorites, setFavorites] = useState<{ [key: string]: boolean }>({});
  const { toggleFavorite } = useFavorites();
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
        console.log("Api response for propertyType select:", response.data);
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

  if (loading) return <div>Loading...</div>;

  const paginate = (pageNumber: number) => setCurrentPage(pageNumber);

  if (error) {
    return <div>Error fetching listings: {error}</div>;
  }

  const totalPages = Math.ceil(listings.length / postsPerPage);
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentListings = listings.slice(indexOfFirstPost, indexOfLastPost);

  const handleCardClick = (_id: string): void => {
    navigate(`/real-estate/listing/${_id}`);
  };

  return (
    <div className="pt-24 text-center">
      <div className="pb-16">
        <h1 className="text-2xl font-semibold text-black pb-6">
          Explorez votre prochain domicile
        </h1>
        <p>Trouvez la propriété de location parfaite adaptée à vos besoins.</p>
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


export default PropertyListing;
