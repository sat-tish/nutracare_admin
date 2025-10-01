import React from "react";

const ConfirmationModal = ({ isOpen, onClose,confirm, onConfirm, disabled }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md shadow-lg relative">
        <h2 className="text-xl font-semibold mb-4">Confirm Submission</h2>
        <p className="mb-6">Are you sure you want to submit this information?</p>

        <div className="flex justify-end space-x-4">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-300 text-gray-700 rounded hover:bg-gray-400"
          >
            Cancel
          </button>
          <button
            //type={submit}
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            disabled={disabled}
          >
            {confirm}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationModal;
