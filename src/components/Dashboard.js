import React, { useState, useEffect } from 'react';
import { Plus, AlertCircle } from 'lucide-react';
import { ToastContainer } from './Toast';
import { useDebounce } from '../hooks/useDebounce';
import { usersAPI } from '../api/usersAPI';
import Modal from './Modal';
import ConfirmModal from './ConfirmModal';
import UserForm from './UserForm';
import SearchBar from './SearchBar';
import UserTable from './UserTable';
import { UserCardGrid } from './UserCard';
import { TableSkeleton } from './Skeleton';
import EmptyState from './EmptyState';
import UserDetailsModal from './UserDetailsModal';

export const Dashboard = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [toasts, setToasts] = useState([]);

  const addToast = (message, type = 'info', duration = 5000) => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, duration);
    return id;
  };

  const removeToast = (id) => setToasts((prev) => prev.filter((t) => t.id !== id));
  const showSuccess = (message) => addToast(message, 'success');
  const showError = (message) => addToast(message, 'error');
  const [searchQuery, setSearchQuery] = useState('');
  const debouncedSearch = useDebounce(searchQuery, 300);

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);

  const [selectedUser, setSelectedUser] = useState(null);
  const [selectedUserId, setSelectedUserId] = useState(null);
  const [isFormLoading, setIsFormLoading] = useState(false);
  const [isDeleteLoading, setIsDeleteLoading] = useState(false);

  useEffect(() => {
    let mounted = true;
    const fetchOnChange = async () => {
      setLoading(true);
      setError(null);
      const params = debouncedSearch ? { search: debouncedSearch } : {};
      try {
        const data = await usersAPI.getAllUsers(params);
        if (!mounted) return;
        setUsers(Array.isArray(data) ? data : []);
      } catch (err) {
        if (!mounted) return;
        setError(err.message || 'Failed to fetch users');
        setUsers([]);
        const id = Date.now();
        setToasts((prev) => [...prev, { id, message: err.message || 'Unable to load users', type: 'error' }]);
        setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 5000);
      } finally {
        if (!mounted) return;
        setLoading(false);
      }
    };
    fetchOnChange();
    return () => {
      mounted = false;
    };
  }, [debouncedSearch]);

  const reloadUsers = async () => {
    setLoading(true);
    setError(null);
    const params = debouncedSearch ? { search: debouncedSearch } : {};
    try {
      const data = await usersAPI.getAllUsers(params);
      setUsers(Array.isArray(data) ? data : []);
      return data;
    } catch (err) {
      setError(err.message || 'Failed to fetch users');
      setUsers([]);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const handleCreateClick = () => {
    setSelectedUser(null);
    setIsCreateModalOpen(true);
  };

  const handleEditClick = (user) => {
    setSelectedUser(user);
    setIsEditModalOpen(true);
  };

  const handleDeleteClick = (user) => {
    setSelectedUser(user);
    setIsDeleteModalOpen(true);
  };

  const handleViewDetails = (userId) => {
    setSelectedUserId(userId);
    setIsDetailsModalOpen(true);
  };

  const handleCreateSubmit = async (formData) => {
    const payload = {
      name: formData.name,
      email: formData.email,
      role: formData.role,
    };
    try {
      setIsFormLoading(true);
      await usersAPI.createUser(payload);
      showSuccess(`User ${formData.name} created successfully`);
      setIsCreateModalOpen(false);
      await reloadUsers();
    } catch (err) {
      showError(err.message || 'Failed to create user');
    } finally {
      setIsFormLoading(false);
    }
  };

  const handleEditSubmit = async (formData) => {
    if (!selectedUser) return;
    const payload = {
      name: formData.name,
      email: formData.email,
      role: formData.role,
    };
    try {
      setIsFormLoading(true);
      await usersAPI.updateUser(selectedUser.id, payload);
      showSuccess(`User ${formData.name} updated successfully`);
      setIsEditModalOpen(false);
      await reloadUsers();
    } catch (err) {
      showError(err.message || 'Failed to update user');
    } finally {
      setIsFormLoading(false);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!selectedUser) return;
    try {
      setIsDeleteLoading(true);
      await usersAPI.deleteUser(selectedUser.id);
      showSuccess(`User ${selectedUser.name} deleted successfully`);
      setIsDeleteModalOpen(false);
      await reloadUsers();
    } catch (err) {
      showError(err.message || 'Failed to delete user');
    } finally {
      setIsDeleteLoading(false);
    }
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="w-full">
        <header className="sticky top-0 z-30 bg-white border-b border-slate-200 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold text-slate-900">Users</h1>
                <p className="text-slate-600 mt-1">Manage and organize your users</p>
              </div>
              <button
                onClick={handleCreateClick}
                className="btn btn-primary flex items-center gap-2 w-full sm:w-auto justify-center"
              >
                <Plus className="w-5 h-5" />
                New User
              </button>
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-6">
            <SearchBar
              onSearch={handleSearch}
              placeholder="Search by name or email..."
              isLoading={loading}
            />
          </div>

          {error && !loading && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
              <div>
                <p className="font-medium text-red-900">Error loading users</p>
                <p className="text-red-700 text-sm">{error}</p>
              </div>
            </div>
          )}

          <div className="card">
            {loading && <TableSkeleton rows={5} />}

            {!loading && users.length === 0 && (
              <EmptyState
                title={searchQuery ? 'No users found' : 'No users yet'}
                description={
                  searchQuery
                    ? 'Try adjusting your search criteria'
                    : 'Create your first user to get started'
                }
                action={
                  !searchQuery && (
                    <button
                      onClick={handleCreateClick}
                      className="btn btn-primary flex items-center gap-2"
                    >
                      <Plus className="w-5 h-5" />
                      Create User
                    </button>
                  )
                }
              />
            )}

            {!loading && users.length > 0 && (
              <>
                <div className="hidden lg:block">
                  <UserTable
                    users={users}
                    onEdit={handleEditClick}
                    onDelete={handleDeleteClick}
                    onViewDetails={handleViewDetails}
                  />
                </div>

                <div className="lg:hidden">
                  <UserCardGrid
                    users={users}
                    onEdit={handleEditClick}
                    onDelete={handleDeleteClick}
                    onViewDetails={handleViewDetails}
                  />
                </div>
              </>
            )}
          </div>
        </main>
      </div>

      <Modal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        title="Create New User"
        size="md"
      >
        <UserForm onSubmit={handleCreateSubmit} isLoading={isFormLoading} />
      </Modal>

      <Modal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        title="Edit User"
        size="md"
      >
        {selectedUser && (
          <UserForm
            initialData={selectedUser}
            onSubmit={handleEditSubmit}
            isLoading={isFormLoading}
          />
        )}
      </Modal>

      <ConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleDeleteConfirm}
        title="Delete User"
        message={`Are you sure you want to delete ${selectedUser?.name}? This action cannot be undone.`}
        confirmText="Delete"
        isDangerous={true}
        isLoading={isDeleteLoading}
      />

      <UserDetailsModal
        isOpen={isDetailsModalOpen}
        userId={selectedUserId}
        onClose={() => setIsDetailsModalOpen(false)}
      />

      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </div>
  );
};

export default Dashboard;
