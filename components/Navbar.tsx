'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Search, Bell, Menu, Tv } from 'lucide-react';


export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="glass-panel sticky top-0 z-50 px-6 py-4 flex items-center justify-between shadow-lg">
      <div className="flex items-center gap-6">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="relative flex items-center justify-center bg-gradient-to-tr from-rose-500 to-fuchsia-600 p-2 rounded-xl text-white shadow-lg transition-transform group-hover:scale-105">
            <Tv size={24} strokeWidth={2.5} />
            <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 rounded-xl transition-opacity"></div>
          </div>
          <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-100 to-gray-400">
            Vicky<span className="text-fuchsia-500">Bytes</span>
          </span>
        </Link>
        
        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-4 ml-6">
          <Link 
            href="/" 
            className={`px-4 py-2 rounded-full transition-all ${pathname === '/' ? 'bg-white/10 text-white' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
          >
            Live Now
          </Link>
          <button 
            onClick={() => alert('Categories coming soon!')}
            className="px-4 py-2 rounded-full text-gray-400 hover:text-white hover:bg-white/5 transition-all"
          >
            Categories
          </button>
          <button 
            onClick={() => alert('Following coming soon!')}
            className="px-4 py-2 rounded-full text-gray-400 hover:text-white hover:bg-white/5 transition-all"
          >
            Following
          </button>
        </div>
      </div>

      <div className="flex items-center gap-4">
        {/* Removed duplicate global search bar to avoid overlapping with page search */}

        <button 
          onClick={() => alert('No new notifications!')}
          className="relative p-2 text-gray-400 hover:text-white transition-colors"
        >
          <Bell size={22} />
          <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-rose-500 rounded-full border-2 border-[var(--background)]"></span>
        </button>

        <button 
          onClick={() => alert('Profile options clicked!')}
          className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 via-purple-500 to-fuchsia-500 p-[2px] ml-2 group overflow-hidden"
        >
          <div className="w-full h-full rounded-full bg-black/50 backdrop-blur-sm overflow-hidden flex items-center justify-center transition-all group-hover:bg-transparent">
             <img src="https://i.pravatar.cc/150?img=11" alt="User" className="w-full h-full object-cover" />
          </div>
        </button>

        <button 
          onClick={() => alert('Mobile menu opened!')}
          className="md:hidden p-2 text-gray-400 hover:text-white"
        >
          <Menu size={24} />
        </button>
      </div>
    </nav>
  );
}
