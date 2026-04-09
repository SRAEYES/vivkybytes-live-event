'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { format, isPast } from 'date-fns';
import { Heart, Share2, Play, Users, Calendar } from 'lucide-react';
import { VickyEvent } from '@/data/events';

interface EventCardProps {
  event: VickyEvent;
  index: number;
}

export default function EventCard({ event, index }: EventCardProps) {
  const [liked, setLiked] = useState(false);

  const formattedDate = format(event.scheduledTime, 'MMM dd, yyyy');
  const formattedTime = format(event.scheduledTime, 'hh:mm a');
  const isEventPast = isPast(event.scheduledTime);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      className="glass-panel group relative rounded-2xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-white/5 hover:border-fuchsia-500/50 transition-colors"
    >
      <Link href={`/event/${event.id}`} className="block relative overflow-hidden aspect-video">
        <motion.img 
          src={event.thumbnailUrl} 
          alt={event.title}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-80 group-hover:opacity-60 transition-opacity"></div>

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex items-center gap-2">
          {event.isLive ? (
            <div className="flex items-center gap-1.5 bg-rose-500/90 backdrop-blur-md px-2.5 py-1 rounded-md text-xs font-bold tracking-wide shadow-lg">
              <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
              LIVE
            </div>
          ) : (
            <div className="flex items-center gap-1.5 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-md border border-white/10 text-xs font-medium text-gray-200">
              <Calendar size={12} />
              {formattedDate}
            </div>
          )}
          <div className="bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-md border border-white/10 text-xs font-medium text-gray-200">
            {event.category}
          </div>
        </div>

        {/* Viewers/Status indicator */}
        <div className="absolute top-3 right-3 flex items-center gap-1.5 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-md border border-white/10 text-xs font-medium text-gray-200">
          {event.isLive ? (
            <>
               <Users size={12} className="text-rose-400" />
               {(event.viewers / 1000).toFixed(1)}k
            </>
          ) : (
            <span>{formattedTime}</span>
          )}
        </div>

        {/* Play Button Overlay (visible on hover) */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          <div className="w-14 h-14 rounded-full bg-fuchsia-500/90 flex items-center justify-center backdrop-blur-sm shadow-[0_0_20px_rgba(255,0,127,0.5)] transform scale-75 group-hover:scale-100 transition-transform duration-300">
            <Play size={24} className="text-white ml-1" fill="currentColor" />
          </div>
        </div>
      </Link>

      <div className="p-4">
        <h3 className="font-semibold text-lg line-clamp-1 mb-1 group-hover:text-fuchsia-400 transition-colors">
          <Link href={`/event/${event.id}`}>{event.title}</Link>
        </h3>
        
        <div className="flex items-center gap-2 mb-4">
          <img src={event.hostAvatar} alt={event.hostName} className="w-6 h-6 rounded-full border border-white/20" />
          <span className="text-sm text-gray-400">{event.hostName}</span>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-white/10">
          <div className="flex gap-2">
             <button 
                onClick={() => setLiked(!liked)}
                className={`p-2 rounded-full transition-colors ${liked ? 'bg-rose-500/20 text-rose-500' : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10'}`}
             >
                <Heart size={18} fill={liked ? "currentColor" : "none"} className={liked ? "scale-110 transition-transform" : ""} />
             </button>
             <button 
                onClick={(e) => {
                  e.preventDefault();
                  alert(`Share link copied for ${event.title}!`);
                }}
                className="p-2 rounded-full bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
                title="Share Event"
             >
                <Share2 size={18} />
             </button>
          </div>
          
          <Link 
            href={`/event/${event.id}`}
            className="px-4 py-2 text-sm font-medium rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
          >
           View Event
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
