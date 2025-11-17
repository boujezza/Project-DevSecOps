 import { useEffect, useState, ReactNode, useContext, useCallback } from "react";
 import { useNavigate } from "react-router-dom";
 import { AuthContext } from "../Context/AuthContext";
 import { useModals } from "../Context/ModalContext";
 import { jwtDecode } from "jwt-decode";
 import {
   getUserIdFromToken,
   getUserFullNameFromToken,
   decodeTokenAndGetRole,
   
 } from "./decodeToken";
 import { refreshAccessToken } from "./RefreshToken";

const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [userRole, setUserRole] = useState<string>("");
  const navigate = useNavigate();

  const [userId, setUserId] = useState<string>("");
  const [userFirstName, setUserFirstName] = useState<string>("");
  const [userLastName, setUserLastName] = useState<string>("");
  const [userEmail, setUserEmail] = useState<string>("");


  const { currentModal, openModal, closeModal } = useModals();

  useEffect(() => {
    // Retrieve access token and user information from session storage
    const accessToken = sessionStorage.getItem("accessToken");
    const userRole = sessionStorage.getItem("userRole");
    const userId = sessionStorage.getItem("userId");
    const userFirstName = sessionStorage.getItem("userFirstName");
    const userLastName = sessionStorage.getItem("userLastName");
    const userEmail = sessionStorage.getItem("userEmail");
    
    // Check if access token and user information exist in session storage
    if (
      accessToken &&
      userRole &&
      userId &&
      userFirstName &&
      userLastName &&
      userEmail 
    ) {
      // Update state with retrieved data
      setIsAuthenticated(true);
      setUserRole(userRole);
      setUserId(userId);
      setUserFirstName(userFirstName);
      setUserLastName(userLastName);
      setUserEmail(userEmail);

      // Redirect user based on role if needed
      if (userRole === "ADMIN") {
        navigate("/admin");
      } else if (userRole === "USER") {
        navigate("/");
      }
    }
  }, []);

  const showLoginModal = useCallback(() => {
    // Check if the user is not authenticated before showing the login modal
    if (!isAuthenticated && currentModal !== "signIn") {
      openModal("signIn");
    }
  }, [currentModal, isAuthenticated, openModal]);


  useEffect(() => {
    console.log("Current User Role:", userRole);
  }, [userRole]);

  const login = (accessToken: string, refreshToken: string) => {
    sessionStorage.setItem("accessToken", accessToken);
    sessionStorage.setItem("refreshToken", refreshToken);

    try {
      const role = decodeTokenAndGetRole(accessToken);
      const userId = getUserIdFromToken(accessToken);
      const { firstname, lastname } = getUserFullNameFromToken(accessToken);

      const { email } = jwtDecode<{ email: string }>(accessToken);

      // Update React state with the new user information
      setIsAuthenticated(true);
      setUserRole(role);
      setUserId(userId);
      setUserFirstName(firstname);
      setUserLastName(lastname);
      setUserEmail(email);


      sessionStorage.setItem("userRole", role);
      sessionStorage.setItem("userId", userId);
      sessionStorage.setItem("userFirstName", firstname);
      sessionStorage.setItem("userLastName", lastname);
      sessionStorage.setItem("userEmail", email);
      sessionStorage.setItem("userEmail", email);


      if (role === "ADMIN") {
        navigate("/admin");
      } else if (role === "USER") {
        navigate("/");
      }
    } catch (error) {
      console.error("Failed to process login:", error);
      // Handle error state appropriately
      setIsAuthenticated(false);
      setUserRole("");
      setUserId("");
      setUserFirstName("");
      setUserLastName("");
      setUserEmail("");
    }
  };

  const logout = useCallback(() => {
    sessionStorage.clear();
    setIsAuthenticated(false);
    setUserRole("");
    setUserId("");
    setUserFirstName("");
    setUserLastName("");
    setUserEmail("");

    showLoginModal();
  }, [showLoginModal]);

  const attemptTokenRefresh = useCallback(async () => {
    try {
      await refreshAccessToken();
      setIsAuthenticated(true)
      window.location.reload(); // Refresh the page or re-initiate component state after successful token refresh
    } catch {
      logout();
    }
  }, []);

  useEffect(() => {
    const handleAuthRefreshFailed = () => {
      logout();
      showLoginModal();
    };

    // Add the event listener for handling refresh token failure
    window.addEventListener("authRefreshFailed", handleAuthRefreshFailed);

    const token = sessionStorage.getItem("accessToken");
    if (token) {
      try {
        const Role = decodeTokenAndGetRole(token);
        const userId = getUserIdFromToken(token);
        if (Role && userId) {
          setIsAuthenticated(true);
          setUserRole(Role);
          setUserId(userId);
        }
      } catch (error) {
        console.error("Token decoding failed:", error);
        // Token might be expired or invalid, attempt to refresh it
        attemptTokenRefresh();
      }
    }
    // Cleanup the event listener on component unmount
    return () => {
      window.removeEventListener("authRefreshFailed", handleAuthRefreshFailed);
    };
  }, [logout, showLoginModal, attemptTokenRefresh]);

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        userRole,
        userId,
        userFirstName,
        userLastName,
        userEmail,
        login,
        logout,
        showLoginModal,
        closeModal,
        attemptTokenRefresh,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export default AuthProvider;

