// // import React from "react";
// // import { IoTrash } from "react-icons/io5";
// // import { Message as MessageType } from "../../../Types/ChatTypes";
// // import Avatar from "../../../img/Avatar.png";

// // interface Props {
// //   msg: MessageType;
// //   onDelete: (id: string) => void;
// //   receiverProfilePicUrl: string; // Add this line
// // }

// // const Message: React.FC<Props> = ({ msg, onDelete, receiverProfilePicUrl }) => {
// //   // Set the profile picture based on the sender
// //   const profilePicture =
// //     msg.senderName !== "You" ? receiverProfilePicUrl || Avatar : Avatar;

// //   return (
// //     <div
// //       key={msg.id}
// //       className={`flex items-end space-x-2 ${
// //         msg.senderName === "You" ? "justify-end" : ""
// //       }`}
// //     >
// //       {msg.senderName !== "You" && (
// //         <img
// //           src={profilePicture}
// //           alt={msg.senderName}
// //           className="w-10 h-10 rounded-full"
// //         />
// //       )}
// //       <div>
// //         <div
// //           className={`p-3 rounded-lg shadow ${
// //             msg.senderName === "You"
// //               ? "bg-yellow-500 text-white"
// //               : "bg-gray-200"
// //           }`}
// //         >
// //           <p>{msg.content}</p>
// //         </div>
// //         <div className="text-xs text-gray-500">
// //           {msg.timestamp} {msg.status}
// //         </div>
// //       </div>
// //       {msg.senderName === "You" && (
// //         <button onClick={() => onDelete(msg.id)} className="text-red-500 mb-4">
// //           <IoTrash />
// //         </button>
// //       )}
// //     </div>
// //   );
// // };

// // export default Message;

// import React from "react";
// import { IoTrash } from "react-icons/io5";
// import { Message as MessageType } from "../../../Types/ChatTypes";
// import Avatar from "../../../img/Avatar.png";

// interface Props {
//   msg: MessageType;
//   onDelete: (id: string) => void;
//   receiverProfilePicUrl: string;
// }

// const Message: React.FC<Props> = ({ msg, onDelete, receiverProfilePicUrl }) => {
//   // Set the profile picture based on the sender
//   const profilePicture =
//     msg.senderName !== "You" ? receiverProfilePicUrl || Avatar : Avatar;
//       const status = msg.senderName === "You"  ? "Sent" : "Received";


//   return (
//     <div
//       className={`chat ${msg.senderName === "You" ? "chat-end" : "chat-start"}`}
//     >
//       <div className="flex items-end space-x-3">
//         {msg.senderName !== "You" && (
//           <img
//             src={profilePicture}
//             alt={msg.senderName}
//             className="w-10 h-10 rounded-full"
//           />
//         )}
//         <div>
//           <div className="chat-header flex items-center"></div>
//           <div
//             className={`chat-bubble ${
//               msg.senderName === "You"
//                 ? "bg-yellow-500 text-white"
//                 : "bg-yellow-500 text-white"
//             }`}
//           >
//             {msg.text}
//           </div>
//           <div className="flex items-center text-xs text-gray-500">
//             <div className="chat-footer opacity-50 mr-2">{status}</div>
//             {msg.senderName === "You" && (
//               <time className="opacity-50">{msg.timestamp}</time>
//             )}
//             {msg.senderName !== "You" ? (
//               <>
//                 {msg.senderName}
//                 <time className="text-xs opacity-50 ml-2">{msg.timestamp}</time>
//               </>
//             ) : null}
//             {msg.senderName === "You" && (
//               <button
//                 onClick={() => onDelete(msg.id)}
//                 className="text-red-500 ml-2"
//               >
//                 <IoTrash />
//               </button>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Message;

import React from "react";
import { IoTrash } from "react-icons/io5";
import { Message as MessageType } from "../../../Types/ChatTypes";
import Avatar from "../../../img/Avatar.png";

interface Props {
  msg: MessageType;
  onDelete: (id: string) => void;
  receiverProfilePicUrl: string;
}

const Message: React.FC<Props> = ({ msg, onDelete, receiverProfilePicUrl }) => {
  const profilePicture =
    msg.senderName !== "You" ? receiverProfilePicUrl || Avatar : Avatar;
  const status = msg.senderName === "You" ? "Sent" : "Received";

  return (
    <div
      className={`chat ${msg.senderName === "You" ? "chat-end" : "chat-start"}`}
    >
      <div className="flex items-end space-x-3">
        {msg.senderName !== "You" && (
          <img
            src={profilePicture}
            alt={msg.senderName}
            className="w-10 h-10 rounded-full"
          />
        )}
        <div>
          <div className="chat-header flex items-center"></div>
          <div
            className={`chat-bubble ${
              msg.senderName === "You"
                ? "bg-yellow-500 text-white"
                : "bg-yellow-500 text-white"
            }`}
          >
            {msg.text} {/* Ensure the message text is accessed correctly */}
          </div>
          <div className="flex items-center text-xs text-gray-500">
            <div className="chat-footer opacity-50 mr-2">{status}</div>
            {msg.senderName === "You" && (
              <time className="opacity-50">{msg.timestamp}</time>
            )}
            {msg.senderName !== "You" ? (
              <>
                {msg.senderName}
                <time className="text-xs opacity-50 ml-2">{msg.timestamp}</time>
              </>
            ) : null}
            {msg.senderName === "You" && (
              <button
                onClick={() => onDelete(msg.id)}
                className="text-red-500 ml-2"
              >
                <IoTrash />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Message;




