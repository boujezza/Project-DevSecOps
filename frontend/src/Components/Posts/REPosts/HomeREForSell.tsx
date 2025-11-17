import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import useFavorites from "../../../Hooks/useFavorites";
import { REPostDetails } from "../../../Types/postsDataTypes";
import { useBreadcrumbs } from "../../../Context/BreadCrumbsContext";
import PostCard from "../Components/PostCard";
import Pagination from "../../Pagination/Pagination";
import BASE_URL from "../../../config";

interface HomeREPostsForSellProps {
  category?: string;
  action?: string;
}

const HomeREPostsForSell: React.FC<HomeREPostsForSellProps> = ({
  category = "realEstate",
  action = "sell",
}) => {
  const [listings, setListings] = useState<REPostDetails[]>([]);
  const [favorites, setFavorites] = useState<{ [key: string]: boolean }>({});
  const [currentPage, setCurrentPage] = useState(1);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const { toggleFavorite, fetchFavorites } = useFavorites();
  const { setBreadcrumbs } = useBreadcrumbs();

  const postsPerPage = 8;

  const [filters, setFilters] = useState({
    address: { city: "", street: "", postal_code: "" },
    minSpace: "",
    maxSpace: "",
    minPrice: "",
    maxPrice: "",
    subCategory: "",
    tags: [],
  });

  useEffect(() => {
    setBreadcrumbs([
      { path: "/", label: "Home" },
      { path: "/real-estate-home", label: "Real Estate Home" },
      { path: "/real-estate/posts-for-sell", label: "Posts For Sell" },
    ]);
  }, [setBreadcrumbs]);

  const fetchListings = useCallback(async () => {
    try {
      const response = await axios.get(`${BASE_URL}/api/v1/posts/all`, {
        params: {
          category: category,
          action: action,
          isApproved: true,
        },
      });

      let filteredListings = response.data?.data?.docs || [];

      filteredListings = filteredListings.filter((listing: REPostDetails) => {
        if (
          filters.address.city &&
          listing.Address.city !== filters.address.city
        )
          return false;

        if (filters.subCategory && listing.subCategory !== filters.subCategory)
          return false;

        const minSpace = parseInt(filters.minSpace, 10);
        const maxSpace = parseInt(filters.maxSpace, 10);
        const minPrice = parseInt(filters.minPrice, 10);
        const maxPrice = parseInt(filters.maxPrice, 10);

        if (filters.minSpace && listing.Space < minSpace) return false;
        if (filters.maxSpace && listing.Space > maxSpace) return false;
        if (filters.minPrice && listing.SalePrice < minPrice) return false;
        if (filters.maxPrice && listing.SalePrice > maxPrice) return false;

        return true;
      });

      setListings(filteredListings);
    } catch (err) {
      const error = err as Error;
      setError(error.message);
    }
  }, [filters, category, action]);

  useEffect(() => {
    fetchListings();
  }, [fetchListings]);

  useEffect(() => {
    const fetchAndSetFavorites = async () => {
      try {
        await fetchFavorites(setFavorites);
      } catch (error) {
        console.error("Failed to fetch favorites:", error);
      }
    };

    if (listings.length > 0) fetchAndSetFavorites();
  }, [listings, fetchFavorites]);

  const handleToggleFavorite = (
    event: React.MouseEvent<HTMLButtonElement, MouseEvent>,
    id: string
  ) => {
    event.stopPropagation();
    toggleFavorite(event, id, favorites, setFavorites);
  };

  const handleCardClick = (id: string): void => {
    navigate(`/real-estate/listing/${id}`);
  };

  const paginate = (pageNumber: number) => setCurrentPage(pageNumber);

  const totalPages = Math.ceil(listings.length / postsPerPage);
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentListings = listings.slice(indexOfFirstPost, indexOfLastPost);

  if (error) return <div>Error fetching listings: {error}</div>;

  return (
    <div className="pt-24 text-center">
      <div className="flex flex-wrap items-start justify-start mx-2">
        {currentListings.map((listing) => {
          if (!listing.Image) return null;

          return (
            <PostCard
              key={listing._id}
              Image={{
                path: listing.Image.path || [],
                primaryImage: listing.Image.primaryImage || "",
              }}
              action={listing.action}
              Address={listing.Address}
              subCategory={listing.subCategory}
              FullName={listing.FullName}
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
          );
        })}
      </div>

      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          paginate={paginate}
        />
      )}
    </div>
  );
};

export default HomeREPostsForSell;
