import { X } from "lucide-react";

type DeleteConfirmModalProps = {
  open: boolean;
  onCancel: () => void;
  onConfirm: () => void;
};
export function DeleteModal({
  open,
  onCancel,
  onConfirm,
}: DeleteConfirmModalProps) {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 dark:bg-black/70 flex items-start justify-center pt-20 px-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onCancel();
      }}
    >
      <div
        className="bg-white dark:bg-[#1a1a1a] rounded-xl w-full max-w-md p-6 relative
        border border-gray-200 dark:border-gray-800 shadow-2xl
        animate-in fade-in zoom-in-95 duration-200"
      >
        <button
          onClick={onCancel}
          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center
          rounded-lg text-gray-400 hover:text-gray-600
          dark:text-gray-500 dark:hover:text-gray-300
          hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
        <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-4">
          Delete
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Are you sure you want to delete this User?
        </p>
        <div className="flex justify-end gap-3">
          <button
            onClick={onCancel}
            className="px-4 py-2 rounded-md border
            text-gray-700 hover:bg-gray-100
            dark:text-gray-300 dark:border-gray-700 dark:hover:bg-gray-800"
          >
            Cancel
          </button>
          
          <button
            onClick={onConfirm}
            className="px-4 py-2 rounded-md
            bg-gray-500 text-white hover:bg-gray-600
            dark:bg-gray-600 dark:hover:bg-gray-700"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
