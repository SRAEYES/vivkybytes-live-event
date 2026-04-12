'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { format } from 'date-fns';
import { Heart, Share2, Play, Users, Calendar, Check } from 'lucide-react';
import { VickyEvent } from '@/data/events';

interface EventCardProps {
  event: VickyEvent;
  index: number;
}

export default function EventCard({ event, index }: EventCardProps) {
  const [liked, setLiked] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleShare = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      const url = `${window.location.origin}/event/${event.id}`;
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback if clipboard fails
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const formattedDate = format(event.scheduledTime, 'MMM dd, yyyy');
  const formattedTime = format(event.scheduledTime, 'hh:mm a');

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-40px' }}
      whileHover={{ y: -10, scale: 1.03, transition: { duration: 0.25, ease: 'easeOut' } }}
      transition={{ delay: (index % 4) * 0.08, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="group relative overflow-hidden cursor-pointer"
      style={{ borderRadius: 22 }}
    >
      {/* Glass card body */}
      <div className="glass-panel" style={{ borderRadius: 22 }}>
        {/* Thumbnail */}
        <Link href={`/event/${event.id}`} className="block relative overflow-hidden" style={{ borderRadius: '22px 22px 0 0', aspectRatio: '16/10' }}>
          <Image
            src={event.thumbnailUrl}
            alt={event.title}
            fill
            sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 23vw"
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90 group-hover:opacity-60 transition-opacity" />

          {/* Badge row */}
          <div className="absolute top-3 left-3 flex items-center gap-2">
            {event.isLive ? (
              <div className="flex items-center gap-1.5 bg-pink-500/80 backdrop-blur-md px-2.5 py-1 rounded-full text-xs font-bold tracking-wide shadow-lg text-white animate-pulse-live">
                <span className="w-1.5 h-1.5 rounded-full bg-white" />
                LIVE
              </div>
            ) : (
              <div className="flex items-center gap-1.5 glass-icon px-2.5 py-1 rounded-full text-xs font-medium text-white/70">
                <Calendar size={10} />
                {formattedDate}
              </div>
            )}
            <div className="glass-icon px-2.5 py-1 rounded-full text-xs font-medium text-white/70">
              {event.category}
            </div>
          </div>

          {/* Viewers */}
          <div className="absolute top-3 right-3 glass-icon flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium text-white/70">
            {event.isLive ? (
              <>
                <Users size={11} className="text-violet-400" />
                {(event.viewers / 1000).toFixed(1)}k
              </>
            ) : <span>{formattedTime}</span>}
          </div>

          {/* Play hover overlay */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
            <motion.div
              initial={{ scale: 0.7 }}
              whileHover={{ scale: 1.05 }}
              className="w-14 h-14 rounded-full backdrop-blur-sm border border-white/20 flex items-center justify-center shadow-2xl"
              style={{ background: 'linear-gradient(135deg, rgba(124,58,237,0.9), rgba(79,70,229,0.9))' }}
            >
              <Play size={22} className="text-white ml-1" fill="white" />
            </motion.div>
          </div>
        </Link>

        {/* Card body */}
        <div className="p-4">
          <h3 className="font-bold text-base line-clamp-1 mb-1 text-white group-hover:text-violet-300 transition-colors">
            <Link href={`/event/${event.id}`}>{event.title}</Link>
          </h3>
          <div className="flex items-center gap-2 mb-4">
            <Image src={event.hostAvatar} alt={event.hostName} width={20} height={20} className="w-5 h-5 rounded-full ring-1 ring-white/20" />
            <span className="text-xs text-white/40">{event.hostName}</span>
          </div>
          <div className="flex items-center justify-between pt-3 border-t border-white/5">
            <div className="flex gap-1.5">
              <button
                onClick={() => setLiked(!liked)}
                className={`p-2 rounded-full transition-all text-sm ${liked ? 'bg-pink-500/20 text-pink-400' : 'glass-icon text-white/40 hover:text-white'}`}
              >
                <Heart size={15} fill={liked ? 'currentColor' : 'none'} />
              </button>
              <button
                onClick={handleShare}
                className="p-2 rounded-full glass-icon text-white/40 hover:text-white transition-all"
              >
                {copied ? <Check size={15} className="text-green-400" /> : <Share2 size={15} />}
              </button>
            </div>
            <Link
              href={`/event/${event.id}`}
              className="px-4 py-1.5 text-xs font-semibold rounded-full glass-icon text-white/60 hover:text-white transition-all"
            >
              View Event
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
