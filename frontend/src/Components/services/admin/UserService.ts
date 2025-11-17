// api/services/userService.ts

import { axiosPrivate } from "../../../api/auth";
import BASE_URL from "../../../config";

interface User {
  id: string;
  name: string;
  email: string;
  profilePicUrl: string;
  address: {
    city: string;
    street: string;
    postal_code: string;
  };
}

interface Post {
  _id: string;
  images: {
    path: string[];
    primaryImage: string;
  };
  action: string;
  address: {
    City: string;
    Street: string;
  };
  subCategory: string;
  FullName: string;
  RentPrice?: number;
  SalePrice?: number;
}

export const fetchUserDetailsAndPosts = async (userId: string): Promise<{ user: User, posts: Post[] }> => {
  try {
    const [userDataResponse, userPostsResponse] = await Promise.all([
      axiosPrivate.get(`${BASE_URL}/api/v1/users/getUser/${userId}`),
      axiosPrivate.get(`/api/v1/users/${userId}/posts`),
    ]);

    const user: User = {
      id: userDataResponse.data.data._id,
      name: `${userDataResponse.data.data.firstname} ${userDataResponse.data.data.lastname}`,
      email: userDataResponse.data.data.email,
      profilePicUrl: userDataResponse.data.data.profilePicUrl,
      address: {
        city: userDataResponse.data.data.address.City,
        street: userDataResponse.data.data.address.Street,
        postal_code: userDataResponse.data.data.address.postal_code,
      },
    };

    const posts: Post[] = userPostsResponse.data.data.map((post: any) => ({
      _id: post._id,
      images: {
        path: post.images.path,
        primaryImage: post.images.primaryImage,
      },
      action: post.action,
      address: {
        City: post.address.City,
        Street: post.address.Street,
      },
      subCategory: post.subCategory,
      FullName: post.FullName,
      RentPrice: post.RentPrice,
      SalePrice: post.SalePrice,
    }));

    return { user, posts };
  } catch (error) {
    throw new Error('Failed to fetch user details and posts');
  }
};
