import React, { useEffect, useState } from "react";
import {
  getReclamations,
  markAsResolved,
  deleteReclamation,
} from "../../../../services/Reclamation/ReclamationService";
import { IoCheckmarkCircleSharp } from "react-icons/io5";
import { HiArchiveBoxArrowDown } from "react-icons/hi2";



interface Reclamation {
  _id: string;
  fullname: string;
  email: string;
  text: string;
  isTraited: boolean;
}

const Reclamations: React.FC = () => {
  const [reclamations, setReclamations] = useState<Reclamation[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      const data = await getReclamations();
      setReclamations(data);
    };
    fetchData();
  }, []);

  const handleMarkAsResolved = async (id: string) => {
    console.log("id reclaim", id);
    await markAsResolved(id);
    // Optionally, you can update the local state without refetching the data
    setReclamations(
      reclamations.map((rec) =>
        rec._id === id ? { ...rec, isTraited: true } : rec
      )
    );
  };

  const handleDeleteReclamation = async (id: string) => {
    console.log("id reclaim", id);
    await deleteReclamation(id);
    setReclamations(reclamations.filter((rec) => rec._id !== id));
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-semibold mb-4">Customer Complaints</h1>
      <table className="min-w-full bg-white">
        <thead className="bg-gray-100 text-gray-600">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Name
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Email
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Complaint Details
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {reclamations.map((rec) => (
            <tr key={rec._id}>
              <td className="py-2 px-4 border-b">{rec.fullname}</td>
              <td className="py-2 px-4 border-b">{rec.email}</td>
              <td className="py-2 px-4 border-b">{rec.text}</td>
              <td className="py-2 px-4 border-b">
                <button
                  onClick={() => handleMarkAsResolved(rec._id)}
                  className="text-lime-500  px-4 py-2  "
                >
                  <IoCheckmarkCircleSharp className="w-10 h-10" />
                </button>
                <button
                  onClick={() => handleDeleteReclamation(rec._id)}
                  className="text-red-500  px-4 py-2 rounded"
                >
                  <HiArchiveBoxArrowDown className="w-10 h-10"/>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Reclamations;


// import React, { useEffect, useState } from "react";
// import {
//   getReclamations,
//   markAsResolved,
//   deleteReclamation,
// } from "../../../../services/Reclamation/ReclamationService";
// import { useUser } from "../../../../../Context/UserContext";

// interface Reclamation {
//   _id: string;
//   fullname: string;
//   email: string;
//   text: string;
//   isTraited: boolean;
// }

// const Reclamations: React.FC = () => {
//   const { getUserInfoById } = useUser(); // Accessing getUserInfoById from the UserContext
//   const [reclamations, setReclamations] = useState<Reclamation[]>([]);

//   useEffect(() => {
//     const fetchData = async () => {
//       const data = await getReclamations();
//       setReclamations(data);
//     };
//     fetchData();
//   }, []);

//   const handleMarkAsResolved = async (id: string) => {
//     console.log("id reclaim", id);
//     await markAsResolved(id);
//     // Optionally, you can update the local state without refetching the data
//     setReclamations(
//       reclamations.map((rec) =>
//         rec._id === id ? { ...rec, isTraited: true } : rec
//       )
//     );
//   };

//   const handleDeleteReclamation = async (id: string) => {
//     console.log("id reclaim", id);
//     await deleteReclamation(id);
//     setReclamations(reclamations.filter((rec) => rec._id !== id));
//   };

//   return (
//     <div className="container mx-auto p-4">
//       <h1 className="text-2xl font-semibold mb-4">Customer Complaints</h1>
//       <table className="min-w-full bg-white">
//         <thead className="bg-gray-100 text-gray-600">
//           <tr>
//             <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//               Name
//             </th>
//             <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//               Email
//             </th>
//             <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//               Complaint Details
//             </th>
//             <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//               Profile Picture
//             </th>
//             <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//               Actions
//             </th>
//           </tr>
//         </thead>
//         <tbody>
//           {reclamations.map(async (rec) => {
//             const userInfo = await getUserInfoById(rec._id);
//             return (
//               <tr key={rec._id}>
//                 <td className="py-2 px-4 border-b">{rec.fullname}</td>
//                 <td className="py-2 px-4 border-b">{rec.email}</td>
//                 <td className="py-2 px-4 border-b">{rec.text}</td>
//                 <td className="py-2 px-4 border-b">
//                   {userInfo && (
//                     <img
//                       src={userInfo.profilePicUrl}
//                       alt="Profile"
//                       className="w-10 h-10 rounded-full"
//                     />
//                   )}
//                 </td>
//                 <td className="py-2 px-4 border-b">
//                   <button
//                     onClick={() => handleMarkAsResolved(rec._id)}
//                     className="bg-lime-500 text-white px-4 py-2 mr-2 rounded"
//                   >
//                     Mark as Resolved
//                   </button>
//                   <button
//                     onClick={() => handleDeleteReclamation(rec._id)}
//                     className="bg-red-500 text-white px-4 py-2 rounded"
//                   >
//                     Archive
//                   </button>
//                 </td>
//               </tr>
//             );
//           })}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default Reclamations;

