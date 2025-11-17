// import React, { Fragment, useState, useEffect } from "react";
// import { Link } from "react-router-dom";
// import { Menu, Transition } from "@headlessui/react";
// import classnames from "classnames";
// import { IoChatboxOutline, IoNotificationsOutline } from "react-icons/io5";
// import { useNotifications } from "../../Context/chat/NotificationContext";

// const NotificationAndChat = ({ showChat = true }) => {
//   const [showUnreadCount, setShowUnreadCount] = useState(true);
//   const [unreadMessageCount, setUnreadMessageCount] = useState(0);
//   const [isNotificationMenuOpen, setIsNotificationMenuOpen] = useState(false);
//   const { notifications, handleNotificationClick } = useNotifications();
//   const unreadCount = notifications.filter((notif) => !notif.isRead).length;

//   useEffect(() => {
//     const unreadMessageNotifications = notifications.filter(
//       (notif) => notif.type === "NEW_MESSAGE" && !notif.isRead
//     );
//     setUnreadMessageCount(unreadMessageNotifications.length);
//   }, [notifications]);

//   const handleNotificationMenuOpen = () => {
//     setShowUnreadCount(false);
//     setIsNotificationMenuOpen(true);
//   };

//   const handleNotificationMenuClose = () => {
//     setIsNotificationMenuOpen(false);
//   };

//   return (
//     <div
//       className={`flex items-center ${showChat ? "space-x-4" : "space-x-2"}`}
//     >
//       {showChat && (
//         <Link
//           to="/chat"
//           className="hover:text-yellow-500 text-black focus:text-yellow-500 py-2 px-2 relative"
//         >
//           <IoChatboxOutline className="text-2xl" />
//           {unreadMessageCount > 0 && (
//             <span className="absolute top-0 right-0 mr-2 -mt-1 flex items-center justify-center h-5 w-5 text-xs font-bold rounded-full bg-red-500 text-white">
//               {unreadMessageCount}
//             </span>
//           )}
//         </Link>
//       )}
//       <Menu as="div" className="relative inline-block text-left">
//         {({ open }) => (
//           <>
//             <Menu.Button
//               className="hover:text-yellow-500 text-black focus:text-yellow-500 flex px-2 py-2 relative"
//               onClick={handleNotificationMenuOpen}
//             >
//               <IoNotificationsOutline className="text-2xl" />
//               {showUnreadCount && unreadCount > 0 && (
//                 <span className="absolute top-0 right-0 -mt-1 mr-3 flex items-center justify-center h-5 w-5 text-xs font-bold rounded-full bg-red-500 text-white">
//                   {unreadCount}
//                 </span>
//               )}
//             </Menu.Button>
//             <Transition
//               as={Fragment}
//               enter="transition ease-out duration-100"
//               enterFrom="transform opacity-0 scale-95"
//               enterTo="transform opacity-100 scale-100"
//               leave="transition ease-in duration-75"
//               leaveFrom="transform opacity-100 scale-100"
//               leaveTo="transform opacity-0 scale-95"
//             >
//               {isNotificationMenuOpen && (
//                 <Menu.Items className="origin-top-right absolute right-0 mt-2 w-96 rounded-md shadow-lg bg-white divide-y divide-gray-100 focus:outline-none">
//                   <div className="max-h-96 overflow-y-auto">
//                     <div className="flex flex-row justify-between px-4 py-2">
//                       <h3 className="text-lg leading-6 font-semibold text-yellow-500">
//                         Notifications
//                       </h3>
//                     </div>
//                     {notifications.map((notification) => (
//                       <Menu.Item key={notification._id}>
//                         {({ active }) => (
//                           <div className="flex items-center justify-between px-4 py-4">
//                             <button
//                               className={classnames(
//                                 active ? "text-yellow-500" : "text-black",
//                                 "block w-full text-left text-sm"
//                               )}
//                               onClick={() =>
//                                 handleNotificationClick(notification)
//                               }
//                             >
//                               {notification.message}
//                             </button>
//                             {!notification.isRead && (
//                               <span className="flex h-2 w-2">
//                                 <span className="relative inline-flex rounded-full h-2 w-2 bg-yellow-500"></span>
//                               </span>
//                             )}
//                           </div>
//                         )}
//                       </Menu.Item>
//                     ))}
//                   </div>
//                 </Menu.Items>
//               )}
//             </Transition>
//           </>
//         )}
//       </Menu>
//     </div>
//   );
// };

