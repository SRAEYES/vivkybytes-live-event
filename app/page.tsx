'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Flame, Gamepad2, Laptop, Music, BookOpen, Film, Bitcoin, Globe, Link2, Share2, ExternalLink } from 'lucide-react';
import { events, Category } from '@/data/events';
import EventCard from '@/components/EventCard';
import HeroCarousel from '@/components/HeroCarousel';

/* ---------- Data ---------- */
const categories: { name: Category | 'All'; icon: React.ReactNode }[] = [
  { name: 'All', icon: <Flame size={16} /> },
  { name: 'Gaming', icon: <Gamepad2 size={16} /> },
  { name: 'Tech', icon: <Laptop size={16} /> },
  { name: 'Music', icon: <Music size={16} /> },
  { name: 'Education', icon: <BookOpen size={16} /> },
  { name: 'Entertainment', icon: <Film size={16} /> },
  { name: 'Crypto', icon: <Bitcoin size={16} /> },
];

const footerLinks = {
  Menu: ['Help', 'Services', 'Company'],
  Business: ['Movie', 'Web Series', 'Pay TV'],
  Investors: ['Annual Report', 'Stocks', 'Financial'],
};

/** Stagger animation for the grid */
const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
};

/* ---------- Component ---------- */
export default function Home() {
  const [activeCategory, setActiveCategory] = useState<Category | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredEvents = events.filter((e) => {
    const matchCat = activeCategory === 'All' || e.category === activeCategory;
    const matchSearch =
      e.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.hostName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="flex-1 w-full">
      {/* ── Hero ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <HeroCarousel />
      </div>

      {/* ── Popular Shows Section ── */}
      <section id="categories" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-10"
        >
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-2">Popular <span className="grad-text">Shows</span></h2>
          <p className="text-white/30 text-sm tracking-widest uppercase">Online Streaming</p>
        </motion.div>

        {/* Filter Tabs + Search */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-10 sticky top-[64px] z-40 py-3">
          {/* Category pills */}
          <div className="w-full md:w-auto max-w-full min-w-0 flex items-center glass-panel rounded-full px-1.5 py-1.5 sm:px-2 sm:py-2 gap-1 overflow-x-auto no-scrollbar">
            {categories.map((cat) => (
              <motion.button
                key={cat.name}
                onClick={() => setActiveCategory(cat.name)}
                whileTap={{ scale: 0.95 }}
                className={`shrink-0 flex items-center gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full whitespace-nowrap text-xs sm:text-sm font-semibold transition-all
                  ${activeCategory === cat.name
                    ? 'text-white shadow-inner'
                    : 'text-white/40 hover:text-white/70'}`}
                style={activeCategory === cat.name ? {
                  background: 'linear-gradient(135deg, rgba(124,58,237,0.6), rgba(79,70,229,0.6))',
                  boxShadow: '0 0 20px rgba(124,58,237,0.3)',
                  border: '1px solid rgba(167,139,250,0.3)',
                } : {}}
              >
                {cat.icon}
                {cat.name}
              </motion.button>
            ))}
          </div>

          {/* Search */}
          <div className="relative group w-full md:w-auto flex-shrink-0">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
              <Search size={16} className="text-white/30 group-focus-within:text-violet-400 transition-colors" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search events, hosts…"
              className="w-full sm:w-72 pl-10 pr-4 py-3 glass-panel rounded-full text-sm text-white placeholder-white/25 focus:outline-none focus:ring-2 focus:ring-violet-500/40 transition-all"
            />
          </div>
        </div>

        {/* Card Grid */}
        {filteredEvents.length > 0 ? (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
          >
            {filteredEvents.map((event, i) => (
              <EventCard key={event.id} event={event} index={i} />
            ))}
          </motion.div>
        ) : (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-20 h-20 glass-icon rounded-3xl flex items-center justify-center mb-6">
              <Search size={32} className="text-white/25" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">No results found</h3>
            <p className="text-white/30 max-w-sm">Try a different category or search term.</p>
            <motion.button
              whileTap={{ scale: 0.96 }}
              onClick={() => { setActiveCategory('All'); setSearchQuery(''); }}
              className="mt-6 px-6 py-3 rounded-full text-sm font-bold text-white"
              style={{ background: 'linear-gradient(135deg, #7c3aed, #4f46e5)' }}
            >
              Clear Filters
            </motion.button>
          </div>
        )}
      </section>

      {/* ── Footer ── */}
      <footer className="mt-8 border-t border-white/5">
        {/* Newsletter bar */}
        <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-black text-white mb-1">Stay in the loop</h3>
            <p className="text-white/30 text-sm">Get the latest premieres and live events delivered to your inbox.</p>
          </div>
          <div className="flex gap-3 w-full md:w-auto">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 md:w-64 px-5 py-3 glass-panel rounded-full text-sm text-white placeholder-white/25 focus:outline-none focus:ring-2 focus:ring-violet-500/40"
            />
            <button
              className="px-6 py-3 rounded-full text-sm font-bold text-white whitespace-nowrap"
              style={{ background: 'linear-gradient(135deg, #7c3aed, #2563eb)' }}
            >
              Subscribe
            </button>
          </div>
        </div>

        {/* Link columns */}
        <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <span className="text-xl font-black text-white">Vicky<span className="grad-text">Bytes</span></span>
            <p className="text-white/30 text-sm mt-3 leading-relaxed">
              A premium streaming platform for cinematic stories, live events, and exclusive content.
            </p>
            <div className="flex items-center gap-3 mt-5">
              {[Globe, Link2, Share2, ExternalLink].map((Icon, i) => (
                <button key={i} className="glass-icon w-9 h-9 rounded-full flex items-center justify-center text-white/40 hover:text-white">
                  <Icon size={15} />
                </button>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group}>
              <p className="text-white/60 text-xs font-bold tracking-widest uppercase mb-4">{group}</p>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-white/30 hover:text-white text-sm transition-colors">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/5 py-6 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex items-center justify-between flex-wrap gap-4">
          <p className="text-white/20 text-xs">© 2026 VickyBytes. All rights reserved.</p>
          <div className="flex gap-5">
            {['Privacy Policy', 'Terms of Service', 'Cookies'].map((l) => (
              <a key={l} href="#" className="text-white/20 hover:text-white/40 text-xs transition-colors">{l}</a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}