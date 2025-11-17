import { axiosPrivate } from "../../../../api/auth";
import BASE_URL from "../../../../config";
import { PostDetails} from "../../../../Types/postsDataTypes"

export const fetchUserPosts = async () => {
  try {
    const response = await axiosPrivate.get<{ data: PostDetails[] }>(`${BASE_URL}/api/v1/users/myPosts`);
    return response.data.data;
  } catch (error) {
    throw new Error("Failed to fetch posts");
  }
};

export const deletePost = async (postId: string) => {
  try {
    await axiosPrivate.delete(`${BASE_URL}/api/v1/users/myPosts/${postId}`);// a vérifier endpoint with amel
  } catch (error) {
    throw new Error("Failed to delete post");
  }
};
