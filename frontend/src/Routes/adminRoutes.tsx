import React from "react";
import MainDashboard from "../Components/Admin-dashboard/pages/admin/default";
import ManageAds from "../Components/Admin-dashboard/pages/admin/manageAds"
import REPosts from "../Components/Admin-dashboard/pages/admin/posts/REPosts";
import VHPosts from "../Components/Admin-dashboard/pages/admin/posts/VHPosts";

import Profile from "../Components/Common/profile"
import ManageAccounts from "../Components/Admin-dashboard/pages/admin/manageAccounts"
import Reclamation from "../Components/Admin-dashboard/pages/admin/Reclamation";

import {
  MdHome,
  MdOutlineShoppingCart,
  MdBarChart,
  MdPerson,
  MdLock,
  MdCollectionsBookmark,
  MdNewReleases,
} from "react-icons/md";

const adminRoutes = [
  {
    name: "Main Dashboard",
    layout: "/admin",
    path: "default",
    icon: <MdHome className="h-6 w-6" />,
    component: <MainDashboard />,
  },
  {
    name: "Manage Accounts",
    layout: "/admin",
    path: "manage-accounts",
    icon: <MdBarChart className="h-6 w-6" />,
    component: <ManageAccounts />,
  },
  {
    name: "Manage Ads",
    layout: "/admin",
    path: "manage-ads",
    icon: <MdOutlineShoppingCart className="h-6 w-6" />,
    component: <ManageAds />,
    secondary: true,
  },
  {
    name: "Real Estate ",
    layout: "/admin",
    path: "real-estate-posts",
    icon: <MdCollectionsBookmark className="h-6 w-6" />,
    component: <REPosts />,
  },
  {
  name: "Vehicle",
  layout: "/admin",
  path: "vehicle-posts",
   icon: <MdCollectionsBookmark className="h-6 w-6" />,
  component: <VHPosts />,
  },
  // {
  //   name: "Profile",
  //   layout: "/admin",
  //   path: "profile",
  //   icon: <MdPerson className="h-6 w-6" />,
  //   component: <Profile />,
  // },
  {
    name: "Reclamation",
    layout: "/admin",
    path: "reclamation",
    icon: <MdNewReleases className="h-6 w-6" />,
    component: <Reclamation />,
  },
  /*{
    name: "Sign In",
    layout: "/auth",
    path: "admin-Login",
    icon: <MdLock className="h-6 w-6" />,
    component: <AdminLogin />,
  },*/
];
export default adminRoutes;