// export default NotificationAndChat;


import React, { Fragment, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Menu, Transition } from "@headlessui/react";
import classnames from "classnames";
import { IoChatboxOutline, IoNotificationsOutline } from "react-icons/io5";
import Pusher from "pusher-js";
import { useNotifications } from "../../Context/chat/NotificationContext";

const NotificationAndChat = ({ showChat = true }) => {
  const [unreadMessageCount, setUnreadMessageCount] = useState(0);
  const [isNotificationMenuOpen, setIsNotificationMenuOpen] = useState(false);
  const { notifications, handleNotificationClick } = useNotifications();

  useEffect(() => {
    const pusher = new Pusher(process.env.REACT_APP_PUSHER_APP_KEY!, {
      cluster: process.env.REACT_APP_PUSHER_APP_CLUSTER!,
    });

    const channel = pusher.subscribe("notifications");
    channel.bind("new-message", () => {
      // Increment unread message count
      setUnreadMessageCount((prevCount) => prevCount + 1);
    });

    return () => {
      channel.unbind_all();
      channel.unsubscribe();
      pusher.disconnect();
    };
  }, []);

  useEffect(() => {
    // Count unread messages on initial load
    const unreadMessageNotifications = notifications.filter(
      (notif) => notif.type === "NEW_MESSAGE" && !notif.isRead
    );
    setUnreadMessageCount(unreadMessageNotifications.length);
  }, [notifications]);

  const handleNotificationMenuOpen = () => {
    setIsNotificationMenuOpen(true);
  };

  const handleNotificationMenuClose = () => {
    setIsNotificationMenuOpen(false);
  };

  return (
    <div
      className={`flex items-center ${showChat ? "space-x-4" : "space-x-2"}`}
    >
      {showChat && (
        <Link
          to="/chat"
          className="hover:text-yellow-500 text-black focus:text-yellow-500 py-2 px-2 relative"
        >
          <IoChatboxOutline className="text-2xl" />
          {unreadMessageCount > 0 && (
            <span className="absolute top-0 right-0 mr-2 -mt-1 flex items-center justify-center h-5 w-5 text-xs font-bold rounded-full bg-red-500 text-white">
              {unreadMessageCount}
            </span>
          )}
        </Link>
      )}
      <Menu as="div" className="relative inline-block text-left">
        {({ open }) => (
          <>
            <Menu.Button
              className="hover:text-yellow-500 text-black focus:text-yellow-500 flex px-2 py-2 relative"
              onClick={handleNotificationMenuOpen}
            >
              <IoNotificationsOutline className="text-2xl" />
            </Menu.Button>
            <Transition
              as={Fragment}
              enter="transition ease-out duration-100"
              enterFrom="transform opacity-0 scale-95"
              enterTo="transform opacity-100 scale-100"
              leave="transition ease-in duration-75"
              leaveFrom="transform opacity-100 scale-100"
              leaveTo="transform opacity-0 scale-95"
            >
              {isNotificationMenuOpen && (
                <Menu.Items className="origin-top-right absolute right-0 mt-2 w-96 rounded-md shadow-lg bg-white divide-y divide-gray-100 focus:outline-none">
                  <div className="max-h-96 overflow-y-auto">
                    <div className="flex flex-row justify-between px-4 py-2">
                      <h3 className="text-lg leading-6 font-semibold text-yellow-500">
                        Notifications
                      </h3>
                    </div>
                    {notifications.map((notification) => (
                      <Menu.Item key={notification._id}>
                        {({ active }) => (
                          <div className="flex items-center justify-between px-4 py-4">
                            <button
                              className={classnames(
                                active ? "text-yellow-500" : "text-black",
                                "block w-full text-left text-sm"
                              )}
                              onClick={() =>
                                handleNotificationClick(notification)
                              }
                            >
                              {notification.message}
                            </button>
                            {!notification.isRead && (
                              <span className="flex h-2 w-2">
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-yellow-500"></span>
                              </span>
                            )}
                          </div>
                        )}
                      </Menu.Item>
                    ))}
                  </div>
                </Menu.Items>
              )}
            </Transition>
          </>
        )}
      </Menu>
    </div>
  );
};

export default NotificationAndChat;
