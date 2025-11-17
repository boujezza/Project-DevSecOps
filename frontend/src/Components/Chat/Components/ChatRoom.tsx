// import React, { useState, useEffect, useContext, useRef } from "react";
// import { useParams, useLocation } from "react-router-dom";
// import { AuthContext } from "../../../Context/AuthContext";
// import { useAuth } from "../../../Hooks/AuthProvider";
// import { useNotifications } from "../../../Context/chat/NotificationContext";
// import { Message } from "../../../Types/ChatTypes";
// import { socket } from "../../services/socket";
// import ChatHeader from "./ChatHeader";
// import MessageList from "./MessageList";
// import MessageInput from "./MessageInput";
// import Avatar from "../../../img/Avatar.png";
// import {
//   fetchMessages,
//   createMessage,
//   deleteMessage,
//   archiveConversation,
// } from "../../services/Chat/ChatService"

// const ChatRoom: React.FC = () => {
//   const { conversationId } = useParams<{ conversationId: string }>();
//   const location = useLocation();
//   const PostId = new URLSearchParams(location.search).get("postId");
//   const Category = new URLSearchParams(location.search).get("category");
//   const receiverName = new URLSearchParams(location.search).get(
//     "receiverFirstName"
//   );
//   const receiverLastName = new URLSearchParams(location.search).get(
//     "receiverLastName"
//   );

//   const profilePicture = new URLSearchParams(location.search).get(
//     "receiverProfilePicUrl"
//   )|| Avatar;

//   const { userId } = useContext(AuthContext)!;
//   const [message, setMessage] = useState<string>("");
//   const [messages, setMessages] = useState<Message[]>([]);
//   const [isLoading, setIsLoading] = useState<boolean>(true);
//   const { userFirstName } = useAuth();
//   const { createNotification } = useNotifications();
//   const messageEndRef = useRef<HTMLDivElement>(null);

//   const scrollToBottom = () => {
//     messageEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   };

//   useEffect(() => {
//     const fetchMessagesData = async () => {
//       setIsLoading(true);
//       try {
//         const fetchedMessages = await fetchMessages(conversationId!, userId);
//         setMessages(fetchedMessages);
//         setIsLoading(false);
//       } catch (error) {
//         console.error("Failed to fetch messages:", error);
//       }
//     };

//     fetchMessagesData();
//     socket.emit("join_room", { room: conversationId });

//     socket.on("receive_message", (newMessage) => {
//       setMessages((prevMessages) => [
//         ...prevMessages,
//         {
//           ...newMessage,
//           senderName:
//             newMessage.senderId === userId ? "You" : newMessage.senderName,
//           senderImage:
//             newMessage.senderId === userId ? null : profilePicture,
//           status: newMessage.senderId === userId ? "Sent" : "Received",
//         },
//       ]);
//     });

//     return () => {
//       socket.off("receive_message");
//       socket.emit("leave_room", { room: conversationId });
//     };
//   }, [conversationId, userId]);

//   useEffect(scrollToBottom, [messages]);

//   const sendMessage = async () => {
//     if (message.trim()) {
//       const messageData = {
//         chatId: conversationId!,
//         text: message,
//       };

//       try {
//         const newMessage = await createMessage(messageData);

//         const messageToAdd: Message = {
//           ...newMessage,
//           senderId: userId,
//           senderName: userFirstName,
//           senderImage: profilePicture,
//           status: "Sent",
//         };

//         socket.emit("new_message", messageToAdd);

//         setMessages((prevMessages) => [...prevMessages, messageToAdd]);

//         const notificationData = {
//           type: "NEW_MESSAGE",
//           message: `${messageToAdd.senderName} sent you a message!`,
//           postId: PostId,
//           isRead: false,
//         };

//         createNotification(notificationData);

//         setMessage("");
//       } catch (error) {
//         console.error("Error sending message:", error);
//       }
//     }
//   };

//   const handleDeleteMessage = async (id: string) => {
//     try {
//       await deleteMessage(id);
//       setMessages((prevMessages) =>
//         prevMessages.filter((msg) => msg.id !== id)
//       );
//     } catch (error) {
//       console.error("Error deleting message:", error);
//     }
//   };

//   const handleArchiveConversation = async (conversationId: string) => {
//     try {
//       await archiveConversation(conversationId);
//     } catch (error) {
//       console.error("Error archiving conversation:", error);
//     }
//   };

//   if (!conversationId) {
//     return (
//       <div className="flex items-center justify-center h-screen bg-gray-100">
//         <p className="text-xl font-semibold text-gray-500">
//           Please select a conversation first
//         </p>
//       </div>
//     );
//   }

