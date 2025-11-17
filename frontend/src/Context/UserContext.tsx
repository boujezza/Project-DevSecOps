import React, {
  createContext,
  useState,
  ReactNode,
  useContext,
  useEffect,
  useMemo,
} from "react";
import { axiosPrivate } from "../api/auth";
import BASE_URL from "../config";

interface UserContextProps {
  email: string | null;
  firstname: string | null;
  lastname: string | null;
  profilePicUrl: string | null;
  setUserInfo: (userInfo: UserInfo) => void;
  getUserInfoById: (userId: string) => Promise<UserInfo | undefined>;
}

interface UserInfo {
  email: string;
  firstname: string;
  lastname: string;
  profilePicUrl: string;
}

const UserContext = createContext<UserContextProps | undefined>(undefined);

export const UserProvider: React.FC<{ children: ReactNode }> = ({children,}) => {
  const [userInfo, setUserInfo] = useState<UserInfo | null>(null);
  const [cachedUsers, setCachedUsers] = useState<{ [key: string]: UserInfo }>(
    {}
  );

  

  const fetchUserInfoById = async (
    userId: string
  ): Promise<UserInfo | undefined> => {
    if (cachedUsers[userId]) {
      return cachedUsers[userId];
    }

    try {
      const response = await axiosPrivate.get<{
        data: UserInfo;
        message: string;
        statusCode: number;
      }>(`${BASE_URL}/api/v1/users/getUser/${userId}`);
      console.log("User Info :", response);

      const userInfo = response.data.data;
      setCachedUsers((prev) => ({ ...prev, [userId]: userInfo }));
      return userInfo;
    } catch (error) {
      console.error(`Error fetching user information for ID ${userId}:`, error);
      return undefined;
    }
  };

  

 
  const setUserInfoHandler = (newUserInfo: UserInfo) => {
    console.log("Setting user info:", newUserInfo); 

    setUserInfo(newUserInfo);
  };

   


  const contextValue = useMemo(
    () => ({
      email: userInfo?.email ?? null,
      firstname: userInfo?.firstname ?? null,
      lastname: userInfo?.lastname ?? null,
      profilePicUrl: userInfo?.profilePicUrl ?? null,
      setUserInfo: setUserInfoHandler,
      getUserInfoById: fetchUserInfoById,
    }),
    [userInfo, cachedUsers] 
  );

  return (
    <UserContext.Provider value={contextValue}>{children}</UserContext.Provider>
  );
};

export const useUser = (): UserContextProps => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error("useUser must be used within a UserProvider");
  }
  return context;
};


