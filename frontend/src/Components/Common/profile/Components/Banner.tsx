import React, { useEffect } from "react";
import Card from "../../../Admin-dashboard/Components/Card";
import banner from "../../../../assets/img/nfts/Profile/banner.png"
import ProfileImage from "./ProfileImage";
import { useAuth } from "../../../../Hooks/AuthProvider";

  const Banner: React.FC = () => {
  const { userFirstName, userLastName, userEmail } = useAuth()

  return (
    <Card extra={"items-center w-full h-full p-[16px] md:ml-4 bg-cover"}>
      <div
        className="relative mt-1 flex h-48 w-full justify-center rounded-xl bg-cover"
        style={{ backgroundImage: `url(${banner})` }}
      >
        <ProfileImage />
      </div>

      <div className="mt-16 flex flex-col items-center">
        <h4 className="text-2xl font-bold text-navy-700">
          {userFirstName && userLastName
            ? `${userFirstName} ${userLastName}`
            : "Loading..."}
        </h4>
        <p className="text-base font-normal text-black">
          {userEmail || "Loading..."}
        </p>
      </div>
    </Card>
  );
};

export default Banner;

/*import React, { useEffect, useState } from "react";
import { axiosPrivate } from "../../../../../api/axios";

import Card from "../../../../Components/Card";
import Avatar from "../../../../../img/Avatar.png"
import banner from "../../../../../assets/img/nfts/Profile/banner.png";
import { MdCameraAlt } from "react-icons/md"; 



interface User {
  id: number;
  email: string;
  firstname: string;
  lastname: string;
  profilePictureUrl?: string;
}


const Banner:React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const fileInputRef = React.createRef<HTMLInputElement>(); 

  // Fetch user data
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await axiosPrivate.get<{
          data: User;
          message: string;
          statusCode: number;
        }>("http://localhost:3000/api/v1/profile/my");
        setUser(response.data.data);
        console.log("data:", response);
      } catch (error) {
        console.error("Failed to fetch user data", error);
      }
    };

    fetchUserData();
  }, []);

  // Handle file change
  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files ? event.target.files[0] : null;
    if (file) {
      const formData = new FormData();
      formData.append("images", file);

      try {
        const response = await axiosPrivate.post<{
          data: User;
          message: string;
          statusCode: number;
        }>("http://localhost:3000/api/v1/profile/picture", formData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });
        console.log("update profile", response);
        setUser(response.data.data); // Update local state
      } catch (error) {
        console.error("Failed to update profile image", error);
      }
    }
  };

  const handleIconClick = () => {
    // Trigger the file input click event
    fileInputRef.current?.click();
  };

  return (
    <Card extra={"items-center w-full h-full p-[16px] bg-cover"}>
      <div
        className="relative mt-1 flex h-48 w-full justify-center rounded-xl bg-cover"
        style={{ backgroundImage: `url(${banner})` }}
      >
        <div className="absolute -bottom-12 flex h-[100px] w-[100px] items-center justify-center rounded-full border-[4px] border-white bg-pink-400 dark:!border-navy-700">
          <img
            className="h-full w-full rounded-full"
            src={user?.profilePictureUrl || Avatar}
            alt="Profile"
          />
          <div className="absolute bottom-0 right-0 ">
            <MdCameraAlt className="w-6 h-6 cursor-pointer" onClick={handleIconClick} />
          </div>
        </div>
      </div>

      <div className="mt-16 flex flex-col items-center">
        <h4 className="text-xl font-bold text-navy-700 dark:text-white">
          {user ? `${user.firstname} ${user.lastname}` : "Loading..."}
        </h4>
        <p className="text-base font-normal text-gray-600">{user?.email}</p>
      </div>

      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        style={{ display: "none" }}
      />
    </Card>
  );
};

export default Banner;*/
