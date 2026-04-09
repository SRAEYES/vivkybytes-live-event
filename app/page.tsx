'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Flame, Gamepad2, Laptop, Music, BookOpen, Film, Bitcoin } from 'lucide-react';
import { events, Category } from '@/data/events';
import EventCard from '@/components/EventCard';

const categories: { name: Category | 'All', icon: React.ReactNode }[] = [
  { name: 'All', icon: <Flame size={18} /> },
  { name: 'Gaming', icon: <Gamepad2 size={18} /> },
  { name: 'Tech', icon: <Laptop size={18} /> },
  { name: 'Music', icon: <Music size={18} /> },
  { name: 'Education', icon: <BookOpen size={18} /> },
  { name: 'Entertainment', icon: <Film size={18} /> },
  { name: 'Crypto', icon: <Bitcoin size={18} /> },
];

export default function Home() {
  const [activeCategory, setActiveCategory] = useState<Category | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredEvents = events.filter((event) => {
    const matchesCategory = activeCategory === 'All' || event.category === activeCategory;
    const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          event.hostName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 mb-20">
      {/* Hero Section */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative rounded-3xl overflow-hidden mb-12 shadow-2xl border border-white/10 group"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-900/90 via-purple-900/80 to-fuchsia-900/90 mix-blend-multiply z-10"></div>
        <img 
          src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=2070&auto=format&fit=crop" 
          alt="Hero background" 
          className="w-full h-64 sm:h-80 md:h-96 object-cover transition-transform duration-[20s] group-hover:scale-110"
        />
        <div className="absolute inset-0 z-20 flex flex-col justify-center items-center text-center px-6 sm:px-12 lg:px-20">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-rose-500/20 text-rose-300 border border-rose-500/30 rounded-full px-4 py-1.5 text-sm font-semibold mb-6 backdrop-blur-md animate-pulse"
          >
            <span className="w-2 h-2 rounded-full bg-rose-500"></span>
            Featured Live Event
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mb-4 max-w-3xl leading-tight mx-auto"
          >
            Experience The World's Best <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 to-rose-400">Live Streams</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-lg text-gray-200 mb-8 max-w-xl mx-auto"
          >
            Join millions of viewers worldwide. Discover gaming, music, tech conferences, and premium live content right now.
          </motion.p>
        </div>
      </motion.div>

      {/* Filters and Search Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-6 lg:sticky lg:top-[76px] z-40 bg-[#0f0c29]/95 backdrop-blur-xl p-4 rounded-2xl border border-white/5 shadow-xl shadow-black/40">
        
        {/* Categories (Scrollable horizontally on small screens) */}
        <div className="flex items-center gap-2 w-full md:w-max overflow-x-auto pb-2 md:pb-0 scrollbar-hide no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat.name}
              onClick={() => setActiveCategory(cat.name)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full whitespace-nowrap transition-all font-medium text-sm border ${
                activeCategory === cat.name 
                  ? 'bg-fuchsia-500 text-white border-fuchsia-500 shadow-[0_0_15px_rgba(255,0,127,0.4)]' 
                  : 'bg-white/5 text-gray-400 border-white/5 hover:bg-white/10 hover:text-white'
              }`}
            >
              {cat.icon}
              {cat.name}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="w-full md:w-auto relative group">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search size={20} className="text-gray-400 group-focus-within:text-fuchsia-400 transition-colors" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search events, hosts..."
            className="w-full md:w-80 pl-11 pr-4 py-3 bg-black/40 border border-white/10 rounded-2xl text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-fuchsia-500/50 focus:border-fuchsia-500 transition-all font-medium"
          />
        </div>
      </div>

      {/* Event Grid */}
      {filteredEvents.length > 0 ? (
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {filteredEvents.map((event, index) => (
            <EventCard key={event.id} event={event} index={index} />
          ))}
        </motion.div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mb-6">
            <Search size={40} className="text-gray-500" />
          </div>
          <h3 className="text-2xl font-bold text-white mb-2">No events found</h3>
          <p className="text-gray-400 max-w-md">Try adjusting your filters or search query to find what you're looking for.</p>
          <button 
            onClick={() => { setActiveCategory('All'); setSearchQuery(''); }}
            className="mt-6 px-6 py-3 bg-fuchsia-500 hover:bg-fuchsia-600 text-white rounded-full font-medium transition-colors"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}