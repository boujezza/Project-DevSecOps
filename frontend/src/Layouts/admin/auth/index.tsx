import Footer from "../../../Components/Admin-dashboard/Components/footer/footer";
import { Link, Routes, Route, Navigate } from "react-router-dom";
import adminRoutes from "../../../Routes/adminRoutes";

export default function AuthLayout() {
  const getRoutes = (routes: typeof adminRoutes): JSX.Element[] => {
    return routes
      .filter((prop) => prop.layout === "/auth") // Filter routes with layout "/auth"
      .map((prop, key) => (
        <Route path={`/${prop.path}`} element={prop.component} key={key} />
      ));
  };
  return (
    <div>
      <div className="relative float-right h-full min-h-screen w-full !bg-white dark:!bg-navy-900">
        <main className={`mx-auto min-h-screen`}>
          <div className="relative flex">
            <div className="mx-auto flex min-h-full w-full flex-col justify-start pt-12 md:max-w-[75%] lg:h-screen lg:max-w-[1013px] lg:px-8 lg:pt-0 xl:h-[100vh] xl:max-w-[1383px] xl:px-0 xl:pl-[70px]">
              <div className="mb-auto flex flex-col pl-5 pr-5 md:pr-0 md:pl-12 lg:max-w-[48%] lg:pl-0 xl:max-w-full">
                
                <Routes>
                  {getRoutes(adminRoutes)}
                  <Route
                    path="/"
                    element={<Navigate to="/auth/admin-Login" replace />}
                  />
                </Routes>
              </div>
              <Footer />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
