import { axiosPrivate } from "../../../api/auth";
import Avatar from "../../../img/Avatar.png";
import { format } from "date-fns";
import { Message } from "../../../Types/ChatTypes";
import BASE_URL from "../../../config";
interface MessageData {
  _id: string;
  senderId: string;
  receiverName: string;
  text: string;
  createdAt: string;
}

const fetchMessages = async (conversationId: string, userId: string): Promise<Message[]> => {
  try {
    const response = await axiosPrivate.get(
      `${BASE_URL}/api/v1/message/${conversationId}`
    );

    return response.data.data.map((msg: MessageData) => ({
      id: msg._id,
      senderId: msg.senderId,
      senderName: msg.senderId === userId ? "You" : msg.receiverName,
      text: msg.text, // Ensure this maps correctly
      timestamp: msg.createdAt ? format(new Date(msg.createdAt), "p") : undefined,
      senderImage: Avatar,
      status: msg.senderId === userId ? "Sent" : "Received",
    }));
  } catch (error) {
    console.error("Failed to fetch messages:", error);
    throw error;
  }
};


const createMessage = async (messageData: { chatId: string; text: string }): Promise<Message> => {
  try {
    const response = await axiosPrivate.post(
      `${BASE_URL}/api/v1/message/createMessage`,
      messageData
    );
    console.log("create msg", response)
    return response.data.data;
  } catch (error) {
    console.error("Error sending message:", error);
    throw error;
  }
};

const deleteMessage = async (id: string): Promise<void> => {
  try {
    const response = await axiosPrivate.delete(
      `${BASE_URL}/api/v1/message/${id}`
    );
    console.log("delete msg:", response);
  } catch (error) {
    console.error("Error deleting message:", error);
    throw error;
  }
};

const archiveConversation = async (conversationId: string): Promise<void> => {
  try {
    const response = await axiosPrivate.put(
      `${BASE_URL}/api/v1/chat/${conversationId}`,
      {
        archived: true,
      }
    );

    if (response.status === 200) {
      console.log("Conversation archived successfully");
    } else {
      console.error(
        "Failed to archive conversation. Status:",
        response.status
      );
      throw new Error(`Failed to archive conversation. Status: ${response.status}`);
    }
  } catch (error) {
    console.error("Error archiving conversation:", error);
    throw error;
  }
};

export { fetchMessages, createMessage, deleteMessage, archiveConversation };
