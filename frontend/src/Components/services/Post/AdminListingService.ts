//Manage ads service 
import { axiosPrivate } from "../../../api/auth";
import { REPostDetails, PostDetails } from "../../../Types/postsDataTypes";
import BASE_URL from "../../../config";
interface QueryParams {
  category?: string;
  action?: string;
  isApproved?: boolean;
}

const getListings = async (params: QueryParams): Promise<PostDetails[]> => {
  const response = await axiosPrivate.get(`${BASE_URL}/api/v1/posts/all`, { params });
  console.log("admin listing :", response)

  if (response.data && response.data.data && response.data.data.docs) {
    return response.data.data.docs as PostDetails[];
  } else {
    throw new Error("Data received is not formatted correctly");
  }
};

const approveListing = async (id: string) => {
  const response = await axiosPrivate.patch(`${BASE_URL}/api/v1/posts/${id}`, { isApproved: true });
  return response.data;
};


 const RejectPost = async (postId: string) => {
  try {
    const response = await axiosPrivate.patch(`${BASE_URL}/api/v1/posts/${postId}`, {is_archived: true})
    console.log("Reject post response:", response)
    return { success: true };
  } catch (error) {
    console.error("Failed to delete listing:", error);
    throw error; 
  }
};


export { getListings, approveListing, RejectPost };
