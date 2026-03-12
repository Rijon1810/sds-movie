'use client';

import { useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { Search, Bookmark, Menu, X } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import NavLogo from '@/components/navbar/NavLogo';
import DesktopNav from '@/components/navbar/DesktopNav';
import DesktopAuth from '@/components/navbar/DesktopAuth';
import MobileMenu from '@/components/navbar/MobileMenu';

const NAV_LINKS = [
  { href: '/search', label: 'Search', icon: Search },
  { href: '/watchlist', label: 'Watchlist', icon: Bookmark },
];

export default function Navbar() {
  const { user, logout, loading } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    router.push('/login');
    setMobileOpen(false);
  };

  // Hide Watchlist link for guests
  const visibleLinks = NAV_LINKS.filter(
    (l) => l.href !== '/watchlist' || !!user
  );

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gray-950/80 backdrop-blur-md border-b border-white/5">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <div className="flex items-center justify-between h-16">
          <NavLogo />

          <DesktopNav links={visibleLinks} pathname={pathname} />

          {!loading && (
            <DesktopAuth user={user} onLogout={handleLogout} />
          )}

          {/* Mobile toggle */}
          <button
            className="md:hidden p-2 text-gray-400 hover:text-white transition-colors"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {!loading && (
        <MobileMenu
          open={mobileOpen}
          links={visibleLinks}
          pathname={pathname}
          user={user}
          onClose={() => setMobileOpen(false)}
          onLogout={handleLogout}
        />
      )}
    </header>
  );
}

