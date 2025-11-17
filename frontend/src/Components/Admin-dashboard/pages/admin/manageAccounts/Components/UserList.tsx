import React, { useEffect, useState } from "react";
import { axiosPrivate } from "../../../../../../api/auth";
import Avatar from "../../../../../../img/Avatar.png";
import UserInfoModal from "../../../../../Modals/User/UserInfoModal";
import BASE_URL from "../../../../../../config";
interface User {
  id: string;
  name: string;
  email: string;
  profilePicUrl: string;
  isBlocked: boolean;
}

const ManageAccounts: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axiosPrivate.get(
          `${BASE_URL}/api/v1/users/all`
        );
        console.log(response);

        setUsers(
          response.data.data.docs.map((user: any) => ({
            id: user._id,
            name: `${user.firstname} ${user.lastname}`,
            email: user.email,
            profilePicUrl: user.profilePicUrl || "default_profile_pic.jpg",
            isBlocked: user.isBlocked || false,
          }))
        );
        setLoading(false);
      } catch (err) {
        setError("Failed to fetch users");
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const toggleBlockUser = async (userId: string) => {
    try {
      const user = users.find((user) => user.id === userId);
      if (!user) return;

      const newStatus = !user.isBlocked;
      const confirmation = window.confirm(
        `Are you sure you want to ${newStatus ? "block" : "unblock"} this user?`
      );
      if (!confirmation) return;

      let response;
      if (newStatus) {
        console.log("userId:", userId);
        response = await axiosPrivate.post(
          `${BASE_URL}/api/v1/users/blockUser/${userId}`
        );
        console.log(response);
      } else {
        response = await axiosPrivate.delete(
          `${BASE_URL}/api/v1/users/unblockUser/${userId}`
        );
        console.log(response);
      }

      if (response.status === 200) {
        // Check if the HTTP request was successful
        // Update local state to reflect the change
        setUsers(
          users.map((user) =>
            user.id === userId ? { ...user, isBlocked: newStatus } : user
          )
        );
      } else {
        throw new Error("Server responded with an error");
      }
    } catch (err) {
      console.error("Failed to update user status:", err);
    }
  };

  const deleteUser = async (userId: string) => {
    const confirmation = window.confirm(
      "Are you sure you want to delete this user?"
    );
    if (!confirmation) return;

    try {
      const response = await axiosPrivate.delete(
        `${BASE_URL}/api/v1/users/${userId}`
      );
      console.log(response);
      setUsers(users.filter((user) => user.id !== userId));
    } catch (err) {
      console.error("Failed to delete user:", err);
    }
  };

  const handleProfileClick = (user: User) => {
    setSelectedUser(user);
    setIsModalOpen(true);
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div className="container mx-auto px-4">
      <h1 className="text-2xl font-semibold">Manage Accounts</h1>
      <div className="overflow-x-auto mt-6">
        <table className="min-w-full divide-y divide-gray-200 whitespace-nowrap">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Name
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Email
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Profile
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {users.map((user) => (
              <tr key={user.id}>
                <td className="px-6 py-4">{user.name}</td>
                <td className="px-6 py-4">{user.email}</td>
                <td className="px-6 py-4">
                  {/* Profile Image */}
                  <img
                    src={user.profilePicUrl || Avatar}
                    alt="Profile"
                    className="h-12 w-12 rounded-full cursor-pointer"
                    onClick={() => handleProfileClick(user)}
                  />
                </td>
                <td className="px-6 py-4">
                  <button
                    onClick={() => toggleBlockUser(user.id)}
                    className={`text-${
                      user.isBlocked ? "green" : "red"
                    }-600 hover:text-${user.isBlocked ? "green" : "red"}-900`}
                  >
                    {user.isBlocked ? "Unblock" : "Block"}
                  </button>
                  <button
                    onClick={() => deleteUser(user.id)}
                    className="text-red-600 hover:text-red-900 ml-4"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <UserInfoModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        user={selectedUser}
      />
    </div>
  );
};

export default ManageAccounts;
