'use client';

import { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import { closeSideSheet, updateUserAsync, createUserAsync } from '@/redux/slices/userSlice';
import { SideSheet } from '../ui/SideSheet';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';

export const UserEditSheet = () => {
  const dispatch = useAppDispatch();
  const { isSideSheetOpen, selectedUser, loading } = useAppSelector((state) => state.user);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    if (selectedUser) {
      setFormData({
        name: selectedUser.name,
        email: selectedUser.email,
        password: '',
      });
    } else {
      setFormData({
        name: '',
        email: '',
        password: '',
      });
    }
    setErrors({});
  }, [selectedUser, isSideSheetOpen]);

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!formData.name) newErrors.name = 'Name is required';
    if (!formData.email) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
    
    if (!selectedUser && !formData.password) {
      newErrors.password = 'Password is required for new users';
    } else if (formData.password && formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      if (selectedUser) {
        const updateData: any = { 
          name: formData.name, 
          email: formData.email 
        };
        if (formData.password) updateData.password = formData.password;
        
        await dispatch(updateUserAsync({ id: selectedUser.id, data: updateData })).unwrap();
      } else {
        await dispatch(createUserAsync(formData)).unwrap();
      }
      dispatch(closeSideSheet());
    } catch (err: any) {
      setErrors({ api: err.message || 'Action failed' });
    }
  };

  return (
    <SideSheet
      isOpen={isSideSheetOpen}
      onClose={() => dispatch(closeSideSheet())}
      title={selectedUser ? 'Edit User' : 'Create New User'}
      description={selectedUser ? `Update profile details for ${selectedUser.name}` : 'Fill in the details to add a new user to the system.'}
      footer={
        <div className="flex gap-3">
          <Button variant="outline" className="flex-1" onClick={() => dispatch(closeSideSheet())}>
            Cancel
          </Button>
          <Button className="flex-1" onClick={handleSubmit} isLoading={loading}>
            {selectedUser ? 'Save Changes' : 'Create User'}
          </Button>
        </div>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        {errors.api && (
          <div className="p-4 rounded-xl bg-rose-50 border border-rose-100 text-rose-600 text-sm font-medium">
            {errors.api}
          </div>
        )}
        
        <Input
          label="Full Name"
          placeholder="e.g. John Doe"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          error={errors.name}
        />
        
        <Input
          label="Email Address"
          type="email"
          placeholder="e.g. john@example.com"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          error={errors.email}
        />
        
        <Input
          label={selectedUser ? 'New Password (Optional)' : 'Password'}
          type="password"
          placeholder="••••••••"
          value={formData.password}
          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          error={errors.password}
          description={selectedUser ? "Leave blank to keep current password" : "At least 8 characters"}
        />
      </form>
    </SideSheet>
  );
};
