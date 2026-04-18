import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { User, UserListResponse, UserUpdate, UserCreate } from '../../types/user';
import { userApi } from '../../services/api';
import { addToast } from './toastSlice';

interface UserState {
  users: User[];
  total: number;
  page: number;
  size: number;
  search: string;
  loading: boolean;
  error: string | null;
  // UI State
  isSideSheetOpen: boolean;
  selectedUser: User | null;
  isDeleteModalOpen: boolean;
  userToDelete: User | null;
}

const initialState: UserState = {
  users: [],
  total: 0,
  page: 1,
  size: 5,
  search: '',
  loading: false,
  error: null,
  isSideSheetOpen: false,
  selectedUser: null,
  isDeleteModalOpen: false,
  userToDelete: null,
};

export const fetchUsers = createAsyncThunk(
  'users/fetchUsers',
  async (_, { getState }) => {
    const { user } = getState() as { user: UserState };
    const response = await userApi.getUsers(user.page, user.size, user.search);
    return response;
  }
);

export const deleteUserAsync = createAsyncThunk(
  'users/deleteUser',
  async (id: number, { dispatch }) => {
    try {
      await userApi.deleteUser(id);
      dispatch(addToast({ message: 'User deleted successfully', type: 'success' }));
      dispatch(fetchUsers());
    } catch (error: any) {
      dispatch(addToast({ message: error.message || 'Failed to delete user', type: 'error' }));
      throw error;
    }
  }
);

export const updateUserAsync = createAsyncThunk(
  'users/updateUser',
  async ({ id, data }: { id: number; data: UserUpdate }, { dispatch }) => {
    try {
      await userApi.updateUser(id, data);
      dispatch(addToast({ message: 'User updated successfully', type: 'success' }));
      dispatch(fetchUsers());
    } catch (error: any) {
      dispatch(addToast({ message: error.message || 'Failed to update user', type: 'error' }));
      throw error;
    }
  }
);

export const createUserAsync = createAsyncThunk(
  'users/createUser',
  async (data: UserCreate, { dispatch }) => {
    try {
      await userApi.createUser(data);
      dispatch(addToast({ message: 'User created successfully', type: 'success' }));
      dispatch(fetchUsers());
    } catch (error: any) {
      dispatch(addToast({ message: error.message || 'Failed to create user', type: 'error' }));
      throw error;
    }
  }
);

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setPage: (state, action: PayloadAction<number>) => {
      state.page = action.payload;
    },
    setSearch: (state, action: PayloadAction<string>) => {
      state.search = action.payload;
      state.page = 1; // Reset to page 1 on search
    },
    clearSearch: (state) => {
      state.search = '';
      state.page = 1;
    },
    openSideSheet: (state, action: PayloadAction<User | null>) => {
      state.selectedUser = action.payload;
      state.isSideSheetOpen = true;
    },
    closeSideSheet: (state) => {
      state.isSideSheetOpen = false;
      state.selectedUser = null;
    },
    openDeleteModal: (state, action: PayloadAction<User>) => {
      state.userToDelete = action.payload;
      state.isDeleteModalOpen = true;
    },
    closeDeleteModal: (state) => {
      state.isDeleteModalOpen = false;
      state.userToDelete = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action: PayloadAction<UserListResponse>) => {
        state.loading = false;
        state.users = action.payload.items;
        state.total = action.payload.total;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch users';
      })
      // Create User
      .addCase(createUserAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createUserAsync.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(createUserAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to create user';
      })
      // Update User
      .addCase(updateUserAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateUserAsync.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(updateUserAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to update user';
      })
      // Delete User
      .addCase(deleteUserAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteUserAsync.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(deleteUserAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to delete user';
      });
  },
});

export const { 
  setPage, 
  setSearch, 
  clearSearch, 
  openSideSheet, 
  closeSideSheet,
  openDeleteModal,
  closeDeleteModal 
} = userSlice.actions;

export default userSlice.reducer;
