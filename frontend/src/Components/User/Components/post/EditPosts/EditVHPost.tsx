// import React, { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import { axiosPrivate } from "../../../../../api/auth";

// const EditVHPost = () => {
//   const { id } = useParams<{ id: string }>();
//   const [post, setPost] = useState(null);

//   useEffect(() => {
//     const fetchPostDetails = async () => {
//       try {
//         const response = await axiosPrivate.get(
//           `http://localhost:3000/api/v1/posts/${id}`,
//           {
//             headers: { "Content-Type": "application/json" },
//           }
//         );
//         console.log(response);
//         setPost(response.data);
//       } catch (error) {
//         console.error("Failed to fetch post details", error);
//       }
//     };

//     fetchPostDetails();
//   }, [id]);

//   if (!post) {
//     return <div>Loading...</div>;
//   }

//   return (
//     <div>
//       <h1>Edit Vehicle Post</h1>
//       {/* Render form to edit post */}
//       {/* For example:
//       <input value={post.title} onChange={(e) => setPost({...post, title: e.target.value})} />
//       */}
//     </div>
//   );
// };


// export default EditVHPost;


import React from 'react'

const EditVHPost = () => {
  return (
    <div>EditVHPost</div>
  )
}

export default EditVHPost