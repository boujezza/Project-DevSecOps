// import React from "react";

// const ContactAgent: React.FC = () => {
//   return (
//     <div className="px-6 py-4">
//       <h3 className="font-bold text-xl mb-2">Contact an Agent</h3>
//       <button className="bg-black text-white px-4 py-2 rounded">
//         Sell This Property
//       </button>
//       <button className="bg-white text-black border-black border px-4 py-2 rounded ml-2">
//         Rent This Property
//       </button>
//     </div>
//   );
// };

// export default ContactAgent;


import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaPhone } from "react-icons/fa"; 
import { axiosPrivate } from "../../../../api/auth";
import BASE_URL from "../../../../config";

interface ContactAgentProps {
  FullName: string;
  phone: string;
  postId: string; 
}

const ContactAgent: React.FC<ContactAgentProps> = ({
  FullName,
  phone,
  postId,
}) => {
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleOpenConversation = async () => {
    console.log("Attempting to open a conversation for post ID:", postId);
    try {
      const response = await axiosPrivate.post(
        `${BASE_URL}/api/v1/chat`,
        {
          postId: postId,
        }
      );

      console.log("API Response:", response);

      if (response.data && response.data.data && response.data.data._id) {
        const conversationId = response.data.data._id;
        console.log("Conversation ID:", conversationId);
        navigate(`/chat/${conversationId}`);
      } else {
        console.error("Unexpected response structure:", response);
      }
    } catch (error: any) {
      console.error("Failed to open conversation:", error);
      if (error.response) {
        console.error("Error response data:", error.response.data);
        setError(error.response.data.message);
      } else {
        setError(error.message);
      }
    }
  };

  return (
    <div className="px-6 py-4">
      <h3 className="font-bold text-xl mb-2">Contact Agent</h3>
      <div className="flex flex-row gap-4 mb-4">
        <FaPhone className="w-16 h-16 text-blue-500" /> 
        <div>
          <p className="text-lg font-semibold">{FullName}</p>
          <p>
            <span>Phone Number</span>
            <div className="mt-1 whitespace-pre-line">{phone}</div>
          </p>
        </div>
      </div>
      <button
        onClick={handleOpenConversation}
        className="btn w-32 max-w-xs text-md rounded-xl px-2 bg-yellow-500 text-white hover:bg-yellow-400"
      >
        Message Agent
      </button>
      {error && <p className="text-red-500 mt-2">{error}</p>}
    </div>
  );
};

export default ContactAgent;

