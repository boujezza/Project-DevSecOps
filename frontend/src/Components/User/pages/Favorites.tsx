// import React, { useState, useEffect } from "react";
// import { axiosPrivate } from "../../../api/auth";
// import PostCard from "../../Posts/Components/PostCard";
// import useFavorites from "../../../Hooks/useFavorites";
// import { useNavigate } from "react-router-dom";
// import Pagination from "../../Pagination/Pagination";


// interface Address {
//   City: string;
//   Street: string;
// }

// interface Images {
//   path: string[];
//   primaryImage: string;
// }

// interface Listing {
//   _id: string;
//   images: Images;
//   action: string;
//   address: Address;
//   subCategory: string;
//   FullName: string;
//   RentPrice?: number;
//   SalePrice?: number;
//   rentDuration?: string;
//   TruckType?: string;
//   OtherType?: string;
//   MotoSubType?: string;
//   category: string;
// }

// const Favorites = () => {
//   const [favoriteListings, setFavoriteListings] = useState<Listing[]>([]);
//   const [favorites, setFavorites] = useState<{ [key: string]: boolean }>({});
//   const [filteredCategory, setFilteredCategory] = useState<string | null>(null);
//   const [filteredAction, setFilteredAction] = useState<string | null>(null);
//   const { toggleFavorite } = useFavorites();
//   const navigate = useNavigate();
//   const [currentPage, setCurrentPage] = useState(1);
//   const [postsPerPage] = useState(6);

//   useEffect(() => {
//     const fetchFavorites = async () => {
//       try {
//         const response = await axiosPrivate.get(
//           "http://localhost:3000/api/v1/favorite/myfavoris"
//         );

//         console.log("favorite for user", response);
//         if (response.data && Array.isArray(response.data.data.postId)) {
//           setFavoriteListings(response.data.data.postId);
//           const favoritesMap = response.data.data.postId.reduce(
//             (acc: any, listing: Listing) => ({ ...acc, [listing._id]: true }),
//             {}
//           );
//           setFavorites(favoritesMap);
//         } else {
//           console.error(
//             "Favorite listings data is not an array:",
//             response.data
//           );
//         }
//       } catch (error) {
//         console.error("Failed to fetch favorite listings", error);
//       }
//     };

//     fetchFavorites();
//   }, []);

//   const handleCardClick = (postId: string, category: string) => {
//     if (category === "realEstate") {
//       navigate(`/real-estate/listing/${postId}`);
//     } else if (category === "vehicle") {
//       navigate(`/vehicle/listing/${postId}`);
//     }
//   };

//   const handleToggleFavorite = async (
//     event: React.MouseEvent<HTMLButtonElement>,
//     id: string
//   ) => {
//     const response = await toggleFavorite(event, id, favorites, setFavorites);
//     console.log("toggle fav response:", response);
//     setFavoriteListings((prevListings) =>
//       prevListings.filter((listing) => listing._id !== id)
//     );
//   };

//   const filterListings = () => {
//     let filteredListings = favoriteListings;
//     if (filteredCategory) {
//       filteredListings = filteredListings.filter(
//         (listing) => listing.category === filteredCategory
//       );
//     }
//     if (filteredAction) {
//       filteredListings = filteredListings.filter(
//         (listing) => listing.action === filteredAction
//       );
//     }
//     return filteredListings;
//   };

  

