// import React, { useState, useEffect } from "react";

// const AsyncReclaim = ({
//   reclamations,
//   rec,
//   handleMarkAsResolved,
//   handleDeleteReclamation,
//   getUserInfoById,
// }) => {
//   const [userInfo, setUserInfo] = useState(null);

//   useEffect(() => {
//     const fetchData = async () => {
//       const info = await getUserInfoById(rec._id);
//       setUserInfo(info);
//     };
//     fetchData();
//   }, [rec._id, getUserInfoById]);

//   return (
//     <tr key={rec._id}>
//       <td className="py-2 px-4 border-b">{rec.fullname}</td>
//       <td className="py-2 px-4 border-b">{rec.email}</td>
//       <td className="py-2 px-4 border-b">{rec.text}</td>
//       <td className="py-2 px-4 border-b">
//         {userInfo && (
//           <img
//             src={userInfo.profilePicUrl}
//             alt="Profile"
//             className="w-10 h-10 rounded-full"
//           />
//         )}
//       </td>
//       <td className="py-2 px-4 border-b">
//         <button
//           onClick={() => handleMarkAsResolved(rec._id)}
//           className="bg-lime-500 text-white px-4 py-2 mr-2 rounded"
//         >
//           Mark as Resolved
//         </button>
//         <button
//           onClick={() => handleDeleteReclamation(rec._id)}
//           className="bg-red-500 text-white px-4 py-2 rounded"
//         >
//           Archive
//         </button>
//       </td>
//     </tr>
//   );
// };

// export default AsyncReclaim;
import React from 'react'

const AsyncReclaim = () => {
  return (
    <div>AsyncReclaim</div>
  )
}

export default AsyncReclaim
