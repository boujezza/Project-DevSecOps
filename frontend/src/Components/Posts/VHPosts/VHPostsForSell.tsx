// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// import { VHPostDetails } from "../../../Types/postsDataTypes";
// import useFavorites from "../../../Hooks/useFavorites";
// import VHPostCard from "../Components/VHPostCard";
// import PostCard from "../Components/PostCard";
// import Pagination from "../../Pagination/Pagination";

// import VehicleFilter from "../../Filter/VehicleFilter";
// import { useBreadcrumbs } from "../../../Context/BreadCrumbsContext";
// import Breadcrumbs from "../../Util/Breadcrumbs";
// import "react-responsive-carousel/lib/styles/carousel.min.css";

// interface QueryParams {
//   category: string;
//   action: string;
//   // isApproved: string;

//   City?: string;
//   subCategory?: string;
//   Brand?: string;
//   Fuel?: string;
//   Color?: string;
// }

// const VHPostsForSell: React.FC = () => {
//   const [listings, setListings] = useState<VHPostDetails[]>([]);
//   const navigate = useNavigate();
//   const [error, setError] = useState<string | null>(null);
//   const [favorites, setFavorites] = useState<{ [key: string]: boolean }>({});

//   const { toggleFavorite, fetchFavorites } = useFavorites();

//    const [filters, setFilters] = useState({
//      City: "",
//      subCategory: "",
//      Brand: "",
//      Fuel: "",
//      Color: "",
//    });

//   const { setBreadcrumbs } = useBreadcrumbs();
//   const [currentPage, setCurrentPage] = useState(1);
//   const [postsPerPage] = useState(8);

//   useEffect(() => {
//     setBreadcrumbs([
//       { path: "/", label: "Home" },
//       { path: "/vehicle-home", label: "Vehicle Home" },
//       { path: "/vehicle/posts-for-sell", label: "Posts For Sell" },
//     ]);
//   }, [setBreadcrumbs]);

//   useEffect(() => {
//     const fetchListings = async () => {
//       try {
//         const { subCategory, City, Brand, Fuel, Color } = filters;

//         const params: QueryParams = {
//           category: "vehicle",
//           action: "sell",
//           // isApproved: "true",
//         };

//         if (City) params.City = City;
//         if (subCategory) params.subCategory = subCategory;
//         if (Brand) params.Brand = Brand;
//         if (Fuel) params.Fuel = Fuel;
//         if (Color) params.Color = Color;

//         console.log("Sending API request with params:", params);

//         const response = await axios.get(
//           "http://localhost:3000/api/v1/posts/all",
//           { params }
//         );
//         console.log("API Response:", response.data);

//         if (
//           response.data &&
//           response.data.data &&
//           response.data.data.docs &&
//           Array.isArray(response.data.data.docs)
//         ) {
//           setListings(response.data.data.docs);
//         } else {
//           throw new Error("Data received is not formatted correctly");
//         }
//       } catch (err) {
//         const error = err as Error;
//         setError(error.message);
//         console.error("Failed to fetch listings:", error.message);
//       }
//     };

//     fetchListings();
//     fetchFavorites(setFavorites);
//   }, [filters, fetchFavorites]);

//   const handleToggleFavorite = (
//     event: React.MouseEvent<HTMLButtonElement, MouseEvent>,
//     id: string
//   ) => {
//     event.stopPropagation(); // Prevent navigation when clicking on the favorite button
//     toggleFavorite(event, id, favorites, setFavorites);
//   };

//   const handleCardClick = (_id: string): void => {
//     navigate(`/vehicle/listing/${_id}`);
//   };

//   const paginate = (pageNumber: number) => setCurrentPage(pageNumber);

//   if (error) {
//     return <div>Error fetching listings: {error}</div>;
//   }

//   const totalPages = Math.ceil(listings.length / postsPerPage);
//   const indexOfLastPost = currentPage * postsPerPage;
//   const indexOfFirstPost = indexOfLastPost - postsPerPage;
//   const currentListings = listings.slice(indexOfFirstPost, indexOfLastPost);

