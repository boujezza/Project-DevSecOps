// import React, { useState } from "react";
// import { useLocation, useNavigate, useParams } from "react-router-dom";
// import { axiosPrivate } from "../../../../../api/auth";
// import { REPostDetails } from "../../../../../Types/postsDataTypes";

// const EditREPost: React.FC = () => {
//   const { id } = useParams<{ id: string }>();
//   const location = useLocation();
//   const navigate = useNavigate();
//   const [post, setPost] = useState<REPostDetails | null>(
//     location.state?.post || null
//   );

//   console.log("Location state:", location.state);

//   if (!post) {
//     return <div>Post details are not available</div>;
//   }

//   const handleChange = (
//     e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
//   ) => {
//     const { name, value } = e.target;
//     setPost((prevPost) => (prevPost ? { ...prevPost, [name]: value } : null));
//   };

//   const handleSave = async () => {
//     try {
//       await axiosPrivate.put(`/api/v1/posts/${id}`, post, {
//         headers: { "Content-Type": "application/json" },
//       });
//       navigate(`/user/user-posts`);
//     } catch (error) {
//       console.error("Failed to save post details", error);
//     }
//   };

//   return (
//     <div className="container mx-auto p-4">
//       <h1 className="text-2xl font-bold mb-4">Edit Real Estate Post</h1>
//       {post && (
//         <form className="space-y-4">
//           <div>
//             <label className="block text-sm font-medium text-gray-700">
//               Title
//             </label>
//             <input
//               type="text"
//               name="Name"
//               value={post.FullName}
//               onChange={handleChange}
//               className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
//             />
//           </div>
//           <div>
//             <label className="block text-sm font-medium text-gray-700">
//               Description
//             </label>
//             <textarea
//               name="description"
//               value={post.description}
//               onChange={handleChange}
//               rows={4}
//               className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
//             />
//           </div>
//           <div>
//             <label className="block text-sm font-medium text-gray-700">
//               Price
//             </label>
//             <input
//               type="number"
//               name="SalePrice"
//               value={post.SalePrice}
//               onChange={handleChange}
//               className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
//             />
//           </div>
//           <div>
//             <label className="block text-sm font-medium text-gray-700">
//               Space
//             </label>
//             <input
//               type="number"
//               name="Space"
//               value={post.Space}
//               onChange={handleChange}
//               className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
//             />
//           </div>
//           <div>
//             <label className="block text-sm font-medium text-gray-700">
//               Address
//             </label>
//             <input
//               type="text"
//               name="address"
//               value={post.address}
//               onChange={handleChange}
//               className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
//             />
//           </div>
//           <div>
//             <label className="block text-sm font-medium text-gray-700">
//               Phone
//             </label>
//             <input
//               type="text"
//               name="phone"
//               value={post.phone}
//               onChange={handleChange}
//               className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
//             />
//           </div>
//           <div>
//             <label className="block text-sm font-medium text-gray-700">
//               Category
//             </label>
//             <input
//               type="text"
//               name="category"
//               value={post.category}
//               onChange={handleChange}
//               className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
//             />
//           </div>
//           <div>
//             <label className="block text-sm font-medium text-gray-700">
//               Sub-Category
//             </label>
//             <input
//               type="text"
//               name="subCategory"
//               value={post.subCategory}
//               onChange={handleChange}
//               className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
//             />
//           </div>
//           <button
//             type="button"
//             onClick={handleSave}
//             className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
//           >
//             Save
//           </button>
//         </form>
//       )}
//     </div>
//   );
// };

// export default EditREPost;
import React from 'react'

const EditREPost = () => {
  return (
    <div>EditREPost</div>
  )
}

export default EditREPost
