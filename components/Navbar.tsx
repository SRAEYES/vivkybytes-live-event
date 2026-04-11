'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Bell, Home, Heart, LayoutGrid, Zap } from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="nav-solid sticky top-0 z-50 px-6 py-3 flex items-center justify-between">
      {/* Logo */}
      <Link href="/" className="flex items-center gap-3 group">
        {/* Animated glow box logo */}
        <div className="relative flex items-center justify-center w-10 h-10 rounded-xl overflow-hidden">
          <div className="absolute inset-0" style={{
            background: 'linear-gradient(135deg, #7c3aed 0%, #a78bfa 50%, #60a5fa 100%)',
          }} />
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{
            background: 'linear-gradient(135deg, #f0c040 0%, #e67e22 100%)',
          }} />
          <Zap size={18} className="relative z-10 text-white" fill="white" strokeWidth={0} />
        </div>
        <span className="text-xl font-black tracking-tight">
          <span className="text-white">VICKY</span><span className="grad-text-gold">BYTES</span>
        </span>
      </Link>

      {/* Center — pill nav */}
      <div className="hidden md:flex items-center gap-1 rounded-full px-2 py-1.5" style={{
        background: 'rgba(255,255,255,0.04)',
        border: '1px solid rgba(255,255,255,0.08)',
      }}>
        {[ 
          { href: '/', label: 'Home', icon: <Home size={15} /> },
          { href: '#categories', label: 'Categories', icon: <LayoutGrid size={15} /> },
          { href: '#following', label: 'Following', icon: <Heart size={15} /> },
        ].map(({ href, label, icon }) => (
          <Link
            key={label}
            href={href}
            className={`flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium transition-all
              ${pathname === href
                ? 'bg-white/10 text-white'
                : 'text-white/40 hover:text-white/70 hover:bg-white/5'}`}
          >
            {icon}
            {label}
          </Link>
        ))}
      </div>

      {/* Right side */}
      <div className="flex items-center gap-3">
        {/* Bell */}
        <button className="relative w-10 h-10 rounded-full flex items-center justify-center text-white/40 hover:text-white hover:bg-white/5 transition-all">
          <Bell size={18} />
          <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-red-500 ring-1 ring-[#101018]" />
        </button>

        {/* Login button */}
        <button className="px-5 py-2 rounded-full text-sm font-semibold text-black transition-all hover:opacity-90" style={{
          background: 'linear-gradient(135deg, #f0c040 0%, #e67e22 100%)',
        }}>
          Login
        </button>
      </div>
    </nav>
  );
}
