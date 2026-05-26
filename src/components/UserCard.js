import React from 'react';
import { Eye, Edit2, Trash2, Mail, Tag } from 'lucide-react';

export const UserCard = ({ user, onEdit, onDelete, onViewDetails }) => {
  return (
    <div className="m-1 card p-4 hover:shadow-md transition-shadow duration-200">
      <div className="space-y-3">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between mb-3">
          <div>
            <button
              onClick={() => onViewDetails(user.id)}
              className="text-left hover:text-blue-600 transition-colors"
            >
              <h3 className="font-semibold text-slate-900 text-base">{user.name}</h3>
            </button>
            <p className="text-slate-500 text-sm mt-1 truncate">{user.email}</p>
          </div>
          
        </div>

        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2 text-slate-600">
            <Mail className="w-4 h-4 flex-shrink-0 text-slate-400" />
            <span className="truncate">{user.email}</span>
          </div>

          <div className="flex items-center gap-2 text-slate-600">
            <Tag className="w-4 h-4 flex-shrink-0 text-slate-400" />
            <span>{user.role || 'Intern'}</span>
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            <button
              onClick={() => onViewDetails(user.id)}
              className="btn btn-sm btn-secondary w-full sm:w-auto"
              aria-label={`View ${user.name}`}
            >
              <Eye className="w-4 h-4 mr-1" />
              View
            </button>
            <button
              onClick={() => onEdit(user)}
              className="btn btn-sm btn-secondary w-full sm:w-auto"
              aria-label={`Edit ${user.name}`}
            >
              <Edit2 className="w-4 h-4 mr-1" />
              Edit
            </button>
            <button
              onClick={() => onDelete(user)}
              className="btn btn-sm btn-danger w-full sm:w-auto"
              aria-label={`Delete ${user.name}`}
            >
              <Trash2 className="w-4 h-4 mr-1" />
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export const UserCardGrid = ({ users, onEdit, onDelete, onViewDetails }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {users.map((user) => (
        <UserCard
          key={user.id}
          user={user}
          onEdit={onEdit}
          onDelete={onDelete}
          onViewDetails={onViewDetails}
        />
      ))}
    </div>
  );
};

export default UserCard;
