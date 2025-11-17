import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
  useCallback,
} from "react";
import { useNavigate } from "react-router-dom";
// import { socket } from "../../Components/services/socket";
import { axiosPrivate } from "../../api/auth";
import { useAuth } from "../../Hooks/AuthProvider";
import { getPostType } from "../../Components/services/Post/PostRequest";
import BASE_URL from "../../config";

interface Notification {
  _id?: string;
  type: string;
  message: string;
  sourceId?: string;
  targetId?: string;
  postId?: string | null;
  isRead: boolean;
}

interface NotificationContextType {
  notifications: Notification[];
  count: number;
  fetchUserNotifications: () => Promise<void>;
  fetchAdminNotifications: () => Promise<void>;
  createNotification: (notificationData: Notification) => Promise<void>;
  handleNotificationClick: (notification: Notification) => void;
}

const NotificationContext = createContext<NotificationContextType>({
  notifications: [],
  count: 0,
  fetchUserNotifications: async () => {},
  fetchAdminNotifications: async () => {},
  createNotification: async () => {},
  handleNotificationClick: () => {},
});

export const NotificationProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [count, setCount] = useState(0);
  const navigate = useNavigate();
  const { userId } = useAuth()

  

  const fetchUserNotifications = useCallback(async () => {
    try {
      const response = await axiosPrivate.get(
        `${BASE_URL}/api/v1/notifications/userNotification`,
        {
          params: {
            type: [
              "YOUR_POST_STATE",
              "NEW_MESSAGE",
              "LIKED",
              
            ],
          },
        }
      );
      console.log("Get User Notif :", response);

      if (Array.isArray(response.data.data)) {
        setNotifications(response.data.data);
        setCount(
          response.data.data.filter((n: Notification) => !n.isRead).length
        );
      } else {
        console.error(
          "Expected an array of notifications, but got:",
          response.data
        );
      }
    } catch (error) {
      console.error("Failed to fetch user notifications", error);
    }
  }, []);

  const fetchAdminNotifications = useCallback(async () => {
    try {
      const response = await axiosPrivate.get(
        `${BASE_URL}/api/v1/notifications/userNotification`,
        { params: { type: ["NEW_POST_TO_CONTROL", "NEW_RECLAMATION",] } }
      );
      console.log("Get Notif :", response)
      if (Array.isArray(response.data.data)) {
        setNotifications(response.data.data);
        setCount(
          response.data.data.filter((n: Notification) => !n.isRead).length
        );
      } else {
        console.error(
          "Expected an array of notifications, but got:",
          response.data
        );
      }
    } catch (error) {
      console.error("Failed to fetch admin notifications", error);
    }
  }, []);

  const createNotification = useCallback(
    async (notificationData: Notification) => {
      try {
        const response = await axiosPrivate.post(
          `${BASE_URL}/api/v1/notifications/createNotification`,
          notificationData
        );
        console.log("Creation notif:", response)
        if (response.data && response.data.data) {
          setNotifications((prev) => [...prev, response.data.data]);
          setCount((prevCount) => prevCount + 1);
        } else {
          console.error("Unexpected response format:", response.data);
        }
      } catch (error) {
        console.error("Error creating notification", error);
      }
    },
    []
  );

  const handleNotificationClick = useCallback(
    async (notification: Notification) => {
      if (!notification.isRead) {
        try {
          const response = await axiosPrivate.patch(
            `${BASE_URL}/api/v1/notifications/${notification._id}`
          );

          console.log("Response:", response);

          const updatedNotifications = notifications.map((notif) =>
            notif._id === notification._id ? { ...notif, isRead: true } : notif
          );
          setNotifications(updatedNotifications);
        } catch (error) {
          console.error("Error marking notification as read:", error);
        }
      }

      switch (notification.type) {
        case "LIKED":
        case "YOUR_POST_STATE":
          if (notification.postId) {
            console.log("post id", notification.postId)
            // Determine if it's a real estate or vehicle listing
            const type = await getPostType(notification.postId);
            if (type === "realEstate") {
              navigate(`/real-estate/listing/${notification.postId}`);
            } else if (type === "vehicle") {
              navigate(`/vehicle/listing/${notification.postId}`);
            }
          }
          break;
        case "NEW_MESSAGE":
          if (notification.sourceId && notification.targetId) {
            navigate(`/chat`);
          }
          break;
        default:
          console.warn(`Unhandled notification type: ${notification.type}`);
          break;
      }
    },
    [notifications, navigate]
  );


  useEffect(() => {
    const handleNewNotification = (newNotification: Notification) => {
      setNotifications((prev) => [...prev, newNotification]);
      setCount((prevCount) => prevCount + 1);
    };

    fetchUserNotifications();
    fetchAdminNotifications();
    
    // socket.on("notification", handleNewNotification);

    return () => {
      // socket.off("notification", handleNewNotification);
    };
  }, []);

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        count,
        fetchUserNotifications,
        fetchAdminNotifications,
        createNotification,
        handleNotificationClick,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotifications = () => useContext(NotificationContext);
