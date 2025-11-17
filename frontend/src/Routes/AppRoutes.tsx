import { Route, Routes } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";

import GoogleLoginService from "../Components/services/auth/GoogleLoginService"
import Layout from "../Layouts/Layout";
import AdminLayout from "../Layouts/admin/AdminLayout";
import UserLayout from "../Layouts/UserLayout"
//import AuthLayout from "../Layouts/admin/auth";
import AdminLogin from "../Components/Admin-dashboard/Components/auth/AdminLogin";
import Home from "../pages/Home";

import RealEstateHome from "../pages/Proporty/RealEstate/RealEstateHome";
import VehiculeHome from "../pages/Proporty/Vehicle/VehicleHome";
import About from "../pages/About";
import Contact from "../pages/Contact";
import RealEstateTypes from "../pages/Proporty/RealEstate/RealEstateType";
import RealEstateList from "../pages/Proporty/RealEstate/RealEstateList";
import VehiculeList from "../pages/Proporty/Vehicle/VehicleList";
import VehiculeType from "../pages/Proporty/Vehicle/VehicleType";
import AddProporty from "../pages/AddProporty";
//import UserProfile from "../User/UserProfile";
import REpostsForRent from "../Components/Posts/REPosts/REpostsForRent";
import REpostsForSell from "../Components/Posts/REPosts/REpostsForSell";
import VHPostsForSell from "../Components/Posts/VHPosts/VHPostsForSell";
import VHPostsForRent from "../Components/Posts/VHPosts/VHPostsForRent";
import PropertyListingRE from "../pages/Proporty/RealEstate/PropertyListingRE";
import PropertyListingVH from "../pages/Proporty/Vehicle/PropertyListingVH";
import REListingDetails from "../Components/Posts/REPosts/REListingDetails";
import VHListingDetails from "../Components/Posts/VHPosts/VHListingDetails";
import Result from "../pages/result";
import EditREPost from "../Components/User/Components/post/EditPosts/EditREPost";
import EditVHPost from "../Components/User/Components/post/EditPosts/EditVHPost";

import ChatWrapper from "../Components/Chat/Components/ChatWrapper"
import ChatLayout from "../Components/Chat/Components/ChatLayout";
import AgencesPage from "../Components/User/pages/AgencesPages";


function AppRoutes () {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="/:category/:query" element={<Result />} />
        <Route path="/agences" element={<AgencesPage />} />
        <Route path="/real-estate-home" element={<RealEstateHome />} />
        <Route path="/real-estate/type" element={<RealEstateTypes />} />
        <Route path="/real-estate/list" element={<RealEstateList />} />

        <Route path="/vehicle-home" element={<VehiculeHome />} />
        <Route path="/vehicles/type" element={<VehiculeType />} />
        <Route path="/vehicle/list" element={<VehiculeList />} />
        {/*<Route path="/auth/google/callback" element={<GoogleLoginService />} />*/}

        <Route
          path="/real-estate/posts-for-sell"
          element={<REpostsForSell />}
        />
        <Route
          path="/real-estate/posts-for-rent"
          element={<REpostsForRent />}
        />

        <Route path="/vehicles/posts-for-sell" element={<VHPostsForSell />} />
        <Route path="/vehicles/posts-for-rent" element={<VHPostsForRent />} />

        <Route path="/real-estate/listing/:id" element={<REListingDetails />} />
        <Route path="/vehicle/listing/:id" element={<VHListingDetails />} />

        <Route
          path="/property/real-estate/type/:type"
          element={<PropertyListingRE />}
        />
        <Route
          path="/property/vehicle/type/:type"
          element={<PropertyListingVH />}
        />

        <Route path="/about" element={<About />} />
        <Route path="/Contact" element={<Contact />} />

        {/* <Route path="/chat" element={<ChatLayout />}>
          <Route path=":conversationId" element={<ChatWrapper />} />
        </Route> */}

        <Route
          path="/chat"
          element={
            <ProtectedRoute requiredRoles={["USER"]}>
              <ChatLayout />
            </ProtectedRoute>
          }
        >
          <Route path=":conversationId" element={<ChatWrapper />} />
        </Route>

        <Route
          path="/addProperty"
          element={
            <ProtectedRoute requiredRoles={["USER"]}>
              <AddProporty />
            </ProtectedRoute>
          }
        />
      </Route>
      
      <Route
        path="/user/*"
        element={
          <ProtectedRoute requiredRoles={["USER"]}>
            <UserLayout />
          </ProtectedRoute>
        }
      />

      <Route path="/auth/admin-Login" element={<AdminLogin />} />

      <Route
        path="admin/*"
        element={
          <ProtectedRoute requiredRoles={["ADMIN"]}>
            <AdminLayout />
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<p>There&apos;s nothing here: 404!</p>} />
    </Routes>
  );
};

export default AppRoutes;
