// import { useState, useEffect } from "react";
// import RECards from "./Components/RECards";
// import VHCards from "./Components/VHCards";

// const Posts = () => {
//   const [filters, setFilters] = useState({
//     action: "", 
//   });

//   const handleActionFilter = (
//     action: string,
//     event?: React.MouseEvent<HTMLAnchorElement, MouseEvent>
//   ) => {
//     if (event) {
//       event.preventDefault(); 
//     }
//     setFilters({
//       ...filters,
//       action,
//     });
//   };


//   useEffect(() => {
//     handleActionFilter("");
//   }, []);

//   return (
//     <div className=" md:ml-20">
//       <div className="mb-4 mt-5 flex flex-col justify-between md:flex-row md:items-center">
        
//         <ul className="mt-4 flex items-center justify-between md:mt-0 md:justify-center md:!gap-5 2xl:!gap-12">
//           <li>
//             <a
//               className="text-base font-medium text-brand-500 hover:text-brand-500 "
//               href=" "
//               onClick={(event) => handleActionFilter("", event)}
//             >
//               All
//             </a>
//           </li>
//           <li>
//             <a
//               className="text-base font-medium text-brand-500 hover:text-brand-500 "
//               href=" "
//               onClick={(event) => handleActionFilter("rent", event)}
//             >
//               Rent
//             </a>
//           </li>
//           <li>
//             <a
//               className="text-base font-medium text-brand-500 hover:text-brand-500 "
//               href=" "
//               onClick={(event) => handleActionFilter("sell", event)}
//             >
//               Sell
//             </a>
//           </li>
//         </ul>
//       </div>
//       <div>
//         <div className="mb-5 mt-5 flex items-center justify-between px-[26px]">
//           <h4 className="text-2xl font-bold text-navy-700">
//             Real Estate Posts
//           </h4>
//         </div>
//         <div>
//           <RECards filters={filters} />
//         </div>
//       </div>

//       <div>
//         <div className="mb-5 mt-5 flex items-center justify-between px-[26px]">
//           <h4 className="text-2xl font-bold text-navy-700">Vehicle Posts</h4>
//         </div>
//         <div>
//           <VHCards filters={filters} />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Posts;

import  {useState} from 'react'
import RECards from './Components/RECards';

const REPosts = () => {
   const [filters, setFilters] = useState({
   action: "", 
  });

  return (
    <div>
      <h1 className='text-center text-black text-2xl font-semibold pb-10'> All Real Estate Posts for Sale and Rent</h1>
      <RECards filters={filters} />
    </div>
  );
}

export default REPosts;
