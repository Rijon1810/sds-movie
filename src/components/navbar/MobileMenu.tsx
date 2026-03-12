import Link from "next/link";
import { LogIn, LogOut, User, LucideIcon } from "lucide-react";
import clsx from "clsx";

interface NavLink {
  href: string;
  label: string;
  icon: LucideIcon;
}

interface MobileMenuProps {
  open: boolean;
  links: NavLink[];
  pathname: string;
  user: { name: string } | null;
  onClose: () => void;
  onLogout: () => void;
}

export default function MobileMenu({
  open,
  links,
  pathname,
  user,
  onClose,
  onLogout,
}: MobileMenuProps) {
  return (
    <div
      className={clsx(
        "md:hidden border-t border-white/5 bg-gray-950/95 backdrop-blur-md overflow-hidden transition-all duration-300",
        open ? "max-h-80 opacity-100" : "max-h-0 opacity-0",
      )}
      aria-hidden={!open}
    >
      <div className="px-4 py-4 space-y-1">
        {links.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            onClick={onClose}
            className={clsx(
              "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200",
              pathname === href
                ? "bg-white/10 text-white"
                : "text-gray-400 hover:text-white hover:bg-white/5",
            )}
          >
            <Icon size={18} aria-hidden="true" />
            {label}
          </Link>
        ))}

        <div className="pt-2 border-t border-white/5">
          {user ? (
            <>
              <div className="flex items-center gap-2 px-4 py-2 text-sm text-gray-500">
                <User size={14} aria-hidden="true" />
                <span>{user.name}</span>
              </div>
              <button
                onClick={onLogout}
                className="flex items-center gap-3 w-full px-4 py-3 rounded-lg text-sm font-medium text-gray-400 hover:text-white hover:bg-white/5 transition-all"
              >
                <LogOut size={18} aria-hidden="true" />
                Logout
              </button>
            </>
          ) : (
            <Link
              href="/login"
              onClick={onClose}
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium bg-red-600 hover:bg-red-500 text-white transition-all"
            >
              <LogIn size={18} aria-hidden="true" />
              Login / Sign Up
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