//   return (
//     <div className="pb-4">
//       <div className="">
//         <h1 className="text-2xl text-center font-semibold text-black pb-6">
//           Welcome! Explore Your Favorite Listings
//         </h1>
//         <p className="pb-8 text-center">
//           Find the perfect properties tailored to your needs.
//         </p>
//         <div className="flex justify-center justify-between mb-4">
//           <div className="px-4">
//             <button
//               className={`mr-4 pb-2 ${
//                 !filteredCategory && !filteredAction ? "underline" : ""
//               }`}
//               onClick={() => {
//                 setFilteredCategory(null);
//                 setFilteredAction(null);
//               }}
//             >
//               All
//             </button>
//             <button
//               className={`mr-4 pb-2 ${
//                 filteredCategory === "realEstate" ? "underline" : ""
//               }`}
//               onClick={() => setFilteredCategory("realEstate")}
//             >
//               Real Estate
//             </button>
//             <button
//               className={`mr-4 pb-2 ${
//                 filteredCategory === "vehicle" ? "underline" : ""
//               }`}
//               onClick={() => setFilteredCategory("vehicle")}
//             >
//               Vehicle
//             </button>
//           </div>
//           <div className="px-4">
//             <button
//               className={`mr-4 pb-2 ${!filteredAction ? "underline" : ""}`}
//               onClick={() => setFilteredAction(null)}
//             >
//               All
//             </button>
//             <button
//               className={`mr-4 pb-2 ${
//                 filteredAction === "rent" ? "underline" : ""
//               }`}
//               onClick={() => setFilteredAction("rent")}
//             >
//               Rent
//             </button>
//             <button
//               className={`mr-4 pb-2 ${
//                 filteredAction === "sell" ? "underline" : ""
//               }`}
//               onClick={() => setFilteredAction("sell")}
//             >
//               Sell
//             </button>
//           </div>
//         </div>
//         <div className="flex flex-wrap justify-center">
//           {filterListings().length === 0 ? (
//             <div className="text-center">
//               <h2 className="text-2xl font-semibold">No Favorite Posts Yet</h2>
//               <p className="text-gray-500 mt-2">
//                 Start adding some favorite posts to see them here!
//               </p>
//             </div>
//           ) : (
//             filterListings().map((listing) => (
//               <PostCard
//                 key={listing._id}
//                 images={{
//                   path: listing.images.path,
//                   primaryImage: listing.images.primaryImage,
//                 }}
//                 action={listing.action}
//                 address={listing.address}
//                 subCategory={listing.subCategory}
//                 TruckType={
//                   listing.subCategory === "Truck"
//                     ? listing.TruckType
//                     : undefined
//                 }
//                 OtherType={
//                   listing.subCategory === "Other"
//                     ? listing.OtherType
//                     : undefined
//                 }
//                 MotoSubType={
//                   listing.subCategory === "Motos"
//                     ? listing.MotoSubType
//                     : undefined
//                 }
//                 FullName={listing.FullName}
//                 rentDuration={listing.rentDuration}
//                 price={
//                   listing.action === "rent"
//                     ? listing.RentPrice || 0
//                     : listing.SalePrice || 0
//                 }
//                 postId={listing._id}
//                 isFavorite={favorites[listing._id]}
//                 onToggleFavorite={(event) =>
//                   handleToggleFavorite(event, listing._id)
//                 }
//                 onCardClick={() =>
//                   handleCardClick(listing._id, listing.category)
//                 }
//                 showFavoriteButton={true}
//               />
//             ))
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Favorites;


import React, { useState, useEffect } from "react";
import { fetchFavoriteListings } from "../../services/User/UserService";
import PostCard from "../../Posts/Components/PostCard";
import useFavorites from "../../../Hooks/useFavorites";
import { useNavigate } from "react-router-dom";
import Pagination from "../../Pagination/Pagination";

interface Address {
  city: string;
  street: string;
  postal_code: number;
}

interface Image {
  path: string[];
  primaryImage: string;
}

interface Listing {
  _id: string;
  Image: Image;
  action: string;
  Address: Address;
  subCategory: string;
  FullName: string;
  RentPrice?: number;
  SalePrice?: number;
  rentDuration?: string;
  TruckType?: string;
  OtherType?: string;
  MotoSubType?: string;
  category: string;
}

