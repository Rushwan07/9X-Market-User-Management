import React from 'react';
import { Users } from 'lucide-react';

export const EmptyState = ({ icon: Icon = Users, title = 'No users found', description = 'Get started by creating your first user', action = null }) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className="text-slate-400 mb-4">
        <Icon className="w-16 h-16" />
      </div>
      <h3 className="text-lg font-semibold text-slate-900 mb-2">{title}</h3>
      <p className="text-slate-500 text-sm mb-6 text-center max-w-sm">{description}</p>
      {action && (
        <div>
          {action}
        </div>
      )}
    </div>
  );
};

export default EmptyState;
