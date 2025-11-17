import React from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import Footer from "../Components/Footer";
import UserRoutes from "../Routes/UserRoutes";
import Sidebar from "../Components/User/Components/SideBar";
import Navbar from "../Components/User/Components/Navbar";
import EditREPost from "../Components/User/Components/post/EditPosts/EditREPost";
import EditVHPost from "../Components/User/Components/post/EditPosts/EditVHPost";

export default function UserLayout(props: { [x: string]: any }) {
  const location = useLocation();
  const [open, setOpen] = React.useState(true);
  const [currentRoute, setCurrentRoute] = React.useState("Profile");

  React.useEffect(() => {
    window.addEventListener("resize", () =>
      window.innerWidth < 1200 ? setOpen(false) : setOpen(true)
    );
  }, []);

  React.useEffect(() => {
    // Update the current route based on the location
    const activeRoute = UserRoutes.find((route) =>
      location.pathname.includes(route.path)
    );
    if (activeRoute) {
      setCurrentRoute(activeRoute.name);
    }
  }, [location.pathname]);

  const getRoutes = (routes: typeof UserRoutes): JSX.Element[] => {
    return routes.map((prop, key) => (
      <Route path={`/${prop.path}`} element={prop.component} key={key} />
    ));
  };

  return (
    <div className="flex h-full w-full">
      <Sidebar open={open} onClose={() => setOpen(false)} />
      {/* Navbar & Main Content */}
      <div className="h-full w-full bg-lightPrimary ">
        {/* Main Content */}
        <main
          className={`mx-2 h-full flex-none transition-all md:pr-2 xl:ml-[313px]`}
        >
          {/* Routes */}
          <div className="h-full">
            <Navbar
              onOpenSidenav={() => setOpen(true)}
              brandText={currentRoute}
              {...props}
            />
            <div className="pt-5 mx-auto mb-auto h-full min-h-[84vh] p-2 md:pr-2">
              <Routes>
                {getRoutes(UserRoutes)}
                <Route
                  path="/"
                  element={<Navigate to="/user/default" replace />}
                />
              </Routes>
            </div>
            <Footer />
          </div>
        </main>
      </div>
    </div>
  );
}

