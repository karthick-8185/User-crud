'use client';

import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import { closeDeleteModal, deleteUserAsync } from '@/redux/slices/userSlice';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { AlertTriangle } from 'lucide-react';

export const DeleteConfirmationModal = () => {
  const dispatch = useAppDispatch();
  const { isDeleteModalOpen, userToDelete, loading } = useAppSelector((state) => state.user);

  if (!userToDelete) return null;

  const handleDelete = async () => {
    await dispatch(deleteUserAsync(userToDelete.id));
    dispatch(closeDeleteModal());
  };

  return (
    <Modal
      isOpen={isDeleteModalOpen}
      onClose={() => dispatch(closeDeleteModal())}
      title="Delete User"
      width="sm"
    >
      <div className="flex flex-col items-center text-center gap-4">
        <div className="h-14 w-14 rounded-full bg-rose-50 flex items-center justify-center text-rose-500">
          <AlertTriangle size={32} />
        </div>
        <div className="space-y-2">
          <p className="text-slate-900 font-semibold text-lg">Are you sure?</p>
          <p className="text-slate-500 text-sm">
            This action will permanently delete <span className="font-bold text-slate-700">{userToDelete.name}</span>'s account and all associated data. This cannot be undone.
          </p>
        </div>
        <div className="flex gap-3 w-full mt-2">
          <Button variant="outline" className="flex-1" onClick={() => dispatch(closeDeleteModal())}>
            Cancel
          </Button>
          <Button variant="danger" className="flex-1" onClick={handleDelete} isLoading={loading}>
            Delete User
          </Button>
        </div>
      </div>
    </Modal>
  );
};