const Favorites = () => {
  const [favoriteListings, setFavoriteListings] = useState<Listing[]>([]);
  const [favorites, setFavorites] = useState<{ [key: string]: boolean }>({});
  const [filteredCategory, setFilteredCategory] = useState<string | null>(null);
  const [filteredAction, setFilteredAction] = useState<string | null>(null);
  const { toggleFavorite } = useFavorites();
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const [postsPerPage] = useState(6);

  useEffect(() => {
    const fetchFavorites = async () => {
      try {
        const data = await fetchFavoriteListings();
        if (data && Array.isArray(data.data.postId)) {
          setFavoriteListings(data.data.postId);
          const favoritesMap = data.data.postId.reduce(
            (acc: any, listing: Listing) => ({ ...acc, [listing._id]: true }),
            {}
          );
          setFavorites(favoritesMap);
        } else {
          console.error("Favorite listings data is not an array:", data);
        }
      } catch (error) {
        console.error("Failed to fetch favorite listings", error);
      }
    };

    fetchFavorites();
  }, []);

  const handleCardClick = (postId: string, category: string) => {
    if (category === "realEstate") {
      navigate(`/real-estate/listing/${postId}`);
    } else if (category === "vehicle") {
      navigate(`/vehicle/listing/${postId}`);
    }
  };

  const handleToggleFavorite = async (
    event: React.MouseEvent<HTMLButtonElement>,
    id: string
  ) => {
    const response = await toggleFavorite(event, id, favorites, setFavorites);
    console.log("toggle fav response:", response);
    setFavoriteListings((prevListings) =>
      prevListings.filter((listing) => listing._id !== id)
    );
  };

  const filterListings = () => {
    let filteredListings = favoriteListings;
    if (filteredCategory) {
      filteredListings = filteredListings.filter(
        (listing) => listing.category === filteredCategory
      );
    }
    if (filteredAction) {
      filteredListings = filteredListings.filter(
        (listing) => listing.action === filteredAction
      );
    }
    return filteredListings;
  };

  const paginate = (pageNumber: number) => setCurrentPage(pageNumber);

  const filteredListings = filterListings();
  const totalPages = Math.ceil(filteredListings.length / postsPerPage);

  // Get current posts
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentListings = filteredListings.slice(
    indexOfFirstPost,
    indexOfLastPost
  );

  return (
    <div className="pb-4">
      <div className="">
        <h1 className="text-2xl text-center font-semibold text-black pb-6">
          Welcome! Explore Your Favorite Listings
        </h1>
        <p className="pb-8 text-center">
          Find the perfect properties tailored to your needs.
        </p>
        <div className="flex justify-center justify-between mb-4">
          <div className="px-4">
            <button
              className={`mr-4 pb-2 ${
                !filteredCategory && !filteredAction ? "underline" : ""
              }`}
              onClick={() => {
                setFilteredCategory(null);
                setFilteredAction(null);
              }}
            >
              All
            </button>
            <button
              className={`mr-4 pb-2 ${
                filteredCategory === "realEstate" ? "underline" : ""
              }`}
              onClick={() => setFilteredCategory("realEstate")}
            >
              Real Estate
            </button>
            <button
              className={`mr-4 pb-2 ${
                filteredCategory === "vehicle" ? "underline" : ""
              }`}
              onClick={() => setFilteredCategory("vehicle")}
            >
              Vehicle
            </button>
          </div>
          <div className="px-4">
            <button
              className={`mr-4 pb-2 ${!filteredAction ? "underline" : ""}`}
              onClick={() => setFilteredAction(null)}
            >
              All
            </button>
            <button
              className={`mr-4 pb-2 ${
                filteredAction === "rent" ? "underline" : ""
              }`}
              onClick={() => setFilteredAction("rent")}
            >
              Rent
            </button>
            <button
              className={`mr-4 pb-2 ${
                filteredAction === "sell" ? "underline" : ""
              }`}
              onClick={() => setFilteredAction("sell")}
            >
              Sell
            </button>
          </div>
        </div>
        <div className="flex flex-wrap justify-center">
          {filteredListings.length === 0 ? (
            <div className="text-center">
              <h2 className="text-2xl font-semibold">No Favorite Posts Yet</h2>
              <p className="text-gray-500 mt-2">
                Start adding some favorite posts to see them here!
              </p>
            </div>
          ) : (
            currentListings.map((listing) => (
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
                  listing.subCategory === "Truck"
                    ? listing.TruckType
                    : undefined
                }
                OtherType={
                  listing.subCategory === "Other"
                    ? listing.OtherType
                    : undefined
                }
                MotoSubType={
                  listing.subCategory === "Motos"
                    ? listing.MotoSubType
                    : undefined
                }
                FullName={listing.FullName}
                rentDuration={listing.rentDuration}
                price={
                  listing.action === "rent"
                    ? listing.RentPrice || 0
                    : listing.SalePrice || 0
                }
                postId={listing._id}
                isFavorite={favorites[listing._id]}
                onToggleFavorite={(event) =>
                  handleToggleFavorite(event, listing._id)
                }
                onCardClick={() =>
                  handleCardClick(listing._id, listing.category)
                }
                showFavoriteButton={true}
              />
            ))
          )}
        </div>
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          paginate={paginate}
        />
      </div>
    </div>
  );
};

export default Favorites;
