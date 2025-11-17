// import React, { useEffect } from "react";
// import { useLocation } from "react-router-dom";

// const GoogleLoginService: React.FC = () => {
//   const location = useLocation();

//   useEffect(() => {
//     const fetchTokens = async () => {
//       const queryParams = new URLSearchParams(location.search);
//       console.log("Query params:", queryParams.toString());

//       const accessToken = queryParams.get("accessToken");
//       console.log("Access Token:", accessToken);

//       const refreshToken = queryParams.get("refreshToken");
//       console.log("Refresh Token:", refreshToken);

//       if (accessToken && refreshToken) {
//         sessionStorage.setItem("accessToken", accessToken);
//         sessionStorage.setItem("refreshToken", refreshToken);

//         window.location.href = "/";
//       }
//     };

//     fetchTokens();
//   }, [location]);

//   return <div>Loading...</div>;
// };

// export default GoogleLoginService;
import React from 'react'

const GoogleLoginService = () => {
  return (
    <div>GoogleLoginService</div>
  )
}

export default GoogleLoginService