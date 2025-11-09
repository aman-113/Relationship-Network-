import { useState } from 'react';
import { usersAPI } from '../services/api';
import toast from 'react-hot-toast';
import FriendManagement from './FriendManagement';

const UserCard = ({ user, onUpdate, onDelete, onRefresh }) => {
  const [showFriendModal, setShowFriendModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    if (!window.confirm(`Are you sure you want to delete ${user.username}?`)) {
      return;
    }

    setIsDeleting(true);
    try {
      await usersAPI.delete(user.id);
      toast.success('User deleted successfully');
      onDelete(user.id);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete user');
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <>
      <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-xl font-semibold text-gray-800">{user.username}</h3>
            <p className="text-gray-600">Age: {user.age}</p>
          </div>
          <div className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
            Score: {user.popularityScore?.toFixed(1) || 0}
          </div>
        </div>

        <div className="mb-4">
          <p className="text-sm text-gray-500 mb-2">Hobbies:</p>
          <div className="flex flex-wrap gap-2">
            {Array.isArray(user.hobbies) && user.hobbies.length > 0 ? (
              user.hobbies.map((hobby, index) => (
                <span
                  key={index}
                  className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-sm"
                >
                  {hobby}
                </span>
              ))
            ) : (
              <span className="text-gray-400 text-sm">No hobbies</span>
            )}

          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => onUpdate(user)}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors text-sm"
          >
            Edit
          </button>
          <button
            onClick={() => setShowFriendModal(true)}
            className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition-colors text-sm"
          >
            View Friends
          </button>
          <button
            onClick={handleDelete}
            disabled={isDeleting}
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition-colors text-sm disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isDeleting ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      </div>

      {showFriendModal && (
        <FriendManagement
          user={user}
          onClose={() => setShowFriendModal(false)}
          onUpdate={onUpdate}
          onRefresh={onRefresh}
        />
      )}
    </>
  );
};

export default UserCard;

