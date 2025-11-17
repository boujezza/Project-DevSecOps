// import React from "react";
// import { Link } from "react-router-dom";
// import { IoArchive } from "react-icons/io5";


// interface Props {
//   postId: string | null;
//   category: string;
//   receiverFirstName: string | null;
//   receiverLastName: string | null;
//   receiverProfilePicUrl: string;
//   onArchive: () => void;
// }

// const ChatHeader: React.FC<Props> = ({
//   postId,
//   category,
//   receiverFirstName,
//   receiverLastName,
//   receiverProfilePicUrl,
//   onArchive,
// }) => {
//   const getPostPath = () => {
//     switch (category) {
//       case "realEstate":
//         return `/real-estate/listing/${postId}`;
//       case "vehicle":
//         return `/vehicle/listing/${postId}`;
//       default:
//         return "";
//     }
//   };

//   return (
//     <div className="flex justify-between items-center py-4 pb-1 ">
//       <div className="flex items-center">
//         <img
//           src={receiverProfilePicUrl}
//           alt={`${receiverFirstName} ${receiverLastName}`}
//           className="w-12 h-12 rounded-full mr-4"
//         />
//         <div>
//           <h2 className="text-2xl font-bold block">{`${receiverFirstName} ${receiverLastName}`}</h2>
//         </div>
//       </div>
//       <Link
//         to={getPostPath()}
//         className="text-yellow-500 text-lg font-semibold hover:underline"
//       >
//         View Post
//       </Link>
//       <button onClick={onArchive} className="text-gray-500 hover:text-gray-700">
//         <IoArchive className="text-xl" />
//       </button>
//     </div>
//   );
// };

// export default ChatHeader;

import React from "react";
import { Link } from "react-router-dom";
import Avatar from "../../../img/Avatar.png"

interface ChatHeaderProps {
  postId: string | null;
  category: string;
  receiverFirstName: string | null;
  receiverLastName: string | null;
  receiverProfilePicUrl: string; 
  onArchive: () => void;
}

const ChatHeader: React.FC<ChatHeaderProps> = ({
  postId,
  category,
  receiverFirstName,
  receiverLastName,
  receiverProfilePicUrl,
  onArchive,
}) => {
  const getPostPath = () => {
    switch (category) {
      case "realEstate":
        return `/real-estate/listing/${postId}`;
      case "vehicle":
        return `/vehicle/listing/${postId}`;
      default:
        return "";
    }
  }
  return (
    <div className="flex items-center justify-between p-4 bg-white border-b shadow">
      <div className="flex items-center space-x-3">
        <img
          src={receiverProfilePicUrl}
          alt={`${receiverFirstName} ${receiverLastName}`}
          className="w-10 h-10 rounded-full"
        />
        <div>
          <h2 className="text-lg font-semibold">
            {receiverFirstName} {receiverLastName}
          </h2>
          <Link
          to={getPostPath()}
          className="text-yellow-500 text-md hover:underline"
        >
          View Post
        </Link>
        </div>
      </div>
      <button
        onClick={onArchive}
        className="text-md text-yellow-500 hover:underline"
      >
        Archive
      </button>
    </div>
  );
};

export default ChatHeader;