// import { useEffect, useState, ReactNode, useContext, useCallback } from "react";
// import { useNavigate } from "react-router-dom";
// import { AuthContext } from "../Context/AuthContext";
// import { useModals } from "../Context/ModalContext";
// import { jwtDecode } from "jwt-decode";
// import {
//   getUserIdFromToken,
//   getUserFullNameFromToken,
//   decodeTokenAndGetRole,
// } from "./decodeToken";
// import { refreshAccessToken } from "./RefreshToken";

// interface AuthProviderProps {
//   children: ReactNode;
// }

// const AuthProvider = ({ children }: AuthProviderProps) => {
//   const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
//   const [userRole, setUserRole] = useState<string>("");
//   const [userId, setUserId] = useState<string>("");
//   const [userFirstName, setUserFirstName] = useState<string>("");
//   const [userLastName, setUserLastName] = useState<string>("");
//   const [userEmail, setUserEmail] = useState<string>("");

//   const navigate = useNavigate();
//   const { currentModal, openModal, closeModal } = useModals();

//   const showLoginModal = useCallback(() => {
//     if (currentModal !== "signIn") {
//       openModal("signIn");
//     }
//   }, [currentModal, openModal]);

//   useEffect(() => {
//     console.log("Current User Role:", userRole);
//   }, [userRole]);

//   const updateUserState = (accessToken: string) => {
//     try {
//       const role = decodeTokenAndGetRole(accessToken);
//       const id = getUserIdFromToken(accessToken);
//       const { firstname, lastname } = getUserFullNameFromToken(accessToken);
//       const { email } = jwtDecode<{ email: string }>(accessToken);

//       setIsAuthenticated(true);
//       setUserRole(role);
//       setUserId(id);
//       setUserFirstName(firstname);
//       setUserLastName(lastname);
//       setUserEmail(email);

//       sessionStorage.setItem("userRole", role);
//       sessionStorage.setItem("userId", id);
//       sessionStorage.setItem("userFirstName", firstname);
//       sessionStorage.setItem("userLastName", lastname);
//       sessionStorage.setItem("userEmail", email);

//       if (role === "ADMIN") {
//         navigate("/admin");
//       } else if (role === "USER") {
//         navigate("/user");
//       }
//     } catch (error) {
//       console.error("Failed to update user state:", error);
//       clearUserState();
//     }
//   };

//   const clearUserState = () => {
//     setIsAuthenticated(false);
//     setUserRole("");
//     setUserId("");
//     setUserFirstName("");
//     setUserLastName("");
//     setUserEmail("");
//     sessionStorage.clear();
//   };

//   const login = (accessToken: string, refreshToken: string) => {
//     sessionStorage.setItem("accessToken", accessToken);
//     sessionStorage.setItem("refreshToken", refreshToken);
//     updateUserState(accessToken);
//   };

//   const loginWithGoogle = (
//     accessToken: string,
//     refreshToken: string,
//     user: any
//   ) => {
//     sessionStorage.setItem("accessToken", accessToken);
//     sessionStorage.setItem("refreshToken", refreshToken);

//     setIsAuthenticated(true);
//     setUserRole(user.role);
//     setUserId(user.id);
//     setUserFirstName(user.firstname);
//     setUserLastName(user.lastname);
//     setUserEmail(user.email);

//     sessionStorage.setItem("userRole", user.role);
//     sessionStorage.setItem("userId", user.id);
//     sessionStorage.setItem("userFirstName", user.firstname);
//     sessionStorage.setItem("userLastName", user.lastname);
//     sessionStorage.setItem("userEmail", user.email);

//     if (user.role === "ADMIN") {
//       navigate("/admin");
//     } else if (user.role === "USER") {
//       navigate("/");
//     }
//   };

//   const logout = useCallback(() => {
//     clearUserState();
//     showLoginModal();
//   }, [showLoginModal]);

//   const attemptTokenRefresh = useCallback(async () => {
//     try {
//       await refreshAccessToken();
//       window.location.reload(); // Refresh the page or re-initiate component state after successful token refresh
//     } catch {
//       logout();
//     }
//   }, [logout]);

//   useEffect(() => {
//     const handleAuthRefreshFailed = () => {
//       logout();
//       showLoginModal();
//     };

//     window.addEventListener("authRefreshFailed", handleAuthRefreshFailed);

//     const token = sessionStorage.getItem("accessToken");
//     if (token) {
//       try {
//         updateUserState(token);
//       } catch (error) {
//         console.error("Token decoding failed:", error);
//         attemptTokenRefresh();
//       }
//     }

//     return () => {
//       window.removeEventListener("authRefreshFailed", handleAuthRefreshFailed);
//     };
//   }, [logout, showLoginModal, attemptTokenRefresh]);

//   return (
//     <AuthContext.Provider
//       value={{
//         isAuthenticated,
//         userRole,
//         userId,
//         userFirstName,
//         userLastName,
//         userEmail,
//         login,
//         loginWithGoogle,
//         logout,
//         showLoginModal,
//         closeModal,
//         attemptTokenRefresh,
//       }}
//     >
//       {children}
//     </AuthContext.Provider>
//   );
// };

// export const useAuth = () => {
//   const context = useContext(AuthContext);
//   if (!context) {
//     throw new Error("useAuth must be used within an AuthProvider");
//   }
//   return context;
// };

// export default AuthProvider;
