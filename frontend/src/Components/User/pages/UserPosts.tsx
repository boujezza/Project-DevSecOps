import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { axiosPrivate } from "../../../api/auth";
import PostCard from "../../Posts/Components/PostCard";
import EditREModal from "../../Modals/Post/EditREModal";
import EditVHModal from "../../Modals/Post/EditVHModal";
import {
  REPostDetails,
  VHPostDetails,
  PostDetails,
} from "../../../Types/postsDataTypes";
import {
  fetchUserPosts,
  deletePost,
} from "../../services/User/Post/UserPostService";
import BASE_URL from "../../../config";

const UserPosts = () => {
  const [userPosts, setUserPosts] = useState<PostDetails[]>([]);
  const [selectedPost, setSelectedPost] = useState<PostDetails | null>(null);
  const [isREModalOpen, setIsREModalOpen] = useState(false);
  const [isVHModalOpen, setIsVHModalOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPostsUser = async () => {
      try {
        const posts = await fetchUserPosts();
        console.log("user posts:", posts);
        setUserPosts(posts);
      } catch (error) {
        console.error("Failed to fetch user posts", error);
      }
    };

    fetchPostsUser();
  }, []);

  const handleEditClick = (post: PostDetails) => {
    console.log("Edit clicked", post);
    setSelectedPost(post);
    if (post.category === "realEstate") {
      setIsREModalOpen(true);
    } else if (post.category === "vehicle") {
      setIsVHModalOpen(true);
    }
    console.log("selectedPost:", post);
    console.log("isREModalOpen:", isREModalOpen);
    console.log("isVHModalOpen:", isVHModalOpen);
  };

  const handleModalClose = () => {
    setIsREModalOpen(false);
    setIsVHModalOpen(false);
    setSelectedPost(null);
  };

  const handleSaveChanges = async (updatedPost: PostDetails) => {
    console.log("date to modif:", updatedPost)
    try {
      const response = await axiosPrivate.patch(
        `${BASE_URL}/api/v1/posts/${updatedPost._id}`,
        updatedPost
      );
      console.log("save modification post :", response);
      setUserPosts((prevPosts) =>
        prevPosts.map((post) =>
          post._id === updatedPost._id ? updatedPost : post
        )
      );
      alert(
        "Your changes have been saved. The post will be reviewed by the admin before it is approved."
      );

      handleModalClose();
          
    } catch (error) {
      console.error("Failed to save changes", error);
    }
  };

  const handleDelete = async (postId: string) => {
    const userConfirmed = window.confirm(
      "Are you sure you want to delete this post?"
    );
    if (!userConfirmed) {
      return;
    }

    try {
      await deletePost(postId);
      setUserPosts((prevPosts) =>
        prevPosts.filter((post) => post._id !== postId)
      );
    } catch (error) {
      console.error("Failed to delete post", error);
    }
  };

  return (
    <div className="user-posts">
      {userPosts.length === 0 ? (
        <div className="flex flex-col items-center justify-center text-center h-full my-2">
          <h2 className="text-4xl font-semibold text-black">
            No Posts Available
          </h2>
          <p className="text-gray-500 my-4">
            We would be happy if you create some posts!
          </p>
          <button
            onClick={() => navigate("/addProperty")}
            className="btn bg-yellow-500 hover:bg-yellow-400 text-white"
          >
            Create a Post
          </button>
        </div>
      ) : (
        <>
          <div className="text-center mx-4 mb-4">
            <h1 className="text-2xl font-bold text-center text-black my-4">
              My Listings
            </h1>
            <p className="px-16 pb-4">
              Welcome to your personal listings page!
            </p>
            <p>
              This page provides an overview of everything you've shared with
              the community. Feel free to edit, delete, or manage your listings
              as needed. Happy browsing!
            </p>
          </div>
          <div className="flex flex-row-reverse pb-4">
            <button
              onClick={() => navigate("/addProperty")}
              className="btn bg-yellow-500 hover:bg-yellow-400 text-white"
            >
              Create a Post
            </button>
          </div>

          <div className="flex flex-wrap justify-center">
            {userPosts.map((post) => (
              <PostCard
                key={post._id}
                Image={post.Image}
                action={post.action}
                Address={post.Address}
                subCategory={post.subCategory}
                FullName={post.FullName}
                price={post.action === "rent" ? post.RentPrice : post.SalePrice}
                rentDuration={post.rentDuration}
                postId={post._id}
                isFavorite={post.isFavorite}
                onCardClick={() => {}}
                showFavoriteButton={false}
                showEditButton={true}
                showDeleteButton={true}
                onDelete={() => handleDelete(post._id)}
                onEdit={() => handleEditClick(post)}
              />
            ))}
          </div>
        </>
      )}
      {selectedPost && selectedPost.category === "realEstate" && (
        <EditREModal
          isOpen={isREModalOpen}
          onClose={handleModalClose}
          postDetails={selectedPost as REPostDetails}
          onSave={handleSaveChanges}
        />
      )}
      {selectedPost && selectedPost.category === "vehicle" && (
        <EditVHModal
          isOpen={isVHModalOpen}
          onClose={handleModalClose}
          postDetails={selectedPost as VHPostDetails}
          onSave={handleSaveChanges}
        />
      )}
    </div>
  );
};