//   return (
//     <div className="pt-24 text-center">
//       <div className="pb-10">
//         <h1 className="text-2xl font-semibold text-black pb-6">
//           Steer Your Way Forward
//         </h1>
//         <p className="pb-8">
//           Explore top-quality vehicles to find your perfect drive.
//         </p>
//         <VehicleFilter
//           filters={filters}
//           onChange={(field, value) =>
//             setFilters({ ...filters, [field]: value })
//           }
//         />
//         <div className="md:mx-32 mx-14 mt-4">
//           <Breadcrumbs />
//         </div>
//       </div>
//       <div className="flex flex-wrap items-center justify-center">
//         {currentListings.map((listing) => (
//           <PostCard
//             key={listing._id}
//             images={{
//               path: listing.images.path,
//               primaryImage: listing.images.primaryImage,
//             }}
//             action={listing.action}
//             address={listing.address}
//             subCategory={listing.subCategory}
//             TruckType={
//               listing.subCategory === "Truck" ? listing.TruckType : undefined
//             }
//             OtherType={
//               listing.subCategory === "Other" ? listing.OtherType : undefined
//             }
//             MotoSubType={
//               listing.subCategory === "Motos" ? listing.MotoSubType : undefined
//             }
//             FullName={listing.FullName}
//             price={
//               listing.action === "rent"
//                 ? listing.RentPrice || 0
//                 : listing.SalePrice || 0
//             }
//             postId={listing._id}
//             isFavorite={!!favorites[listing._id]}
//             onToggleFavorite={(event) =>
//               handleToggleFavorite(event, listing._id)
//             }
//             onCardClick={() => handleCardClick(listing._id)}
//           />
//         ))}
//       </div>
//       <Pagination
//         currentPage={currentPage}
//         totalPages={totalPages}
//         paginate={paginate}
//       />
//     </div>
//   );
// };


// export default VHPostsForSell;

import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { VHPostDetails } from "../../../Types/postsDataTypes";
import useFavorites from "../../../Hooks/useFavorites";
import PostCard from "../Components/PostCard";
import Pagination from "../../Pagination/Pagination";
import VehicleFilter from "../../Filter/VehicleFilter";
import { useBreadcrumbs } from "../../../Context/BreadCrumbsContext";
import Breadcrumbs from "../../Util/Breadcrumbs";
import BASE_URL from "../../../config";

interface QueryParams {
  category: string;
  action: string;
  isApproved: boolean;

  subCategory?: string;
  Brand?: string;
  Fuel?: string;
  Color?: string;
  City?: string;
  minPrice?: string;
  maxPrice?: string;
}

const VHPostsForSell: React.FC = () => {
  const [listings, setListings] = useState<VHPostDetails[]>([]);
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);
  const [favorites, setFavorites] = useState<{ [key: string]: boolean }>({});

  const { toggleFavorite, fetchFavorites } = useFavorites();

  const [filters, setFilters] = useState({
    subCategory: "",
    Brand: "",
    Fuel: "",
    Color: "",
    City: "",
    minPrice: "",
    maxPrice: "",
  });

  const { setBreadcrumbs } = useBreadcrumbs();
  const [currentPage, setCurrentPage] = useState(1);
  const [postsPerPage] = useState(8);

  useEffect(() => {
    setBreadcrumbs([
      { path: "/", label: "Home" },
      { path: "/vehicle-home", label: "Vehicle Home" },
      { path: "/vehicle/posts-for-sell", label: "Posts For Sell" },
    ]);
  }, [setBreadcrumbs]);

  useEffect(() => {
    const fetchListings = async () => {
      try {
        const { subCategory, City, Brand, Fuel, Color, minPrice, maxPrice } =
          filters;

        const params: QueryParams = {
          category: "vehicle",
          action: "sell",
          isApproved: true,
        };

        if (subCategory) params.subCategory = subCategory;
        if (Brand) params.Brand = Brand;
        if (Fuel) params.Fuel = Fuel;
        if (Color) params.Color = Color;
        if (City) params.City = City;
        if (minPrice) params.minPrice = minPrice;
        if (maxPrice) params.maxPrice = maxPrice;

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
    event.stopPropagation(); // Prevent navigation when clicking on the favorite button
    toggleFavorite(event, id, favorites, setFavorites);
  };

  const handleCardClick = (id: string): void => {
    navigate(`/vehicle/listing/${id}`);
  };

  const paginate = (pageNumber: number) => setCurrentPage(pageNumber);

  if (error) {
    return <div>Error fetching listings: {error}</div>;
  }

  const totalPages = Math.ceil(listings.length / postsPerPage);
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;

  const filteredListings = listings.filter((listing) => {
    const price =
      listing.action === "rent" ? listing.RentPrice : listing.SalePrice;
    const min = filters.minPrice ? parseFloat(filters.minPrice) : 0;
    const max = filters.maxPrice ? parseFloat(filters.maxPrice) : Infinity;
    return price >= min && price <= max;
  });

  const currentListings = filteredListings.slice(
    indexOfFirstPost,
    indexOfLastPost
  );

  return (
    <div className="pt-24 text-center">
      <div className="pb-10">
        <h1 className="text-2xl font-semibold text-black pb-6">
          Steer Your Way Forward
        </h1>
        <p className="pb-8">
          Explore top-quality vehicles to find your perfect drive.
        </p>
        <VehicleFilter
          filters={filters}
          onChange={(field, value) =>
            setFilters({ ...filters, [field]: value })
          }
        />
        <div className="md:mx-32 mx-14 mt-4">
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

export default VHPostsForSell;


