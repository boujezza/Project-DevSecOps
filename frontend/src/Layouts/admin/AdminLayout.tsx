import React from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import Navbar from "../../Components/Admin-dashboard/Components/navbar";
import Footer from "../../Components/Admin-dashboard/Components/footer/footer";
import adminRoutes from "../../Routes/adminRoutes"
import Sidebar from "../../Components/Admin-dashboard/Components/sidebar";

export default function AdminLayout(props: { [x: string]: any }) {
  const location = useLocation();
  const [open, setOpen] = React.useState(true);
  const [currentRoute, setCurrentRoute] = React.useState("Main Dashboard")

  React.useEffect(() => {
    window.addEventListener("resize", () =>
      window.innerWidth < 1200 ? setOpen(false) : setOpen(true)
    );
  }, []);

  React.useEffect(() => {
    // Update the current route based on the location
    const activeRoute = adminRoutes.find(route => location.pathname.includes(route.path));
    if (activeRoute) {
           setCurrentRoute(activeRoute.name);

    }
  }, [location.pathname]);

  const getRoutes = (routes: typeof adminRoutes): JSX.Element[] => {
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
          className={`mx-[12px] h-full flex-none transition-all md:pr-2 xl:ml-[313px]`}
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
                {getRoutes(adminRoutes)}
                <Route
                  path="/"
                  element={<Navigate to="/admin/default" replace />}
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