export default UserPosts;

// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import REPostCard from "../../Posts/Components/REPostCard";
// import EditREModal from "../../Modals/Post/EditREModal";
// import EditVHModal from "../../Modals/Post/EditVHModal";
// import Pagination from "../../Pagination/Pagination";
// import {
//   REPostDetails,
//   VHPostDetails,
//   Post,
// } from "../../../Types/postsDataTypes";
// import {
//   fetchUserPosts,
//   deletePost,
// } from "../../services/User/Post/UserPostService";

// const UserPosts: React.FC = () => {
//   const [listings, setListings] = useState<Post[]>([]);
//   const [selectedPost, setSelectedPost] = useState<Post | null>(null);
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [loading, setLoading] = useState<boolean>(true);
//   const [error, setError] = useState<string | null>(null);
//   const navigate = useNavigate();
//   const [currentPage, setCurrentPage] = useState(1);
//   const [postsPerPage] = useState(8);

//   useEffect(() => {
//     const loadUserPosts = async () => {
//       try {
//         const posts = await fetchUserPosts();
//         const transformedPosts = posts.map((post) => ({
//           ...post,
//           images: {
//             path: post.images as string[],
//             primaryImage: (post.images as string[])[0],
//           },
//         }));
//         setListings(transformedPosts as Post[]);
//       } catch (err: any) {
//         setError(err.message);
//       } finally {
//         setLoading(false);
//       }
//     };

//     loadUserPosts();
//   }, []);

//   const handleEditClick = (post: Post) => {
//     setSelectedPost(post);
//     setIsModalOpen(true);
//   };

//   const handleSaveRealEstate = (updatedPost: REPostDetails) => {
//     setListings(
//       listings.map((post) =>
//         post._id === updatedPost._id ? { ...post, ...updatedPost } : post
//       )
//     );
//     setIsModalOpen(false);
//   };

//   const handleSaveVehicle = (updatedPost: VHPostDetails) => {
//     setListings(
//       listings.map((post) =>
//         post._id === updatedPost._id ? { ...post, ...updatedPost } : post
//       )
//     );
//     setIsModalOpen(false);
//   };

//   const handleDelete = async (postId: string) => {
//     try {
//       const response = await deletePost(postId);
//       setListings(listings.filter((post) => post._id !== postId));
//     } catch (error) {
//       console.error("Failed to delete post:", error);
//     }
//   };

//   const handleCardClick = (postId: string, category: string) => {
//     if (category === "realEstate") {
//       navigate(`/real-estate/listing/${postId}`);
//     } else if (category === "vehicle") {
//       navigate(`/vehicle/listing/${postId}`);
//     }
//   };

//   const renderEditModal = () => {
//     if (!selectedPost) return null;

//     if (selectedPost.category === "realEstate") {
//       const realEstatePost = selectedPost as REPostDetails;
//       return (
//         <EditREModal
//           isOpen={isModalOpen}
//           onClose={() => setIsModalOpen(false)}
//           post={realEstatePost}
//           onSave={handleSaveRealEstate}
//         />
//       );
//     } else if (selectedPost.category === "vehicle") {
//       const vehiclePost = selectedPost as VHPostDetails;
//       return (
//         <EditVHModal
//           isOpen={isModalOpen}
//           onClose={() => setIsModalOpen(false)}
//           post={vehiclePost}
//           onSave={handleSaveVehicle}
//         />
//       );
//     }

//     return null;
//   };

//   const paginate = (pageNumber: number) => setCurrentPage(pageNumber);

//   if (loading) return <p>Loading posts...</p>;
//   if (error) return <p>{error}</p>;

//   const totalPages = Math.ceil(listings.length / postsPerPage);
//   const indexOfLastPost = currentPage * postsPerPage;
//   const indexOfFirstPost = indexOfLastPost - postsPerPage;
//   const currentListings = listings.slice(indexOfFirstPost, indexOfLastPost);

//   return (
//     <div>
//       <div className="text-center mx-4">
//         <h1 className="text-2xl font-bold text-center text-black my-4">
//           My Listings
//         </h1>
//         <p className="px-16 pb-4">Welcome to your personal listings page! </p>
//         <p>
//           This page provides an overview of everything you've shared with the
//           community. Feel free to edit, delete, or manage your listings as
//           needed. Happy browsing!
//         </p>
//       </div>
//       <div className="flex flex-wrap items-center justify-center pt-8">
//         {currentListings.map((listing) => (
//           <REPostCard
//             key={listing._id}
//             images={{
//               path: listing.images.path,
//               primaryImage: listing.images.primaryImage,
//             }}
//             action={listing.action}
//             address={listing.address}
//             subCategory={listing.subCategory}
//             FullName={listing.FullName}
//             price={`${listing.SalePrice} TND`}
//             postId={listing._id}
//             showFavoriteButton={false}
//             onCardClick={() => handleCardClick(listing._id, listing.category)}
//             onEdit={() => handleEditClick(listing)}
//           />
//         ))}
//         {renderEditModal()}
//       </div>
//       <Pagination
//         currentPage={currentPage}
//         totalPages={totalPages}
//         paginate={paginate}
//       />
//     </div>
//   );
// };

// export default UserPosts;
