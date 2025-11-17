import { useParams } from "react-router-dom";
import ChatRoom from "./ChatRoom";

const ChatWrapper = () => {
  const { conversationId } = useParams<{ conversationId: string }>(); 

  return <ChatRoom key={conversationId}  />;
};

export default ChatWrapper;
