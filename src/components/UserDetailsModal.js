import React, { useEffect, useState } from 'react';
import { Mail, Tag, CheckCircle, Calendar } from 'lucide-react';
import Modal from './Modal';
import { usersAPI } from '../api/usersAPI';

export const UserDetailsModal = ({ isOpen, userId, onClose }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (isOpen && userId) {
      fetchUserDetails();
    }
  }, [isOpen, userId]);

  const fetchUserDetails = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await usersAPI.getUserById(userId);
      setUser(data);
    } catch (err) {
      setError(err.message || 'Failed to fetch user details');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="User Details" size="md">
      {loading && (
        <div className="flex justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      )}

      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
          {error}
        </div>
      )}

      {user && (
        <div className="space-y-6">
          <div className="border-b border-slate-200 pb-4">
            <h3 className="text-2xl font-bold text-slate-900">{user.name}</h3>
          </div>

          <div className="grid grid-cols-1 gap-4">
            <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-lg">
              <Mail className="w-5 h-5 text-blue-600 flex-shrink-0" />
              <div>
                <p className="text-xs text-slate-600 uppercase tracking-wide">Email</p>
                <p className="text-slate-900 font-medium break-all">{user.email}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-lg">
              <Tag className="w-5 h-5 text-slate-600 flex-shrink-0" />
              <div>
                <p className="text-xs text-slate-600 uppercase tracking-wide">Role</p>
                <p className="text-slate-900 font-medium">{user.role}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-lg">
              <Calendar className="w-5 h-5 text-slate-600 flex-shrink-0" />
              <div>
                <p className="text-xs text-slate-600 uppercase tracking-wide">Created</p>
                <p className="text-slate-900 font-medium">{formatDate(user.created_at)}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-lg">
              <Calendar className="w-5 h-5 text-slate-600 flex-shrink-0" />
              <div>
                <p className="text-xs text-slate-600 uppercase tracking-wide">Updated</p>
                <p className="text-slate-900 font-medium">{formatDate(user.updated_at)}</p>
              </div>
            </div>
          </div>

          <div className="flex gap-3 justify-end pt-4">
            <button onClick={onClose} className="btn btn-secondary">
              Close
            </button>
          </div>
        </div>
      )}
    </Modal>
  );
};

export default UserDetailsModal;
