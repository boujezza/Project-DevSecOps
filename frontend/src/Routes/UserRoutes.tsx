import React from "react";
import Favorites from "../Components/User/pages/Favorites";
import REPosts from "../Components/User/pages/UserPosts";
import EditREPost from "../Components/User/Components/post/EditPosts/EditREPost";
import EditVHPost from "../Components/User/Components/post/EditPosts/EditVHPost";
import ConnectionAndSecurity from "../Components/User/pages/ConnectionAndSecurity";
import AccountSetting from "../Components/User/pages/AccountSetting";
import PostState from "../Components/User/pages/PostState";
import ReclamationForm from "../Components/User/pages/ReclaimForm";

import {
  MdPerson,
  MdLock,
  MdCollectionsBookmark,
  MdFavorite,
  MdNewReleases,
  MdEditNote
} from "react-icons/md";

const UserRoutes = [
  {
    name: "Profile",
    layout: "/user",
    path: "default",
    icon: <MdPerson className="h-6 w-6" />,
    component: <AccountSetting />,
  },
  {
    name: "Connection",
    layout: "/user",
    path: "connection-and-security",
    icon: <MdLock className="h-6 w-6" />,
    component: <ConnectionAndSecurity />,
  },
  {
    name: "Favorites",
    layout: "/user",
    path: "favorites",
    icon: <MdFavorite className="h-6 w-6" />,
    component: <Favorites />,
    secondary: true,
  },
  {
    name: "Posts",
    layout: "/user",
    path: "user-posts",
    icon: <MdCollectionsBookmark className="h-6 w-6" />,
    component: <REPosts />,
  },
  {
    name: "Post status",
    layout: "/user",
    path: "post-state",
    icon: <MdEditNote className="h-6 w-6" />,
    component: <PostState />,
  },
  {
    name: "Reclaim",
    layout: "/user",
    path: "reclaim",
    icon: <MdNewReleases className="h-6 w-6" />,
    component: <ReclamationForm />,
  },
  
];
export default UserRoutes;
