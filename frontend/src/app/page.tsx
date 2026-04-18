'use client';

import { UserTable } from "@/components/users/UserTable";
import { UserEditSheet } from "@/components/users/UserEditSheet";
import { DeleteConfirmationModal } from "@/components/users/DeleteConfirmationModal";
import { Users, LayoutDashboard, Settings, LogOut } from "lucide-react";

export default function Home() {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar Navigation */}
      <aside className="w-64 border-r border-slate-200 bg-white hidden lg:flex flex-col">
        <div className="p-8">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-lg shadow-indigo-200">
              <Users size={24} />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900">UserCore</span>
          </div>
        </div>
        
        <nav className="flex-1 px-4 space-y-1">
          <NavItem icon={<LayoutDashboard size={20} />} label="Dashboard" />
          <NavItem icon={<Users size={20} />} label="Users" active />
          <NavItem icon={<Settings size={20} />} label="Settings" />
        </nav>
        
        <div className="p-6 border-t border-slate-100">
          <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 cursor-pointer transition-colors group">
            <div className="h-8 w-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
              <LogOut size={16} />
            </div>
            <span className="text-sm font-semibold text-slate-600 group-hover:text-slate-900 transition-colors">Logout</span>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 bg-slate-50 overflow-hidden">
        {/* Header */}
        <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-8 shrink-0">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">User Management</h1>
            <p className="text-sm text-slate-500 font-medium">View and manage your organization's members</p>
          </div>
          <div className="flex items-center gap-4">
             <div className="h-10 w-10 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-sm">
                KR
             </div>
          </div>
        </header>

        {/* Paginated Content */}
        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-7xl mx-auto">
            <UserTable />
          </div>
        </div>
      </main>

      {/* Global UI Components */}
      <UserEditSheet />
      <DeleteConfirmationModal />
    </div>
  );
}

function NavItem({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) {
  return (
    <div className={`
      flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all duration-200 group
      ${active ? 'bg-indigo-50 text-indigo-600' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'}
    `}>
      <span className={active ? 'text-indigo-600' : 'text-slate-400 group-hover:text-slate-600 transition-colors'}>
        {icon}
      </span>
      <span className="text-sm font-bold">{label}</span>
      {active && <div className="ml-auto h-1.5 w-1.5 rounded-full bg-indigo-600 shadow-sm" />}
    </div>
  );
}
