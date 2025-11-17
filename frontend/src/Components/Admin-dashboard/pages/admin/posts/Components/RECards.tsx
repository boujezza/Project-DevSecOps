// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import useFavorites from "../../../../../../Hooks/useFavorites";
// import { REPostDetails } from "../../../../../../Types/postsDataTypes";
// import "react-responsive-carousel/lib/styles/carousel.min.css";

// import FilterButton from "./FilterButton";
// import PostCard from "../../../../Components/Card/PostCard";
// import REpost from "../../../../../Common/postforAdmin/REpost";
// import Pagination from "../../../../../Pagination/Pagination";
// import { axiosPrivate } from "../../../../../../api/auth";

// interface RECardsProps {
//   filters: {
//     action: string;
//   };
// }

// const RECards: React.FC<RECardsProps> = ({ filters }) => {
//   const [listings, setListings] = useState<REPostDetails[]>([]);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [postsPerPage] = useState(4);
//   const navigate = useNavigate();
//   const [error, setError] = useState<string | null>(null);
//   const [selectedAction, setSelectedAction] = useState<string>("all");

//   useEffect(() => {
//     const fetchListings = async () => {
//       try {
//         const { action } = filters;

//         const response = await axiosPrivate.get(
//           "http://localhost:3000/api/v1/posts/all",
//           {
//             params: {
//               category: "realEstate",
//               action: selectedAction !== "all" ? selectedAction : undefined,

//               // isApproved: true,
//             },
//           }
//         );
//         console.log(response)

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
//   }, [filters.action]);

//   const handleCardClick = (_id: string): void => {
//     navigate(`/real-estate/listing/${_id}`);
//   };

//   const paginate = (pageNumber: number) => setCurrentPage(pageNumber);

//   if (error) {
//     return <div>Error fetching listings: {error}</div>;
//   }

//   const totalPages = Math.ceil(listings.length / postsPerPage);

//   // Get current posts
//   const indexOfLastPost = currentPage * postsPerPage;
//   const indexOfFirstPost = indexOfLastPost - postsPerPage;
//   const currentListings = listings.slice(indexOfFirstPost, indexOfLastPost);

//   return (
//     <div>
//       <div className="flex justify-center mb-4">
//         <FilterButton
//           label="All"
//           isActive={selectedAction === "all"}
//           onClick={() => setSelectedAction("all")}
//         />
//         <FilterButton
//           label="Sell"
//           isActive={selectedAction === "sell"}
//           onClick={() => setSelectedAction("sell")}
//         />
//         <FilterButton
//           label="Rent"
//           isActive={selectedAction === "rent"}
//           onClick={() => setSelectedAction("rent")}
//         />
//       </div>
//       <div className="flex flex-wrap items-center justify-center">
//         {currentListings.map((listing) => (
//           <REpost
//             key={listing._id}
//             images={listing.images}
//             action={listing.action}
//             address={listing.address}
//             subCategory={listing.subCategory}
//             FullName={listing.FullName}
//             SalePrice={listing.SalePrice}
//             RentPrice={listing.RentPrice}
//             onCardClick={() => console.log(`Card clicked: ${listing._id}`)}
//             showEditButton={false}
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

// export default RECards;

import React, { useEffect, useState } from "react";
import { REPostDetails } from "../../../../../../Types/postsDataTypes";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import Pagination from "../../../../../Pagination/Pagination";
import REpost from "../../../../../Common/postforAdmin/REpost";
import { axiosPrivate } from "../../../../../../api/auth";
import RealEstateModal from "../../manageAds/Components/RealEstateModal";
import BASE_URL from "../../../../../../config";
interface RECardsProps {
  filters: {
    action: string;
  };
}

const RECards: React.FC<RECardsProps> = ({ filters }) => {
  const [listings, setListings] = useState<REPostDetails[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [postsPerPage] = useState(6);
  const [error, setError] = useState<string | null>(null);
  const [filteredAction, setFilteredAction] = useState<string | null>(
    filters.action
  );
  const [selectedPost, setSelectedPost] = useState<REPostDetails | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  useEffect(() => {
    const fetchListings = async () => {
      try {
        const response = await axiosPrivate.get(
          `${BASE_URL}/posts/all`,
          {
            params: {
              category: "realEstate",
              isApproved: true,
            },
          }
        );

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
  }, []);

  useEffect(() => {
    setFilteredAction(filters.action);
  }, [filters.action]);

  const paginate = (pageNumber: number) => setCurrentPage(pageNumber);

  if (error) {
    return <div>Error fetching listings: {error}</div>;
  }

   const filterListings = (listings: REPostDetails[]) => {
     if (filteredAction) {
       return listings.filter((listing) => listing.action === filteredAction);
     }
     return listings;
   };

  const filteredListings = filterListings(listings);
  const totalPages = Math.ceil(filteredListings.length / postsPerPage);

  // Get current posts
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentListings = filteredListings.slice(
    indexOfFirstPost,
    indexOfLastPost
  );

  const handleCardClick = (post: REPostDetails) => {
    setSelectedPost(post);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedPost(null);
  };

  return (
    <div>
      <div className="px-4 flex flex-row-reverse">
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
        <button
          className={`mr-4 pb-2 ${!filteredAction ? "underline" : ""}`}
          onClick={() => setFilteredAction(null)}
        >
          All
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-center">
        {currentListings.map((listing) => (
          <REpost
            key={listing._id}
            Image={listing.Image}
            action={listing.action}
            Address={listing.Address}
            subCategory={listing.subCategory}
            FullName={listing.FullName}
            SalePrice={listing.SalePrice}
            RentPrice={listing.RentPrice}
            showEditButton={false}
            onCardClick={() => handleCardClick(listing)}
          />
        ))}
      </div>
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        paginate={paginate}
      />
      {selectedPost && (
        <RealEstateModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          postDetails={selectedPost}
        />
      )}
    </div>
  );
};

export default RECards;







