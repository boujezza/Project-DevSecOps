import { axiosPrivate } from "../../../api/auth";
import BASE_URL from "../../../config";

interface Reclamation {
  _id: string;
  fullname: string;
  email: string;
  text: string;
  isTraited: boolean;
}

interface ApiResponse {
  data: {
    docs: Reclamation[];
  };
}

const getReclamations = async (): Promise<Reclamation[]> => {
  const response = await axiosPrivate.get<ApiResponse>(`${BASE_URL}/api/v1/claim/getClaim`);
  console.log("get reclaim response: ", response);
  // Filter the results client-side to only include those with isTraited === false
  return response.data.data.docs.filter(reclamation => !reclamation.isTraited);
};

const markAsResolved = async (id: string) => {
  const response = await axiosPrivate.patch(`${BASE_URL}/api/v1/claim/Traited/${id}`);
  console.log("markAsResolved response:", response);
};

const deleteReclamation = async (id: string) => {
  const response = await axiosPrivate.patch(`${BASE_URL}/api/v1/claim/Archived/${id}`);
  console.log("delete reclaim response:", response);
};

export { getReclamations, markAsResolved, deleteReclamation };
