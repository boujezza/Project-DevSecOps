import React from "react";
import { Link, useLocation } from "react-router-dom";
import DashIcon from "../../../../Admin-dashboard/Components/icons/DashIcon";

export const Links = (props: { routes: RoutesType[] }): JSX.Element => {
  // Chakra color mode
  let location = useLocation();

  const { routes } = props;

  // verifies if routeName is the one active (in browser input)
  const activeRoute = (routeName: string) => {
    return location.pathname.includes(routeName);
  };

  const createLinks = (routes: RoutesType[]) => {
    return routes.map((route, index) => {
      if (route.layout === "/user" ) {
        return (
          <Link key={index} to={route.layout + "/" + route.path}>
            <div className="relative mb-3 flex items-center hover:cursor-pointer">
              <li
                className="my-[3px] flex cursor-pointer items-center text-xl  px-8"
                key={index}
              >
                <span
                  className={`${
                    activeRoute(route.path) === true
                      ? "font-bold text-yellow-500 "
                      : "font-medium text-black"
                  }`}
                >
                  {route.icon ? route.icon : <DashIcon />}
                </span>
                <p
                  className={`leading-1 ml-4 flex ${
                    activeRoute(route.path) === true
                      ? "font-bold text-yellow-500 "
                      : "font-medium text-black"
                  }`}
                >
                  {route.name}
                </p>
              </li>
              {activeRoute(route.path) ? (
                <div className="absolute right-0 top-px h-9 w-1 rounded-lg bg-yellow-500 " />
              ) : null}
            </div>
          </Link>
        );
      }
    });
  };

  return <>{createLinks(routes)}</>;
};

export default Links;

/*import React from "react";
import { Link } from "react-router-dom";
import settings from '../../img/settings.png'
import security from "../../img/security.png";
import online from "../../img/online.png";
import creditCard from "../../img/creditCard.png";
import touch from "../../img/touch.png";



interface UserSideBarProps {
  activepage?: string;
}

const UserSideBar: React.FC<UserSideBarProps> = ({ activepage }) => {
  return (
    <div className="text-black h-96 w-64 space-y-2 p-5">
      {/* Navigation link for Account Settings
      <Link
        to="/userProfile/accountSettings"
        className={`block p-2 rounded-lg ${
          activepage === "accountsettings"
            ? "bg-yellow-400"
            : "hover:bg-yellow-400"
        }`}
      >
        <div className="flex flex-row items-center gap-4 ">
          <img src={settings} alt="settings" />
          <span>Account Settings</span>
        </div>
      </Link>

      <Link
        to="/userProfile/ConnectionAndSecurity"
        className={`block p-2 rounded-lg ${
          activepage === "ConnectionAndSecurity"
            ? "bg-yellow-400"
            : "hover:bg-yellow-400"
        }`}
      >
        <div className="flex flex-row items-center gap-4">
          <img src={security} alt="security" />
          <span>Connection And Security</span>
        </div>
      </Link>

      <Link
        to="/userProfile/PaymentsAndDisbursements"
        className={`block p-2 rounded-lg ${
          activepage === "PaymentsAndDisbursements"
            ? "bg-yellow-400"
            : "hover:bg-yellow-400"
        }`}
      >
        <div className="flex flex-row items-center gap-4">
          <img src={creditCard} alt="hand" />
          <span>Payments And Disbursements</span>
        </div>
      </Link>

      <Link
        to="/userProfile/favorites"
        className={`block p-2 rounded-lg ${
          activepage === "favorites" ? "bg-yellow-400" : "hover:bg-yellow-400"
        }`}
      >
        <div className="flex flex-row items-center gap-4">
          <img src={touch} alt="touch" />
          <span>Favorites</span>
        </div>
      </Link>

      <Link
        to="/userProfile/posts"
        className={`block p-2 rounded-lg ${
          activepage === "posts" ? "bg-yellow-400" : "hover:bg-yellow-400"
        }`}
      >
        <div className="flex flex-row items-center gap-4">
          <img src={online} alt="online" />
          <span>Posts</span>
        </div>
      </Link>
    </div>
  );
};

export default UserSideBar;*/
