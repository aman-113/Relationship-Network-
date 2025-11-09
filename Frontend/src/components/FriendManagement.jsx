import { useState, useEffect } from 'react';
import { usersAPI } from '../services/api';
import toast from 'react-hot-toast';

const FriendManagement = ({ user, onClose, onUpdate, onRefresh }) => {
  const [allUsers, setAllUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedFriendId, setSelectedFriendId] = useState('');
  const [isLinking, setIsLinking] = useState(false);
  const [isUnlinking, setIsUnlinking] = useState(false);
  const [userFriends, setUserFriends] = useState([]);

  useEffect(() => {
    if (user) {
      fetchUsers();
      fetchUserFriends();
    }
  }, [user?.id]);

  const fetchUsers = async () => {
    try {
      const response = await usersAPI.getAll();
      // Filter out current user and already linked friends
      const friends = user.Friends || [];
      const friendIds = friends.map((f) => f.id);
      const filteredUsers = response.data.filter(
        (u) => u.id !== user.id && !friendIds.includes(u.id)
      );
      setAllUsers(filteredUsers);
    } catch (error) {
      toast.error('Failed to fetch users');
    } finally {
      setLoading(false);
    }
  };

  const fetchUserFriends = async () => {
    try {
      const response = await usersAPI.getAll();
      const currentUser = response.data.find((u) => u.id === user.id);
      setUserFriends(currentUser?.Friends || []);
    } catch (error) {
      toast.error('Failed to fetch friends');
    }
  };

  const handleLinkFriend = async () => {
    if (!selectedFriendId) {
      toast.error('Please select a friend');
      return;
    }

    setIsLinking(true);
    try {
      await usersAPI.linkFriend(user.id, selectedFriendId);
      toast.success('Friend linked successfully');
      setSelectedFriendId('');
      await fetchUsers();
      await fetchUserFriends();
      if (onRefresh) {
        onRefresh();
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to link friend');
    } finally {
      setIsLinking(false);
    }
  };

  const handleUnlinkFriend = async (friendId) => {
    if (!window.confirm('Are you sure you want to remove this friend?')) {
      return;
    }

    setIsUnlinking(true);
    try {
      await usersAPI.unlinkFriend(user.id, friendId);
      toast.success('Friend removed successfully');
      await fetchUsers();
      await fetchUserFriends();
      if (onRefresh) {
        onRefresh();
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to unlink friend');
    } finally {
      setIsUnlinking(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">
              Friend Management - {user.username}
            </h2>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 text-2xl"
            >
              ×
            </button>
          </div>

          {/* Current Friends */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-700 mb-3">Current Friends</h3>
            {userFriends.length === 0 ? (
              <p className="text-gray-500">No friends yet</p>
            ) : (
              <div className="space-y-2">
                {userFriends.map((friend) => (
                  <div
                    key={friend.id}
                    className="flex justify-between items-center bg-gray-50 p-3 rounded-md"
                  >
                    <div>
                      <span className="font-medium">{friend.username}</span>
                      <span className="text-gray-500 text-sm ml-2">(Age: {friend.age})</span>
                    </div>
                    <button
                      onClick={() => handleUnlinkFriend(friend.id)}
                      disabled={isUnlinking}
                      className="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600 transition-colors disabled:opacity-50"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Add Friend */}
          <div>
            <h3 className="text-lg font-semibold text-gray-700 mb-3">Add Friend</h3>
            {loading ? (
              <p className="text-gray-500">Loading users...</p>
            ) : allUsers.length === 0 ? (
              <p className="text-gray-500">No users available to link</p>
            ) : (
              <div className="flex gap-2">
                <select
                  value={selectedFriendId}
                  onChange={(e) => setSelectedFriendId(e.target.value)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select a user...</option>
                  {allUsers.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.username} (Age: {u.age})
                    </option>
                  ))}
                </select>
                <button
                  onClick={handleLinkFriend}
                  disabled={isLinking || !selectedFriendId}
                  className="bg-blue-500 text-white px-6 py-2 rounded-md hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLinking ? 'Linking...' : 'Link Friend'}
                </button>
              </div>
            )}
          </div>

          <div className="mt-6 flex justify-end">
            <button
              onClick={onClose}
              className="bg-gray-300 text-gray-700 px-6 py-2 rounded-md hover:bg-gray-400 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FriendManagement;

