import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { REPostDetails } from "../../../Types/postsDataTypes";
import { useBreadcrumbs } from "../../../Context/BreadCrumbsContext";
import useFavorites from "../../../Hooks/useFavorites";
import PostCard from "../Components/PostCard";
import Pagination from "../../Pagination/Pagination";
import BASE_URL from "../../../config";
import Breadcrumbs from "../../Util/Breadcrumbs";
import RealEstateFilter from "../../Filter/RealEstateFilter";
import "react-responsive-carousel/lib/styles/carousel.min.css";

interface QueryParams {
  category: string;
  action: string;
  isApproved: boolean;
  address?: {
    city: string;
    street: string;
    postal_code: string;
  };
  minSpace?: number;
  maxSpace?: number;
  minPrice?: number;
  maxPrice?: number;
  subCategory?: string;
  
}

const REPostsForRent: React.FC = () => {
  const [listings, setListings] = useState<REPostDetails[]>([]);
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);
  const [favorites, setFavorites] = useState<{ [key: string]: boolean }>({});
  const { toggleFavorite } = useFavorites();
  const [filters, setFilters] = useState({
    address: {
      City: "",
      Street: "",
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
      { path: "/real-estate/posts-for-rent", label: "Posts For Rent" },
    ]);
  }, [setBreadcrumbs]);

useEffect(() => {
  console.log("Filters before API call:", filters);

 const fetchListings = async () => {
   try {
     const {
       address: { City },
       subCategory,
       minSpace,
       maxSpace,
       minPrice,
       maxPrice,
     } = filters;

     const params: QueryParams = {
       category: "realEstate",
       action: "rent",
       isApproved: true,

     };

      if (City) params.address!.city = City;     
      if (subCategory) params.subCategory = subCategory;

     // Add filters for min and max space
     if (minSpace) params.minSpace = parseInt(minSpace, 10);
     if (maxSpace) params.maxSpace = parseInt(maxSpace, 10);

     // Add filters for min and max price
     if (minPrice) params.minPrice = parseInt(minPrice, 10);
     if (maxPrice) params.maxPrice = parseInt(maxPrice, 10);

     console.log("Sending API request with params:", params);

     const response = await axios.get(
       `${BASE_URL}/api/v1/posts/all`,
       { params }
     );
     console.log("Get Post for rent Response:", response.data);

     if (
       response.data &&
       response.data.data &&
       response.data.data.docs &&
       Array.isArray(response.data.data.docs)
     ) {
       const filteredListings = response.data.data.docs.filter(
         (listing: REPostDetails) =>
           (!City || listing.Address.city === City) &&
           (!subCategory || listing.subCategory === subCategory) &&
           (!minSpace || listing.Space >= parseInt(minSpace, 10)) &&
           (!maxSpace || listing.Space <= parseInt(maxSpace, 10)) &&
           (!minPrice || listing.RentPrice >= parseInt(minPrice, 10)) &&
           (!maxPrice || listing.RentPrice <= parseInt(maxPrice, 10))
       );
       setListings(filteredListings);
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
    navigate(`/real-estate/listing/${_id}`);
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
    <div className="mx-2 pt-24 text-center">
      <div className="pb-10">
        <h1 className="text-2xl font-semibold text-black pb-6">
        Explorez votre prochain domicile
        </h1>
        <p className="pb-8">
        Trouvez la propriété de location parfaite adaptée à vos besoins.
        </p>
        {/* <RealEstateFilter
          filters={filters}
          onChange={(field, value) =>
            setFilters({ ...filters, [field]: value })
          }
        /> */}
        <div className="md:mx-32 mx-6 mt-4">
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

export default REPostsForRent;
