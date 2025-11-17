// import React, { useState, useEffect, useContext } from "react";
// import { Link } from "react-router-dom";
// import Avatar from "../../../img/Avatar.png";
// import { axiosPrivate } from "../../../api/auth";
// import { useUser } from "../../../Context/UserContext";
// import { AuthContext } from "../../../Context/AuthContext";
// import { BsChat } from "react-icons/bs";
// import axios from "axios";

// interface Chat {
//   _id: string;
//   members: string[];
//   postId: string;
//   category: string;
//   conversationTitle: string;
//   lastMessage?: string;
//   authorName?: string;
//   receiverFirstName?: string;
//   receiverLastName?: string;
//   receiverProfilePicUrl?: string;
// }

// const ChatList: React.FC = () => {
//   const [chats, setChats] = useState<Chat[]>([]);
//   const { getUserInfoById } = useUser();
//   const { userId } = useContext(AuthContext)!;
//   const [loading, setLoading] = useState<boolean>(true);
//   const [error, setError] = useState<string | null>(null);

//   useEffect(() => {
//     const fetchChats = async () => {
//       try {
//         const response = await axiosPrivate.get<{ data: Chat[] }>(
//           "http://localhost:3000/api/v1/chat/userChat"
//         );
//         console.log("Response:", response);
//         const chatData = response.data.data;

//         const chatDetails = await Promise.all(
//           chatData.map(async (chat) => {
//             const otherUserId = chat.members.find((id) => id !== userId);
//             console.log("receiver id:", otherUserId);

//             if (!otherUserId) {
//               console.error(
//                 `Could not determine other user ID for chat: ${chat._id}`
//               );
//               return chat;
//             }

//             try {
//               const postResponse = await axiosPrivate.get(
//                 `http://localhost:3000/api/v1/posts/${chat.postId}`
//               );
//               console.log("Post Response:", postResponse);
//               console.log("postId:", chat.postId);
//               const category = postResponse.data.data.category;
//               console.log("Category:", category)

//               const conversationTitle = `${postResponse.data.data.subCategory}, ${postResponse.data.data.address.city}`;
//               console.log("conversationTitle:", conversationTitle);

//               const receiverInfo = await getUserInfoById(otherUserId);
//               console.log("otherUser info:", receiverInfo);
//               if (!receiverInfo) {
//                 console.error(
//                   `Could not fetch user info for ID: ${otherUserId}`
//                 );
//                 return chat;
//               }

//               return {
//                 ...chat,
//                 conversationTitle,
//                 authorName: postResponse.data.data.Name,
//                 category,
//                 receiverFirstName: receiverInfo.firstname,
//                 receiverLastName: receiverInfo.lastname,
//                 receiverProfilePicUrl: receiverInfo.profilePicUrl,
//               };
//             } catch (error) {
//               console.error("Error fetching chat details:", error);
//               return chat;
//             }
//           })
//         );

//         setChats(chatDetails);
//         setLoading(false);
//       } catch (err: any) {
//         if (axios.isAxiosError(err)) {
//           setError(
//             `Error: ${err.response?.status} ${err.response?.statusText}`
//           );
//         } else {
//           setError(err.message);
//         }
//         setLoading(false);
//       }
//     };

//     fetchChats();
//   }, [userId, getUserInfoById]);

//   if (loading) return <p>Loading chats...</p>;
//   if (error) return <p>Error loading chats: {error}</p>;

//   const chatListHeader = (
//     <div className="flex flex-row gap-4 mb-1 py-4">
//       <BsChat className="w-8 h-8 " />
//       <span className="text-2xl font-bold block">Chats</span>
//     </div>
//   );

//   return (
//     <div className="h-full overflow-y-auto p-4 bg-gray-100">
//       {chats.length === 0 ? (
//         <p className="text-gray-500 text-center flex items-center justify-center mt-10">
//           No conversations yet. Select a property to start a conversation.
//         </p>
//       ) : (
//         <>
//           {chatListHeader}
//           {chats.map((chat) => (
//             <Link
//               key={chat._id}
//               to={`/chat/${chat._id}?postId=${chat.postId}&category=${chat.category}&receiverFirstName=${chat.receiverFirstName}&receiverLastName=${chat.receiverLastName}&receiverProfilePicUrl=${chat.receiverProfilePicUrl}`}
//               className="block p-4 mb-2 bg-white hover:bg-gray-200 rounded-lg shadow-md transition duration-300 ease-in-out"
//             >
//               <div className="flex flex-row items-center gap-4">
//                 <img
//                   src={chat.receiverProfilePicUrl || Avatar}
//                   alt="Chat"
//                   className="w-12 h-12 rounded-full"
//                 />
//                 <div>
//                   <span className="font-bold text-lg text-gray-900">
//                     {chat.receiverFirstName} {chat.receiverLastName}
//                   </span>
//                   <br />
//                   <span className="text-gray-700">
//                     {chat.conversationTitle}
//                   </span>
//                   <br />
//                 </div>
//               </div>
//             </Link>
//           ))}
//         </>
//       )}
//     </div>
//   );
// };

