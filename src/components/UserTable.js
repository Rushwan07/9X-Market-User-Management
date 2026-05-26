import React from 'react';
import { Eye, Edit2, Trash2 } from 'lucide-react';

export const UserTable = ({ users, onEdit, onDelete, onViewDetails }) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-slate-200 bg-slate-50">
            <th className="px-6 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wide">
              Name
            </th>
            <th className="px-6 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wide">
              Email
            </th>
            <th className="px-6 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wide">
              Role
            </th>
            <th className="px-6 py-3 text-right text-xs font-semibold text-slate-700 uppercase tracking-wide">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200">
          {users.map((user) => (
            <tr key={user.id} className="hover:bg-slate-50 transition-colors duration-150">
              <td className="px-6 py-4">
                <button
                  onClick={() => onViewDetails(user.id)}
                  className="text-left hover:text-blue-600 transition-colors font-medium text-slate-900"
                >
                  {user.name}
                </button>
              </td>
              <td className="px-6 py-4 text-slate-600 text-sm">{user.email}</td>
              <td className="px-6 py-4 text-slate-600 text-sm">{user.role || '-'}</td>
              <td className="px-6 py-4 text-right">
                <div className="flex flex-wrap items-center justify-end gap-2">
                  <button
                    onClick={() => onViewDetails(user.id)}
                    className="btn btn-sm btn-secondary w-full sm:w-auto"
                    title="View user"
                    aria-label={`View ${user.name}`}
                  >
                    <Eye className="w-4 h-4 mr-1" />
                    View
                  </button>
                  <button
                    onClick={() => onEdit(user)}
                    className="btn btn-sm btn-secondary w-full sm:w-auto"
                    title="Edit user"
                    aria-label={`Edit ${user.name}`}
                  >
                    <Edit2 className="w-4 h-4 mr-1" />
                    Edit
                  </button>
                  <button
                    onClick={() => onDelete(user)}
                    className="btn btn-sm btn-danger w-full sm:w-auto"
                    title="Delete user"
                    aria-label={`Delete ${user.name}`}
                  >
                    <Trash2 className="w-4 h-4 mr-1" />
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserTable;
