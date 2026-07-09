import React from 'react';
import { useAuth } from '../context/AuthContext';
import { LogOut, CheckSquare, User as UserIcon } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();

  if (!user) return null;

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {}
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white shadow-lg shadow-blue-500/20">
              <CheckSquare className="h-5 w-5" />
            </div>
            <span className="text-xl font-bold tracking-tight text-white">
              Task<span className="text-blue-500">Manager</span>
            </span>
          </div>

          {}
          <div className="flex items-center gap-4">
            <div className="hidden items-center gap-2 rounded-full border border-slate-800 bg-slate-900 py-1.5 px-3.5 sm:flex">
              <UserIcon className="h-4 w-4 text-blue-400" />
              <span className="text-sm font-medium text-slate-300">
                Hi, {user.name}
              </span>
            </div>

            <button
              onClick={logout}
              className="flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900 py-2 px-4 text-sm font-medium text-slate-300 hover:bg-slate-800 hover:text-white transition-all cursor-pointer"
            >
              <LogOut className="h-4 w-4 text-rose-500" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
