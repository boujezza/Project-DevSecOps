import React from "react";
import { useBreadcrumbs } from "../../Context/BreadCrumbsContext";
import { Link } from "react-router-dom";

const Breadcrumbs: React.FC = () => {
  const { breadcrumbs } = useBreadcrumbs();

  return (
    <div className="text-sm breadcrumbs text-md ">
      <ul>
        {breadcrumbs.map((breadcrumb, index) => {
          const last = index === breadcrumbs.length - 1;
          return (
            <li key={breadcrumb.path}>
              {last ? (
                <span>{breadcrumb.label}</span>
              ) : (
                <Link to={breadcrumb.path} className="hover:text-yellow-500">
                  {breadcrumb.label}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default Breadcrumbs;
