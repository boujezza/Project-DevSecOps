// import { useContext } from "react";
// import { axiosPrivate } from "../api/auth";
// import { AuthContext } from "../Context/AuthContext";
// import { useAuth } from "./AuthProvider";
// import { useNotifications } from "../Context/chat/NotificationContext";

// const useFavorites = () => {
//   const authContext = useContext(AuthContext);
//   const { createNotification } = useNotifications();
//   const { userFirstName, userLastName } = useAuth();

//   if (!authContext) {
//     throw new Error("useFavorites must be used within an AuthProvider");
//   }

//   const { isAuthenticated, showLoginModal } = authContext;

//   const toggleFavorite = async (
//     event: React.MouseEvent<HTMLButtonElement>,
//     id: string,
//     favorites: { [key: string]: boolean },
//     setFavorites: React.Dispatch<
//       React.SetStateAction<{ [key: string]: boolean }>
//     >
//   ) => {
//     event.stopPropagation();

//     if (!isAuthenticated) {
//       showLoginModal();
//       return;
//     }

//     const newFavoriteStatus = !favorites[id];
//     const method = newFavoriteStatus ? "post" : "delete";
//     const url = `http://localhost:3000/api/v1/posts/${
//       newFavoriteStatus ? "like" : "unlike"
//     }/${id}`;

//     try {
//       await axiosPrivate({ method, url, data: { listingId: id } });
//       setFavorites((prevFavorites) => ({
//         ...prevFavorites,
//         [id]: newFavoriteStatus,
//       }));

//       if (newFavoriteStatus) {
//         await createNotification({
//           type: "LIKED",
//           message: `Your post has been liked by ${userFirstName} ${userLastName}`,
//           postId: id,
//           isRead: false,
//         });
//       }
//     } catch (error) {
//       console.error("Failed to update favorite status", error);
//     }
//   };

//   return { toggleFavorite };
// };

// export default useFavorites;

import { useContext } from "react";
import { axiosPrivate } from "../api/auth";
import { AuthContext } from "../Context/AuthContext";
import { useAuth } from "./AuthProvider";
import { useNotifications } from "../Context/chat/NotificationContext";
import BASE_URL from "../config";
const useFavorites = () => {
  const authContext = useContext(AuthContext);
  const { createNotification } = useNotifications();
  const { userFirstName, userLastName } = useAuth();

  if (!authContext) {
    throw new Error("useFavorites must be used within an AuthProvider");
  }

  const { isAuthenticated, showLoginModal } = authContext;

  const toggleFavorite = async (
    event: React.MouseEvent<HTMLButtonElement>,
    id: string,
    favorites: { [key: string]: boolean },
    setFavorites: React.Dispatch<
      React.SetStateAction<{ [key: string]: boolean }>
    >
  ) => {
    event.stopPropagation();

    if (!isAuthenticated) {
      showLoginModal();
      return;
    }

    const newFavoriteStatus = !favorites[id];
    const method = newFavoriteStatus ? "post" : "delete";
    const url = `${BASE_URL}/api/v1/favorite/${
      newFavoriteStatus ? "like" : "unlike"
    }/${id}`;

    try {
      const response = await axiosPrivate({ method, url, data: { listingId: id } });
      setFavorites((prevFavorites) => ({
        ...prevFavorites,
        [id]: newFavoriteStatus,
      }));

      console.log("favorite post", response)

      if (newFavoriteStatus) {
        await createNotification({
          type: "LIKED",
          message: `Your post has been liked by ${userFirstName} ${userLastName}`,
          postId: id,
          isRead: false,
        });
      }
    } catch (error) {
      console.error("Failed to update favorite status", error);
    }
  };

  const fetchFavorites = async (
    setFavorites: React.Dispatch<
      React.SetStateAction<{ [key: string]: boolean }>
    >
  ) => {
    if (!isAuthenticated) {
      return;
    }

    try {
      const response = await axiosPrivate.get(
        `${BASE_URL}/api/v1/favorite/myfavoris`
      );
      console.log("get favoris:", response)
      const favorites = response.data.data.reduce(
        (acc: { [key: string]: boolean }, post: any) => {
          acc[post._id] = true;
          return acc;
        },
        {}
      );
      setFavorites(favorites);
    } catch (error) {
      console.error("Failed to fetch favorite posts", error);
    }
  };

  return { toggleFavorite, fetchFavorites };
};

export default useFavorites;
