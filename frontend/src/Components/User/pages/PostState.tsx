import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { axiosPrivate } from "../../../api/auth";
import { Post } from "../../../Types/postsDataTypes";
import UserCard from "../Components/post/Card/UserCard";
import {
  fetchUserPosts,
} from "../../services/User/Post/UserPostService";

import Pagination from "../../Pagination/Pagination";

const PostState: React.FC = () => {
  const [listings, setListings] = useState<Post[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const [postsPerPage] = useState(9);

 useEffect(() => {
   const loadUserPosts = async () => {
     try {
       const posts = await fetchUserPosts();
       console.log("get user posts:", posts);
       setListings(posts);
     } catch (err: any) {
       setError(err.message);
     } finally {
       setLoading(false);
     }
   };

   loadUserPosts();
 }, []);

  const handleCardClick = (postId: string, category: string) => {
    if (category === "realEstate") {
      navigate(`/real-estate/listing/${postId}`);
    } else if (category === "vehicle") {
      navigate(`/vehicle/listing/${postId}`);
    }
  };

  const handleModifyState = (postId: string, newState: string) => {
    setListings((prevListings) =>
      prevListings.map((listing) =>
        listing._id === postId ? { ...listing, State: newState } : listing
      )
    );
    console.log(`Post ${postId} marked as ${newState}`);
  };

  const paginate = (pageNumber: number) => setCurrentPage(pageNumber);

  if (loading) return <p>Loading posts...</p>;
  if (error) return <p>{error}</p>;

  const totalPages = Math.ceil(listings.length / postsPerPage);
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentListings = listings.slice(indexOfFirstPost, indexOfLastPost);

  return (
    <div>
      <h2 className="text-2xl text-center text-black font-semibold mb-4 mt-4">
        Please update the status of your properties after they are rented or
        sold.
      </h2>
      <div className="flex flex-wrap items-center justify-center pt-8">
        {currentListings.map((listing) => (
          <UserCard
            key={listing._id}
            Image={listing.Image}
            action={listing.action}
            Address={listing.Address}
            subCategory={listing.subCategory}
            FullName={listing.FullName}
            RentPrice={listing.RentPrice ?? 0}
            SalePrice={listing.SalePrice ?? 0}
            postId={listing._id}
            onCardClick={() => handleCardClick(listing._id, listing.category)}
            onModifyState={(newState) =>
              handleModifyState(listing._id, newState)
            }
            showEditButton={true}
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

export default PostState;
