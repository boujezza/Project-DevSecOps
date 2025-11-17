import React, { useState, useEffect } from "react";
import { FiAlignJustify } from "react-icons/fi";
import { Link } from "react-router-dom";
import Avatar from "../../../../img/Avatar.png"; 
import Dropdown from "../../../Admin-dashboard/Components/dropdown";
import { useNotifications } from "../../../../Context/chat/NotificationContext"; 
import NotificationAndChat from "../../../Menu/NotificationAndChat";
import { useAuth } from "../../../../Hooks/AuthProvider";

const Navbar = (props: {
  onOpenSidenav: () => void;
  brandText: string;
  secondary?: boolean | string;
}) => {
  const { onOpenSidenav, brandText } = props;
  const { fetchUserNotifications } = useNotifications();
  const { userFirstName, logout } = useAuth();

   const [profilePicUrl, setProfilePicUrl] = useState<string | null>(null);

   useEffect(() => {
     const storedProfilePic = sessionStorage.getItem("profilePicUrl");
     if (storedProfilePic) {
       setProfilePicUrl(`${storedProfilePic}?t=${new Date().getTime()}`); // Cache busting
     }
   }, []);

  useEffect(() => {
    const fetchUserNotificationsNavbar = async () => {
      try {
        await fetchUserNotifications();
      } catch (error) {
        console.error("Error fetching notifications:", error);
      }
    };

    fetchUserNotificationsNavbar();
  }, []);

  return (
    <nav className="sticky top-4 z-40 flex flex-row flex-wrap items-center justify-between rounded-xl bg-white/10 p-2 backdrop-blur-xl">
      {/* Left section */}
      <div className="ml-[6px]">
        <div className="h-6 w-[280px] pt-1">
          <a
            className="text-sm font-normal text-navy-700 hover:underline "
            href=" "
          >
            Pages
            <span className="mx-1 text-sm text-navy-700 hover:text-navy-700 ">
              /
            </span>
          </a>
          <Link
            className="text-sm font-normal capitalize text-navy-700 hover:underline"
            to="#"
          >
            {brandText}
          </Link>
        </div>
      </div>

      {/* Center section */}
      <div className="relative mt-[3px] flex h-[61px] w-full flex-grow items-center gap-2 px-2 py-2 lg:w-auto lg:ml-auto lg:flex-none lg:justify-end">
        <span
          className="flex cursor-pointer text-xl text-gray-600 xl:hidden mx-2"
          onClick={onOpenSidenav}
        >
          <FiAlignJustify className="h-5 w-5" />
        </span>

        {/* Notification and Messenger */}
        <NotificationAndChat showChat={true} />

        <div className="flex items-center">
          {/* Profile dropdown */}
          <Dropdown
            button={
              <img
                src={profilePicUrl || Avatar}
                alt="Profile"
                className="h-10 w-10 rounded-full"
              />
            }
            children={
              <div className="flex h-40 w-56 flex-col justify-start rounded-[20px] bg-white bg-cover bg-no-repeat shadow-xl shadow-shadow-500">
                <div className="ml-4 mt-3">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-bold text-navy-700 ">
                      👋 Hey, {userFirstName}
                    </p>
                  </div>
                </div>
                <div className="mt-3 h-px w-full bg-gray-200 " />

                <div className="ml-4 mt-8 flex flex-col">
                  <Link
                    to="/user/profile"
                    className="text-sm text-gray-800 hover:underline"
                  >
                    Profile Settings
                  </Link>
                  <Link
                    to=""
                    className="mt-3 text-sm font-medium text-red-500 hover:text-red-500"
                    onClick={logout}
                  >
                    Log Out
                  </Link>
                </div>
              </div>
            }
            classNames={"py-2 top-8 -left-[180px] w-max"}
          />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
