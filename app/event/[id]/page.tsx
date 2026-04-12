'use client';

import { use, useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Heart, Share2, Users, Calendar, AlertCircle } from 'lucide-react';
import { format } from 'date-fns';
import { events } from '@/data/events';
import LiveChat from '@/components/LiveChat';

// Note: In Next.js 15+, params is a Promise that needs to be unwrapped with React.use()
export default function EventPage({ params }: { params: Promise<{ id: string }> }) {
  const unwrappedParams = use(params);
  const { id } = unwrappedParams;
  
  const [liked, setLiked] = useState(false);
  
  const event = events.find(e => e.id === id);

  if (!event) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center py-32 px-4 text-center">
        <AlertCircle size={64} className="text-rose-500 mb-6" />
        <h1 className="text-4xl font-bold text-white mb-4">Event Not Found</h1>
        <p className="text-gray-400 max-w-md">The live event you are looking for does not exist or has been removed.</p>
      </div>
    );
  }

  const formattedDate = format(event.scheduledTime, 'MMM dd, yyyy • hh:mm a');

  return (
    <div className="flex-1 w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-6 mb-10">
      <div className="flex flex-col lg:flex-row gap-6">
        
        {/* Left Column: Video & Details */}
        <div className="flex-1 flex flex-col gap-6 min-w-0">
          
          {/* Video Player Section */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="w-full aspect-video bg-black rounded-2xl overflow-hidden border border-white/10 shadow-2xl relative group"
          >
            {/* We embed a dummy Youtube Video to simulate standard streaming behavior */}
            {event.isLive ? (
               <iframe 
                className="w-full h-full absolute inset-0"
                src={`https://www.youtube.com/embed/jfKfPfyJRdk?autoplay=1&mute=1&controls=1&showinfo=0&rel=0&loop=1`} 
                title="YouTube video player" 
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
              ></iframe>
            ) : (
              <div className="w-full h-full relative">
                <div className="absolute inset-0 bg-black/60 z-10 flex flex-col items-center justify-center backdrop-blur-sm">
                  <Calendar size={48} className="text-gray-400 mb-4" />
                  <h2 className="text-2xl font-bold text-white mb-2">Event starts later</h2>
                  <p className="text-gray-300">{formattedDate}</p>
                </div>
                <Image
                  src={event.thumbnailUrl}
                  alt={event.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 70vw"
                  className="object-cover brightness-50"
                />
              </div>
            )}

            {/* Overlay indicators (if live) */}
            {event.isLive && (
              <div className="absolute top-4 left-4 z-20 flex items-center gap-2">
                <div className="flex items-center gap-1.5 bg-rose-500/90 backdrop-blur-md px-3 py-1.5 rounded-md text-sm font-bold tracking-wide shadow-lg text-white">
                  <span className="w-2.5 h-2.5 rounded-full bg-white animate-pulse-live"></span>
                  LIVE
                </div>
                <div className="flex items-center gap-1.5 bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-md text-sm font-medium text-gray-200">
                  <Users size={14} className="text-rose-400" />
                  {event.viewers.toLocaleString()} watching
                </div>
              </div>
            )}
          </motion.div>

          {/* Video Description & Header Section */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="flex flex-col gap-4 p-6 glass-panel rounded-2xl"
          >
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">{event.title}</h1>
                <div className="flex items-center gap-3 text-sm text-gray-400">
                  <span className="bg-white/10 text-white px-2.5 py-1 rounded-md">{event.category}</span>
                  <span>{formattedDate}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => setLiked(!liked)}
                  className={`flex items-center gap-2 px-6 py-2.5 rounded-full font-medium transition-all ${liked ? 'bg-rose-500/20 text-rose-500 border border-rose-500/50' : 'bg-white/5 text-gray-300 border border-white/10 hover:bg-white/10 hover:text-white'}`}
                >
                  <Heart size={18} fill={liked ? "currentColor" : "none"} className={liked ? "scale-110 transition-transform" : ""} />
                  {liked ? 'Liked' : 'Like'}
                </button>
                <button 
                  onClick={() => alert(`Share link copied for ${event.title}!`)}
                  className="flex items-center gap-2 px-6 py-2.5 bg-white/5 text-gray-300 border border-white/10 rounded-full font-medium hover:bg-white/10 hover:text-white transition-all"
                >
                  <Share2 size={18} />
                  Share
                </button>
              </div>
            </div>

            <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent my-2"></div>

            {/* Host info & Description */}
            <div className="flex flex-col md:flex-row gap-6">
               <div className="flex items-center gap-4 min-w-[200px]">
                  <Image
                    src={event.hostAvatar}
                    alt={event.hostName}
                    width={56}
                    height={56}
                    className="w-14 h-14 rounded-full border-2 border-fuchsia-500/50 shadow-[0_0_15px_rgba(255,0,127,0.3)] object-cover"
                  />
                  <div>
                    <h3 className="font-semibold text-white text-lg">{event.hostName}</h3>
                    <p className="text-sm text-gray-400">Verified Host</p>
                  </div>
               </div>
               
               <div className="flex-1 bg-black/30 rounded-xl p-4 border border-white/5">
                  <p className="text-gray-300 leading-relaxed text-sm md:text-base">
                    {event.description || `Welcome to ${event.title}! Sit back, relax, and enjoy the show. Do not forget to interact in the live chat and share this stream with your friends!`}
                  </p>
                  
                  {event.tags && (
                    <div className="flex flex-wrap items-center gap-2 mt-4">
                      {event.tags.map(tag => (
                        <span key={tag} className="text-xs bg-fuchsia-500/10 text-fuchsia-300 border border-fuchsia-500/20 px-2.5 py-1 rounded-md">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}
               </div>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Live Chat */}
        <div className="w-full lg:w-[400px] xl:w-[450px] flex-shrink-0 flex flex-col h-[600px] lg:h-auto lg:sticky lg:top-24 mt-6 lg:mt-0">
           <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="flex-1 min-h-0"
           >
             <LiveChat />
           </motion.div>
        </div>

      </div>
    </div>
  );
}
