'use client';

import { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import { 
  fetchUsers, 
  setPage, 
  setSearch, 
  clearSearch, 
  openSideSheet, 
  openDeleteModal 
} from '@/redux/slices/userSlice';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { cn } from '@/lib/utils';
import { Search, Edit2, Trash2, ChevronLeft, ChevronRight, X } from 'lucide-react';

export const UserTable = () => {
  const dispatch = useAppDispatch();
  const { users, total, page, size, search, loading } = useAppSelector((state) => state.user);
  const [localSearch, setLocalSearch] = useState(search);

  // Debounced search effect
  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch(setSearch(localSearch));
    }, 500); // 500ms debounce
    
    return () => clearTimeout(timer);
  }, [localSearch, dispatch]);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch, page, size, search]);

  const handleClear = () => {
    setLocalSearch('');
    dispatch(clearSearch());
  };

  const totalPages = Math.ceil(total / size);

  return (
    <div className="space-y-6">
      {/* Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 h-4 w-4" />
          <input
            type="text"
            className="h-11 w-full rounded-xl border-none bg-slate-100 pl-10 pr-10 text-sm focus:ring-2 focus:ring-indigo-600 transition-all duration-200"
            placeholder="Search by name or email..."
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
          />
          {localSearch && (
            <button
              type="button"
              onClick={handleClear}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
            >
              <X size={16} />
            </button>
          )}
        </div>
        
        <Button onClick={() => dispatch(openSideSheet(null))} className="w-full sm:w-auto">
          Add New User
        </Button>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm ring-1 ring-slate-200">
        <div className="min-w-full overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/50">
                <th className="px-6 py-4 font-bold text-slate-900 uppercase tracking-wider text-xs">ID</th>
                <th className="px-6 py-4 font-bold text-slate-900 uppercase tracking-wider text-xs">Name</th>
                <th className="px-6 py-4 font-bold text-slate-900 uppercase tracking-wider text-xs">Email</th>
                <th className="px-6 py-4 font-bold text-slate-900 uppercase tracking-wider text-xs text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                Array.from({ length: size }).map((_, i) => (
                  <tr key={i} className="animate-pulse">
                     <td className="px-6 py-4"><div className="h-4 w-4 bg-slate-100 rounded"></div></td>
                     <td className="px-6 py-4"><div className="h-4 w-32 bg-slate-100 rounded"></div></td>
                     <td className="px-6 py-4"><div className="h-4 w-48 bg-slate-100 rounded"></div></td>
                     <td className="px-6 py-4 text-right"><div className="ml-auto h-4 w-16 bg-slate-100 rounded"></div></td>
                  </tr>
                ))
              ) : users.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-12 text-center text-slate-500 font-medium italic">
                    No users found matching your criteria.
                  </td>
                </tr>
              ) : (
                users.map((user) => (
                  <tr 
                    key={user.id} 
                    className="group hover:bg-slate-50/50 transition-colors cursor-pointer"
                    onClick={() => dispatch(openSideSheet(user))}
                  >
                    <td className="px-6 py-4 font-medium text-slate-500">{user.id}</td>
                    <td className="px-6 py-4 font-semibold text-slate-900">{user.name}</td>
                    <td className="px-6 py-4 text-slate-600">{user.email}</td>
                    <td className="px-6 py-4 text-right space-x-2" onClick={(e) => e.stopPropagation()}>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-indigo-600 hover:bg-indigo-50"
                        onClick={() => dispatch(openSideSheet(user))}
                      >
                        <Edit2 size={16} />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-rose-600 hover:bg-rose-50"
                        onClick={() => dispatch(openDeleteModal(user))}
                      >
                        <Trash2 size={16} />
                      </Button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {total > 0 && (
          <div className="flex items-center justify-between border-t border-slate-100 px-6 py-4 bg-slate-50/30">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest">
              Showing <span className="text-slate-900">{(page - 1) * size + 1}</span> to{' '}
              <span className="text-slate-900">{Math.min(page * size, total)}</span> of{' '}
              <span className="text-slate-900">{total}</span>
            </p>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                disabled={page === 1}
                onClick={() => dispatch(setPage(page - 1))}
              >
                <ChevronLeft size={16} />
              </Button>
              <div className="flex items-center gap-1">
                {Array.from({ length: totalPages }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => dispatch(setPage(i + 1))}
                    className={cn(
                      'h-8 w-8 rounded-lg text-xs font-bold transition-all duration-200',
                      page === i + 1 
                        ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200' 
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    )}
                  >
                    {i + 1}
                  </button>
                )).slice(Math.max(0, page - 3), Math.min(totalPages, page + 2))}
              </div>
              <Button
                variant="outline"
                size="sm"
                disabled={page === totalPages}
                onClick={() => dispatch(setPage(page + 1))}
              >
                <ChevronRight size={16} />
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
