import React, { useEffect, useState } from "react";
import axios from "axios";
import Avatar from "../../../img/Avatar.png";
import PostCard from "../../Posts/Components/PostCard";
import BASE_URL from "../../../config";
interface User {
  id: string;
  name: string;
  email: string;
  profilePicUrl: string;
  isBlocked: boolean;
}

interface Address {
  city: string;
  street: string;
  postal_code: number;
}

interface Post {
  _id: string;
  Image: {
    path: string[];
    primaryImage: string;
  };
  action: string;
  Address: Address;
  subCategory: string;
  TruckType?: string;
  OtherType?: string;
  MotoSubType?: string;
  FullName: string;
  rentDuration: string;
  price: number;
}

interface Props {
  isOpen: boolean;
  onClose: () => void;
  user: User | null;
}

const UserInfoModal: React.FC<Props> = ({ isOpen, onClose, user }) => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen && user) {
      const fetchPosts = async () => {
        console.log("user id:", user.id)
        try {
          const response = await axios.get(
            `${BASE_URL}/api/v1/posts/${user.id}`
          );
          console.log("user post:", response)
          setPosts(response.data.data.posts);
          setLoading(false);
        } catch (err) {
          setError("Failed to fetch posts");
          setLoading(false);
        }
      };

      fetchPosts();
    }
  }, [isOpen, user]);

  if (!isOpen || !user) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
      <div className="bg-white p-8 rounded-lg max-w-lg relative">
        <button
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
          onClick={onClose}
        >
          Close
        </button>
        <div className="flex items-center mb-4">
          <img
            src={user.profilePicUrl || Avatar}
            alt="Profile"
            className="h-12 w-12 rounded-full mr-4"
          />
          <div>
            <h2 className="text-xl font-semibold">{user.name}</h2>
            <p className="text-gray-500">{user.email}</p>
          </div>
        </div>
        <h3 className="text-lg font-semibold mb-2">Posts</h3>
        {loading ? (
          <div>Loading posts...</div>
        ) : error ? (
          <div>{error}</div>
        ) : posts.length > 0 ? (
          <ul>
            {posts.map((post) => (
              <PostCard
                key={post._id}
                Image={{
                  path: post.Image.path,
                  primaryImage: post.Image.primaryImage,
                }}
                action={post.action}
                Address={post.Address}
                subCategory={post.subCategory}
                TruckType={
                  post.subCategory === "Truck" ? post.TruckType : undefined
                }
                OtherType={
                  post.subCategory === "Other" ? post.OtherType : undefined
                }
                MotoSubType={
                  post.subCategory === "Motos" ? post.MotoSubType : undefined
                }
                FullName={post.FullName}
                rentDuration={post.rentDuration}
                price={post.action === "rent" ? post.price : post.price}
                postId={post._id}
              />
            ))}
          </ul>
        ) : (
          <div>No posts found</div>
        )}
      </div>
    </div>
  );
};

export default UserInfoModal;
