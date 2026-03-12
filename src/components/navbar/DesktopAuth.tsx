import Link from 'next/link';
import { LogIn, LogOut, User } from 'lucide-react';

interface DesktopAuthProps {
  user: { name: string } | null;
  onLogout: () => void;
}

export default function DesktopAuth({ user, onLogout }: DesktopAuthProps) {
  return (
    <div className="hidden md:flex items-center gap-3">
      {user ? (
        <>
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <span className="p-1.5 bg-white/10 rounded-full">
              <User size={14} aria-hidden="true" />
            </span>
            <span className="max-w-[120px] truncate">{user.name}</span>
          </div>
          <button
            onClick={onLogout}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-gray-400 hover:text-white hover:bg-white/5 transition-all duration-200"
            aria-label="Log out"
          >
            <LogOut size={16} aria-hidden="true" />
            Logout
          </button>
        </>
      ) : (
        <Link
          href="/login"
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-red-600 hover:bg-red-500 text-white transition-all duration-200"
        >
          <LogIn size={16} aria-hidden="true" />
          Login
        </Link>
      )}
    </div>
  );
}
