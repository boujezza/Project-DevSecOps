import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {PostDetails, VHPostDetails, REPostDetails} from "../../../../../Types/postsDataTypes";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import PostCard from "../../../Components/Card/PostCard";
import { useNotifications } from "../../../../../Context/chat/NotificationContext";
import Pagination from "../../../../Pagination/Pagination"
import VehicleModal from "./Components/VehicleModal";
import RealEstateModal from "./Components/RealEstateModal";

import {
  getListings,
  approveListing,
  RejectPost,
} from "../../../../services/Post/AdminListingService";

const ManageAds: React.FC = () => {
  const [listings, setListings] = useState<PostDetails[]>([]);
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);
  const { createNotification } = useNotifications();
  const [currentPage, setCurrentPage] = useState(1);
  const [postsPerPage] = useState(8);

  const [filters, setFilters] = useState({
    category: "",
    action: "",
    isApproved: false,
  });

   const [showVehicleModal, setShowVehicleModal] = useState(false);
   const [showRealEstateModal, setShowRealEstateModal] = useState(false);
   const [selectedPost, setSelectedPost] = useState<PostDetails | null>(null);

  useEffect(() => {
    const fetchListings = async () => {
      try {
        const { category, action, isApproved } = filters;
        const params = {
          ...(category && { category }),
          ...(action && { action }),
          isApproved,
        };

        console.log("Sending API request with params:", params);

        const data = await getListings(params);
        setListings(data);
      } catch (err) {
        const error = err as Error;
        setError(error.message);
        console.error("Failed to fetch listings:", error.message);
      }
    };

    fetchListings();
  }, [filters]);

 const handleCardClick = (post: PostDetails): void => {
   console.log("Edit clicked", post);
   setSelectedPost(post);
   if (post.category === "vehicle") {
     setShowVehicleModal(true);
   } else if (post.category === "realEstate") {
     setShowRealEstateModal(true);
   }

   console.log("selectedPost:", post);
   console.log("isREModalOpen:", showRealEstateModal);
   console.log("isVHModalOpen:", showVehicleModal);
 };

  const handleReject = async (id: string) => {
    try {
      const response = await RejectPost(id);

      console.log("Reject Post", response)
      // Send notification to the owner
      const notificationData = {
        type: "YOUR_POST_STATE",
        message: "Your post has been disapproved.",
        isRead: false,
        postId: id,
      };
      const notifResponse = await createNotification(notificationData);
      console.log("Notification sent to the owner:", notifResponse);

      // If successful response and notification, update the listings state to remove the deleted post
      const updatedListings = listings.filter((listing) => listing._id !== id);
      setListings(updatedListings);
    } catch (error) {
      console.error("Failed to delete listing:", error);
    }
  };

   const handleApprove = async (id: string) => {
     try {
       console.log("post id to approve:", id);
       const response = await approveListing(id);
       console.log("Approval Response:", response);

       const notificationData = {
         type: "YOUR_POST_STATE",
         message: "Your post has been approved!",
         isRead: false,
         postId: id,
       };
       console.log("Notification data:", notificationData);
       const notifResponse = await createNotification(notificationData);
       console.log("creation notif pour user from admin:", notifResponse);

       // Update local state to remove the approved post
       const updatedListings = listings.filter((listing) => listing._id !== id);
       setListings(updatedListings);
     } catch (error) {
       console.error("Failed to approve listing:", error);
     }
   };

  const handleFilterChange = (category: string) => {
    setFilters({ ...filters, category });
  };

  const handleShowAll = () => {
    setFilters({ ...filters, category: "" });
  };

  const paginate = (pageNumber: number) => setCurrentPage(pageNumber);


  if (error) {
    return (
      <div className="md:ml-8 px-4 pt-24 text-center">
        <h1 className="text-3xl font-bold mb-4">Manage Ads</h1>
        <p className="text-gray-600 text-lg mb-8">
          Welcome to the admin dashboard for managing posts.
        </p>
        <div
          className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative"
          role="alert"
        >
          <strong className="font-bold">Error:</strong>
          <span className="block sm:inline">
            {" "}
            Error fetching listings: {error}
          </span>
        </div>
      </div>
    );
  }

  const totalPages = Math.ceil(listings.length / postsPerPage);
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentListings = listings.slice(indexOfFirstPost, indexOfLastPost);

  return (
    <div className="md:ml-8 px-4 pt-10 text-center">
      <h1 className="text-3xl font-bold mb-4">Manage Ads</h1>
      <p className="text-gray-600 text-lg mb-8">
        Welcome to the admin dashboard for managing posts.
      </p>

      <div className="flex flex-row gap-x-4 px-4 flex-row-reverse text-black text-md">
        <button
          className={`${
            filters.category === "realEstate" && "underline"
          } text-gray-800 hover:text-gray-900 transition duration-300 ease-in-out`}
          onClick={() => handleFilterChange("realEstate")}
        >
          Real Estate
        </button>
        <button
          className={`${
            filters.category === "vehicle" && "underline"
          } text-gray-800 hover:text-gray-900 transition duration-300 ease-in-out`}
          onClick={() => handleFilterChange("vehicle")}
        >
          Vehicle
        </button>

        <button
          className={`${
            filters.category === "" && "underline"
          } text-gray-800 hover:text-gray-900 transition duration-300 ease-in-out`}
          onClick={handleShowAll}
        >
          All
        </button>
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
            price={
              listing.action === "rent"
                ? listing.RentPrice || 0
                : listing.SalePrice || 0
            }
            // rentDuration={listing.rentDuration || ""}
            onCardClick={() => handleCardClick(listing)}
            onApprove={() => handleApprove(listing._id)}
            onDelete={() => handleReject(listing._id)}
          />
        ))}
      </div>
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        paginate={paginate}
      />

      {/* Vehicle Modal */}
      {showVehicleModal && selectedPost?.category === "vehicle" && (
        <VehicleModal
          isOpen={showVehicleModal}
          postDetails={selectedPost as VHPostDetails}
          onClose={() => setShowVehicleModal(false)}
        />
      )}

      {/* Real Estate Modal */}
      {showRealEstateModal && selectedPost?.category === "realEstate" && (
        <RealEstateModal
          isOpen={showRealEstateModal}
          postDetails={selectedPost as REPostDetails}
          onClose={() => setShowRealEstateModal(false)}
        />
      )}
    </div>
  );
};

export default ManageAds;
