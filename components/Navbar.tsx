'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Search, Bell, Tv, Home, Heart, User, LayoutGrid } from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="glass-panel sticky top-0 z-50 px-6 py-3 flex items-center justify-between">
      {/* Logo */}
      <Link href="/" className="flex items-center gap-3 group">
        <div className="relative flex items-center justify-center glass-icon w-10 h-10 rounded-2xl text-violet-400 shadow-lg transition-all">
          <Tv size={20} strokeWidth={2.5} />
        </div>
        <span className="text-xl font-bold tracking-tight">
          Vicky<span className="grad-text">Bytes</span>
        </span>
      </Link>

      {/* Center — glassmorphic pill nav */}
      <div className="hidden md:flex items-center gap-1 glass-icon rounded-full px-2 py-2">
        {[
          { href: '/', label: 'Live Now', icon: <Home size={16} /> },
          { href: '#', label: 'Categories', icon: <LayoutGrid size={16} /> },
          { href: '#', label: 'Following', icon: <Heart size={16} /> },
        ].map(({ href, label, icon }) => (
          <Link
            key={label}
            href={href}
            className={`flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium transition-all
              ${pathname === href
                ? 'bg-white/10 text-white shadow-inner'
                : 'text-white/50 hover:text-white hover:bg-white/5'}`}
          >
            {icon}
            {label}
          </Link>
        ))}
      </div>

      {/* Right side glass icons */}
      <div className="flex items-center gap-3">
        {/* Search glass pill */}
        <div className="hidden sm:flex items-center gap-2 glass-icon rounded-full px-4 py-2 text-white/40 text-sm cursor-pointer hover:text-white/70 transition-colors">
          <Search size={16} />
          <span>Search</span>
        </div>

        {/* Bell */}
        <button className="glass-icon relative w-10 h-10 rounded-full flex items-center justify-center text-white/50 hover:text-white">
          <Bell size={18} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-pink-500 ring-1 ring-[#0d0d14]" />
        </button>

        {/* Avatar */}
        <button className="relative w-10 h-10 rounded-full overflow-hidden ring-2 ring-violet-500/40 hover:ring-violet-400 transition-all">
          <img src="https://i.pravatar.cc/150?img=11" alt="User" className="w-full h-full object-cover" />
        </button>
      </div>
    </nav>
  );
}
