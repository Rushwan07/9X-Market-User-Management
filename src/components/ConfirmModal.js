import React from 'react';
import { AlertCircle } from 'lucide-react';
import Modal from './Modal';

export const ConfirmModal = ({ isOpen, onClose, onConfirm, title, message, confirmText = 'Delete', isDangerous = true, isLoading = false }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} size="sm" closeOnClickOutside={!isLoading}>
      <div className="space-y-4">
        <div className="flex gap-3">
          <div className={`flex-shrink-0 ${isDangerous ? 'text-red-600' : 'text-yellow-600'}`}>
            <AlertCircle className="w-6 h-6" />
          </div>
          <p className="text-slate-700 text-sm">{message}</p>
        </div>
        <div className="flex gap-3 justify-end pt-4">
          <button
            onClick={onClose}
            disabled={isLoading}
            className="btn btn-secondary"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={isLoading}
            className={`btn ${isDangerous ? 'btn-danger' : 'btn-warning'}`}
          >
            {isLoading ? 'Processing...' : confirmText}
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default ConfirmModal;
