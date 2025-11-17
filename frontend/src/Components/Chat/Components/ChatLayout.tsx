// import React from "react";
// import ChatList from "./ChatList";
// import { Outlet } from "react-router-dom";
// import { useAuth } from "../../../Hooks/AuthProvider";

// const ChatLayout = () => {
//   const { userFirstName, userLastName } = useAuth();

//   return (
//     <div className="mx-auto px-4 md:px-8 max-w-screen-xl h-screen w-full pt-32 mb-32">
//       <div className="w-full text-center mb-8">
//         <h1 className="text-3xl font-semibold">
//           Welcome {userFirstName} {userLastName} to Your Chat
//         </h1>
//       </div>
//       <div className="flex flex-col md:flex-row h-full mb-10">
//         <div className="w-full md:w-1/3 h-full overflow-y-auto mb-4 md:mb-0">
//           <ChatList />
//         </div>
//         <div className="w-full md:w-2/3 h-full overflow-y-auto bg-gray-100">
//           <Outlet />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ChatLayout;

import React from "react";
import ChatList from "./ChatList";
import { Outlet } from "react-router-dom";
import { useAuth } from "../../../Hooks/AuthProvider";

const ChatLayout = () => {
  const { userFirstName, userLastName } = useAuth();

  return (
    <div className="flex flex-col md:flex-row h-screen mx-auto px-4 md:px-8 max-w-screen-xl pt-44 mb-32">
      <div className="w-full md:w-1/3 h-full bg-white border-r">
        <ChatList />
      </div>
      <div className="w-full md:w-2/3 h-full flex flex-col">
        <div className="flex items-center justify-center p-4 bg-gray-100 border-b">
          <h1 className="text-xl font-semibold">
            Welcome {userFirstName} {userLastName} to Your Chat
          </h1>
        </div>
        <div className="flex-1 overflow-y-auto bg-gray-100">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default ChatLayout;

