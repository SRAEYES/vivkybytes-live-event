'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Search, Users, Heart } from 'lucide-react';
import { events } from '@/data/events';
import EventCard from '@/components/EventCard';

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
};

export default function FollowingPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const followingEvents = useMemo(() => {
    // No backend: simulate “Following” with a curated subset.
    // Prefer live events first, then upcoming.
    const sorted = [...events].sort((a, b) => {
      if (a.isLive !== b.isLive) return a.isLive ? -1 : 1;
      return a.scheduledTime.getTime() - b.scheduledTime.getTime();
    });

    const filtered = sorted.filter((e) => {
      const q = searchQuery.trim().toLowerCase();
      if (!q) return true;
      return e.title.toLowerCase().includes(q) || e.hostName.toLowerCase().includes(q);
    });

    return filtered;
  }, [searchQuery]);

  return (
    <div className="flex-1 w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8">
          <div>
            <h1 className="text-3xl sm:text-4xl font-black text-white">
              Your <span className="grad-text">Following</span>
            </h1>
            <p className="text-white/35 text-sm mt-2 max-w-xl">
              A curated feed of creators you follow. (Simulated locally — no backend.)
            </p>
          </div>

          <div className="w-full md:w-auto">
            <div className="relative group">
              <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                <Search size={16} className="text-white/30 group-focus-within:text-violet-400 transition-colors" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search creators or events…"
                className="w-full md:w-80 pl-10 pr-4 py-3 glass-panel rounded-full text-sm text-white placeholder-white/25 focus:outline-none focus:ring-2 focus:ring-violet-500/40 transition-all"
              />
            </div>
          </div>
        </div>

        <div className="glass-panel rounded-2xl p-4 mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="glass-icon w-10 h-10 rounded-2xl flex items-center justify-center text-violet-300">
              <Users size={18} />
            </div>
            <div>
              <p className="text-white font-semibold">Following feed</p>
              <p className="text-white/35 text-sm">Showing {followingEvents.length} events</p>
            </div>
          </div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold glass-icon text-white/70 hover:text-white transition-all"
          >
            <Heart size={16} /> Explore Live Now
          </Link>
        </div>

        {followingEvents.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-20 h-20 glass-icon rounded-3xl flex items-center justify-center mb-6">
              <Heart size={32} className="text-white/25" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">No matches</h3>
            <p className="text-white/30 max-w-sm">Try a different search term.</p>
          </div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
          >
            {followingEvents.map((event, i) => (
              <EventCard key={event.id} event={event} index={i} />
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}
