import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import useFavorites from "../../../Hooks/useFavorites";
import { REPostDetails } from "../../../Types/postsDataTypes";
import Breadcrumbs from "../../Util/Breadcrumbs";
import RealEstateFilter from "../../Filter/RealEstateFilter";
import BASE_URL from "../../../config";
import { useBreadcrumbs } from "../../../Context/BreadCrumbsContext";
import PostCard from "../Components/PostCard";
import Pagination from "../../Pagination/Pagination";

interface QueryParams {
  category: string;
  action: string;
  isApproved: boolean;
}

const REPostsForSell: React.FC = () => {
  const [listings, setListings] = useState<REPostDetails[]>([]);
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);

  const [favorites, setFavorites] = useState<{ [key: string]: boolean }>({});
  const { toggleFavorite, fetchFavorites } = useFavorites();
  const [filters, setFilters] = useState({
    address: {
      city: "",
      street: "",
      postal_code: "",
    },
    minSpace: "",
    maxSpace: "",
    minPrice: "",
    maxPrice: "",
    subCategory: "",
    tags: [],
  });

  const { setBreadcrumbs } = useBreadcrumbs();
  const [currentPage, setCurrentPage] = useState(1);
  const [postsPerPage] = useState(8);

  useEffect(() => {
    setBreadcrumbs([
      { path: "/", label: "Home" },
      { path: "/real-estate-home", label: "Real Estate Home" },
      { path: "/real-estate/posts-for-sell", label: "Posts For Sell" },
    ]);
  }, [setBreadcrumbs]);

  const fetchListings = useCallback(async () => {
    const params: QueryParams = {
      category: "realEstate",
      action: "sell",
      isApproved: true,
    };

    console.log("Sending API request with params:", params);

    try {
      const response = await axios.get(
        `${BASE_URL}/api/v1/posts/all`,
        { params }
      );

      console.log("Get posts:", response);

      if (
        response.data &&
        response.data.data &&
        response.data.data.docs &&
        Array.isArray(response.data.data.docs)
      ) {
        let filteredListings = response.data.data.docs;

        // Apply client-side filters
        filteredListings = filteredListings.filter((listing: REPostDetails) => {
          // Filter by address
          if (
            filters.address.city &&
            listing.Address.city !== filters.address.city
          ) {
            return false;
          }

          // Filter by subCategory
          if (
            filters.subCategory &&
            listing.subCategory !== filters.subCategory
          ) {
            return false;
          }

          // Convert filter values to numbers for comparison
          const minSpace = parseInt(filters.minSpace, 10);
          const maxSpace = parseInt(filters.maxSpace, 10);
          const minPrice = parseInt(filters.minPrice, 10);
          const maxPrice = parseInt(filters.maxPrice, 10);

          // Filter by minSpace
          if (filters.minSpace && listing.Space < minSpace) {
            return false;
          }

          // Filter by maxSpace
          if (filters.maxSpace && listing.Space > maxSpace) {
            return false;
          }

          // Filter by minPrice
          if (filters.minPrice && listing.SalePrice < minPrice) {
            return false;
          }

          // Filter by maxPrice
          if (filters.maxPrice && listing.SalePrice > maxPrice) {
            return false;
          }

          // Additional filters can be added here

          return true;
        });

        setListings(filteredListings);
      } else {
        throw new Error("Data received is not formatted correctly");
      }
    } catch (err) {
      const error = err as Error;
      setError(error.message);
    }
  }, [filters]);

  useEffect(() => {
    console.log("Sending API request with params:", filters); 
    fetchListings();
  }, [filters]);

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

    if (listings.length > 0) {
      fetchAndSetFavorites();
    }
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
        <h1 className="text-2xl font-semibold text-black pb-6">
          Explorez votre prochain domicile 
        </h1>
        <p className="pb-8">Trouvez la propriété de location parfaite adaptée à vos besoins.</p>
        <RealEstateFilter
          filters={filters}
          onChange={(field, value) =>
            setFilters({ ...filters, [field]: value })
          }
        />
        <div className="md:mx-32 mx-6 mt-4">
          <Breadcrumbs />
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-center mx-2">
        {currentListings.map((listing) => {
          // Check if Images property is defined before accessing it
          if (!listing.Image) {
            console.error(
              `Listing with ID ${listing._id} is missing Images property.`
            );
            return null;
          }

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
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        paginate={paginate}
      />
    </div>
  );
};

export default REPostsForSell;
