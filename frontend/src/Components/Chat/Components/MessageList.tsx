// import React, { RefObject } from "react";
// import Message from "./Message";
// import { Message as MessageType } from "../../../Types/ChatTypes";

// interface Props {
//   messages: MessageType[];
//   messageEndRef: RefObject<HTMLDivElement>;
//   onDelete: (id: string) => void;
//   receiverProfilePicUrl: string; // Add this line
// }

// const MessageList: React.FC<Props> = ({
//   messages,
//   messageEndRef,
//   onDelete,
//   receiverProfilePicUrl, // Add this line
// }) => {
//   return (
//     <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-white rounded shadow">
//       {messages.map((msg: MessageType) => (
//         <Message
//           key={msg.id}
//           msg={msg}
//           onDelete={onDelete}
//           receiverProfilePicUrl={receiverProfilePicUrl} // Pass this prop to Message
//         />
//       ))}
//       <div ref={messageEndRef} />
//     </div>
//   );
// };

// export default MessageList;

import React, { RefObject } from "react";
import Message from "./Message";
import { Message as MessageType } from "../../../Types/ChatTypes";

interface Props {
  messages: MessageType[];
  messageEndRef: RefObject<HTMLDivElement>;
  onDelete: (id: string) => void;
  receiverProfilePicUrl: string;
}

const MessageList: React.FC<Props> = ({
  messages,
  messageEndRef,
  onDelete,
  receiverProfilePicUrl,
}) => {
  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-white rounded shadow">
      {messages.map((msg: MessageType) => (
        <Message
          key={msg.id}
          msg={msg}
          onDelete={onDelete}
          receiverProfilePicUrl={receiverProfilePicUrl}
        />
      ))}
      <div ref={messageEndRef} />
    </div>
  );
};

export default MessageList;