//   return (
//     <div className="flex flex-col p-4 h-full">
//       <ChatHeader
//         postId={PostId}
//         category={Category || ""}
//         receiverFirstName={receiverName}
//         receiverLastName={receiverLastName}
//         receiverProfilePicUrl={profilePicture}
//         onArchive={() => handleArchiveConversation(conversationId)}
//       />
//       <MessageList
//         messages={messages}
//         messageEndRef={messageEndRef}
//         onDelete={handleDeleteMessage}
//         receiverProfilePicUrl={profilePicture} // Pass this prop to MessageList
//       />
//       <MessageInput
//         message={message}
//         setMessage={setMessage}
//         sendMessage={sendMessage}
//       />
//     </div>
//   );
// };

// export default ChatRoom;

import React, { useState, useEffect, useContext, useRef } from "react";
import { useParams, useLocation } from "react-router-dom";
import { AuthContext } from "../../../Context/AuthContext";
import { useAuth } from "../../../Hooks/AuthProvider";
import { Message } from "../../../Types/ChatTypes";
import ChatHeader from "./ChatHeader";
import MessageList from "./MessageList";
import MessageInput from "./MessageInput";
import Avatar from "../../../img/Avatar.png";
import Pusher from "pusher-js";
import {
  fetchMessages,
  createMessage,
  deleteMessage,
  archiveConversation,
} from "../../services/Chat/ChatService";

const ChatRoom: React.FC = () => {
  const { conversationId } = useParams<{ conversationId: string }>();
  const location = useLocation();
  const PostId = new URLSearchParams(location.search).get("postId");
  const Category = new URLSearchParams(location.search).get("category");
  const receiverName = new URLSearchParams(location.search).get(
    "receiverFirstName"
  );
  const receiverLastName = new URLSearchParams(location.search).get(
    "receiverLastName"
  );

  const profilePicture =
    new URLSearchParams(location.search).get("receiverProfilePicUrl") || Avatar;
  const { userId } = useContext(AuthContext)!;
  const [message, setMessage] = useState<string>("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const { userFirstName } = useAuth();
  const messageEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messageEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    const fetchMessagesData = async () => {
      try {
        if (conversationId && userId) {
          const messagesData = await fetchMessages(conversationId, userId);
          setMessages(messagesData);
          setIsLoading(false);
          scrollToBottom();
        }
      } catch (error) {
        console.error("Error fetching messages:", error);
      }
    };

    fetchMessagesData();
  }, [conversationId, userId]);

  useEffect(scrollToBottom, [messages]);

  useEffect(() => {
    if (
      !process.env.REACT_APP_PUSHER_APP_KEY ||
      !process.env.REACT_APP_PUSHER_APP_CLUSTER
    ) {
      console.error("Pusher credentials not set correctly.");
      return;
    }

    const pusher = new Pusher(process.env.REACT_APP_PUSHER_APP_KEY!, {
      cluster: process.env.REACT_APP_PUSHER_APP_CLUSTER!,
      // useTLS: true,
    });

    const channel = pusher.subscribe("messages");
    channel.bind("new-message", (data: Message) => {
      if (data.chatId === conversationId) {
        setMessages((prevMessages) => [...prevMessages, data]);
        scrollToBottom();
      }
    });

    return () => {
      channel.unbind_all();
      channel.unsubscribe();
      pusher.disconnect();
    };
  }, [conversationId, userId]);

  const sendMessage = async () => {
    if (message.trim() && conversationId && userId) {
      const messageData = {
        chatId: conversationId,
        text: message,
      };

      try {
        const newMessage = await createMessage(messageData);
        const messageToAdd: Message = {
          id: newMessage.id,
          chatId: conversationId,
          senderId: userId,
          senderName: userFirstName || "Unknown",
          text: newMessage.text,
          timestamp: newMessage.timestamp,
          senderImage: profilePicture,
          status: "Sent",
        };

        setMessages((prevMessages) => [...prevMessages, messageToAdd]);
        setMessage(""); // Clear the input field immediately after sending the message
        scrollToBottom();
      } catch (error) {
        console.error("Error sending message:", error);
      }
    }
  };


  const handleDeleteMessage = async (id: string) => {
    try {
      await deleteMessage(id);
      setMessages((prevMessages) =>
        prevMessages.filter((msg) => msg.id !== id)
      );
    } catch (error) {
      console.error("Error deleting message:", error);
    }
  };

  const handleArchiveConversation = async (conversationId: string) => {
    try {
      await archiveConversation(conversationId);
    } catch (error) {
      console.error("Error archiving conversation:", error);
    }
  };

  if (!conversationId) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-100">
        <p className="text-xl font-semibold text-gray-500">
          Please select a conversation first
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col p-4 h-full">
      <ChatHeader
        postId={PostId}
        category={Category || ""}
        receiverFirstName={receiverName}
        receiverLastName={receiverLastName}
        receiverProfilePicUrl={profilePicture}
        onArchive={() => handleArchiveConversation(conversationId)}
      />
      <MessageList
        messages={messages}
        messageEndRef={messageEndRef}
        onDelete={handleDeleteMessage}
        receiverProfilePicUrl={profilePicture}
      />
      <MessageInput
        message={message}
        setMessage={setMessage}
        sendMessage={sendMessage}
      />
    </div>
  );
};

export default ChatRoom;
