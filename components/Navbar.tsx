'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Search, Bell, Tv, Home, Heart, User, LayoutGrid, Settings, LogOut } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const pathname = usePathname();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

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
        <Link
          href="/"
          className={`flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium transition-all ${pathname === '/' ? 'bg-white/10 text-white shadow-inner' : 'text-white/50 hover:text-white hover:bg-white/5'}`}
        >
          <Home size={16} /> Live Now
        </Link>
        <Link
          href="/#categories"
          className="flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium transition-all text-white/50 hover:text-white hover:bg-white/5"
        >
          <LayoutGrid size={16} /> Categories
        </Link>
        <Link
          href="/#categories"
          className="flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium transition-all text-white/50 hover:text-white hover:bg-white/5"
        >
          <Heart size={16} /> Following
        </Link>
      </div>

      {/* Right side glass icons */}
      <div className="flex items-center gap-3 relative">
        {/* Bell */}
        <div className="relative">
          <button 
            onClick={() => { setShowNotifications(!showNotifications); setShowProfile(false); }}
            className="glass-icon relative w-10 h-10 rounded-full flex items-center justify-center text-white/50 hover:text-white"
          >
            <Bell size={18} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-pink-500 ring-1 ring-[#0d0d14]" />
          </button>

          <AnimatePresence>
            {showNotifications && (
              <motion.div 
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className="absolute right-0 mt-3 w-80 glass-panel rounded-2xl shadow-2xl p-4 origin-top-right"
              >
                <div className="flex justify-between items-center mb-3 pb-2 border-b border-white/10">
                  <h3 className="text-white font-bold text-sm">Notifications</h3>
                  <span className="text-xs text-violet-400 cursor-pointer">Mark all read</span>
                </div>
                <div className="flex flex-col gap-3">
                  <div className="flex gap-3 items-start p-2 rounded-xl hover:bg-white/5 transition-colors cursor-pointer">
                    <div className="w-8 h-8 rounded-full bg-pink-500/20 text-pink-400 flex items-center justify-center flex-shrink-0">
                      <Tv size={14} />
                    </div>
                    <div>
                      <p className="text-sm text-white/90">Stellar Odyssey is now Live!</p>
                      <p className="text-xs text-white/40 mt-1">2 mins ago</p>
                    </div>
                  </div>
                  <div className="flex gap-3 items-start p-2 rounded-xl hover:bg-white/5 transition-colors cursor-pointer">
                    <img src="https://i.pravatar.cc/150?img=4" alt="Host" className="w-8 h-8 rounded-full flex-shrink-0" />
                    <div>
                      <p className="text-sm text-white/90">CodeWithVicky scheduled a new event.</p>
                      <p className="text-xs text-white/40 mt-1">1 hour ago</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Avatar */}
        <div className="relative">
          <button 
            onClick={() => { setShowProfile(!showProfile); setShowNotifications(false); }}
            className="relative w-10 h-10 rounded-full overflow-hidden ring-2 ring-violet-500/40 hover:ring-violet-400 transition-all"
          >
            <img src="https://i.pravatar.cc/150?img=11" alt="User" className="w-full h-full object-cover" />
          </button>
          
          <AnimatePresence>
            {showProfile && (
              <motion.div 
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className="absolute right-0 mt-3 w-56 glass-panel rounded-2xl shadow-2xl p-2 origin-top-right"
              >
                <div className="px-3 py-3 border-b border-white/5 mb-1">
                  <p className="text-sm font-bold text-white">Vicky Doe</p>
                  <p className="text-xs text-white/40">Premium Subscriber</p>
                </div>
                <div className="flex flex-col">
                  <button className="flex items-center gap-3 px-3 py-2.5 text-sm text-white/70 hover:text-white hover:bg-white/5 rounded-xl transition-colors text-left">
                    <User size={16} /> My Profile
                  </button>
                  <button className="flex items-center gap-3 px-3 py-2.5 text-sm text-white/70 hover:text-white hover:bg-white/5 rounded-xl transition-colors text-left">
                    <Settings size={16} /> Settings
                  </button>
                  <div className="my-1 border-t border-white/5"></div>
                  <button onClick={() => alert("Successfully simulated logout.")} className="flex items-center gap-3 px-3 py-2.5 text-sm text-pink-400 hover:text-pink-300 hover:bg-pink-500/10 rounded-xl transition-colors text-left">
                    <LogOut size={16} /> Log out
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </nav>
  );
}
