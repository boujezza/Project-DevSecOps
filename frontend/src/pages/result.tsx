import { useEffect, useState } from 'react';
import { useLocation, useParams } from "react-router-dom";
import axios from 'axios';
import PostCard from '../Components/Posts/Components/PostCard';
import { useNavigate } from "react-router-dom";
import Pagination from '../Components/Pagination/Pagination';
import BASE_URL from '../config';


function useQuery() {
  return new URLSearchParams(useLocation().search);
}

const Result = () => {
  const { category } = useParams();
  const query = useQuery().get("q");
  const [posts, setPosts] = useState<any[]>([]);
  const [favorites, setFavorites] = useState<any>({});
  const navigate = useNavigate();

  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 8;

  useEffect(() => {
    const url = `${BASE_URL}/api/v1/posts/all/search/${category}/${query}`;
    axios.get(url)
      .then((response) => {
        setPosts(response.data);
        setCurrentPage(1); // Reset to first page on new search
      })
      .catch((error) => {
        console.error('Error fetching data:', error);
      });
  }, [category, query]);

  const handleCardClick = (postId: string) => {
    navigate(`/real-estate/listing/${postId}`);
  };

  // Pagination logic
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = posts.slice(indexOfFirstPost, indexOfLastPost);
  const totalPages = Math.ceil(posts.length / postsPerPage);

  const paginate = (pageNumber: number) => setCurrentPage(pageNumber);

  return (
    <div className="pt-24 text-center">
      <div className="flex flex-wrap items-center justify-center mt-4">
        {currentPosts.length > 0 ? (
          currentPosts.map((listing: any) => (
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
              onCardClick={() => handleCardClick(listing._id)}
            />
          ))
        ) : (
          <p>No results found</p>
        )}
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

export default Result;