// export default ChatList;

import React, { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import Avatar from "../../../img/Avatar.png";
import { axiosPrivate } from "../../../api/auth";
import { useUser } from "../../../Context/UserContext";
import { AuthContext } from "../../../Context/AuthContext";
import { BsChat } from "react-icons/bs";
import axios from "axios";
import Pusher from "pusher-js";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css"; // Import toastify CSS
import BASE_URL from "../../../config";
interface Chat {
  _id: string;
  members: string[];
  postId: string;
  category: string;
  conversationTitle: string;
  lastMessage?: string;
  authorName?: string;
  receiverFirstName?: string;
  receiverLastName?: string;
  receiverProfilePicUrl?: string;
}

const ChatList: React.FC = () => {
  const [chats, setChats] = useState<Chat[]>([]);
  const { getUserInfoById } = useUser();
  const { userId } = useContext(AuthContext)!;
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchChats = async () => {
      try {
        const response = await axiosPrivate.get<{ data: Chat[] }>(
          `${BASE_URL}/api/v1/chat/userChat`
        );
        const chatData = response.data.data;

        const chatDetails = await Promise.all(
          chatData.map(async (chat) => {
            const otherUserId = chat.members.find((id) => id !== userId);

            if (!otherUserId) {
              console.error(
                `Could not determine other user ID for chat: ${chat._id}`
              );
              return chat;
            }

            try {
              const postResponse = await axiosPrivate.get(
                `${BASE_URL}/api/v1/posts/${chat.postId}`
              );

              const category = postResponse.data.data.category;
              const conversationTitle = `${postResponse.data.data.subCategory}, ${postResponse.data.data.Address.city}`;

              const receiverInfo = await getUserInfoById(otherUserId);
              if (!receiverInfo) {
                console.error(
                  `Could not fetch user info for ID: ${otherUserId}`
                );
                return chat;
              }

              return {
                ...chat,
                conversationTitle,
                authorName: postResponse.data.data.Name,
                category,
                receiverFirstName: receiverInfo.firstname,
                receiverLastName: receiverInfo.lastname,
                receiverProfilePicUrl: receiverInfo.profilePicUrl,
              };
            } catch (error) {
              console.error("Error fetching chat details:", error);
              return chat;
            }
          })
        );

        setChats(chatDetails);
        setLoading(false);
      } catch (err: any) {
        console.error("Error fetching chats:", err);
        setLoading(false);
        setError(err.message || "Failed to fetch chats");
      }
    };

    fetchChats();
  }, [userId, getUserInfoById]);

  useEffect(() => {
    console.log("Setting up Pusher...");
    const pusher = new Pusher(process.env.REACT_APP_PUSHER_APP_KEY!, {
      cluster: process.env.REACT_APP_PUSHER_APP_CLUSTER!,
    });

    const channel = pusher.subscribe("notifications");
    channel.bind(
      "new-message",
      (data: { targetId: string; message: string }) => {
        console.log("New message received:", data.message); // Log the message
        toast.info(`New message: ${data.message}`); // Show toast notification
        // For example, fetch new chats after receiving a new message
        // fetchChats();
      }
    );

    return () => {
      console.log("Cleaning up Pusher...");
      channel.unbind_all();
      channel.unsubscribe();
      pusher.disconnect();
    };
  }, []);

  if (loading) return <p>Loading chats...</p>;
  if (error) return <p>Error loading chats: {error}</p>;

  const chatListHeader = (
    <div className="flex flex-row gap-4 mb-1 py-4">
      <BsChat className="w-8 h-8 " />
      <span className="text-2xl font-bold block">Chats</span>
    </div>
  );

  return (
    <div className="h-full overflow-y-auto p-4 bg-gray-100">
      {chats.length === 0 ? (
        <p className="text-gray-500 text-center flex items-center justify-center mt-10">
          No conversations yet. Select a property to start a conversation.
        </p>
      ) : (
        <>
          {chatListHeader}
          {chats.map((chat) => (
            <Link
              key={chat._id}
              to={`/chat/${chat._id}?postId=${chat.postId}&category=${chat.category}&receiverFirstName=${chat.receiverFirstName}&receiverLastName=${chat.receiverLastName}&receiverProfilePicUrl=${chat.receiverProfilePicUrl}`}
              className="block p-4 mb-2 bg-white hover:bg-gray-200 rounded-lg shadow-md transition duration-300 ease-in-out"
            >
              <div className="flex flex-row items-center gap-4">
                <img
                  src={chat.receiverProfilePicUrl || Avatar}
                  alt="Chat"
                  className="w-12 h-12 rounded-full"
                />
                <div>
                  <span className="font-bold text-lg text-gray-900">
                    {chat.receiverFirstName} {chat.receiverLastName}
                  </span>
                  <br />
                  <span className="text-gray-700">
                    {chat.conversationTitle}
                  </span>
                  <br />
                </div>
              </div>
            </Link>
          ))}
        </>
      )}
    </div>
  );
};

export default ChatList;
