'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Play, Plus, Check } from 'lucide-react';

const carouselItems = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=2070&auto=format&fit=crop',
    title: 'Family Summer Time',
    genre: 'Disney • Family',
    time: '1h 20m',
    year: '2024',
    lang: 'English',
    rating: '8.4',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=1925&auto=format&fit=crop',
    title: 'Bilinear Brothers II',
    genre: 'Adventure • Comedy',
    time: '1h 45m',
    year: '2022',
    lang: 'English',
    rating: '9.1',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=2070&auto=format&fit=crop',
    title: 'Future Chronicles',
    genre: 'Sci-Fi • Thriller',
    time: '2h 10m',
    year: '2025',
    lang: 'English',
    rating: '8.8',
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1518834107812-67b0b7c58434?q=80&w=2070&auto=format&fit=crop',
    title: 'Neon Phantoms',
    genre: 'Action • Drama',
    time: '1h 55m',
    year: '2025',
    lang: 'English',
    rating: '8.6',
  },
  {
    id: 5,
    image: 'https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?q=80&w=2056&auto=format&fit=crop',
    title: 'Stellar Odyssey',
    genre: 'Sci-Fi • Epic',
    time: '2h 30m',
    year: '2024',
    lang: 'English',
    rating: '9.3',
  },
];

function StarRating({ rating }: { rating: string }) {
  return (
    <div className="flex items-center gap-1">
      <span className="text-yellow-400 text-xs">★</span>
      <span className="text-white font-bold text-sm">{rating}</span>
    </div>
  );
}

export default function HeroCarousel() {
  const router = useRouter();
  const [activeIndex, setActiveIndex] = useState(2);
  const [autoPlayEnabled, setAutoPlayEnabled] = useState(true);
  const [wishlist, setWishlist] = useState<Set<number>>(new Set());
  const [xOffsets, setXOffsets] = useState({ near: 340, far: 570 });
  const autoPlayRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const dragStartX = useRef(0);
  const isDragging = useRef(false);

  const pauseAutoPlay = useCallback(() => {
    setAutoPlayEnabled(false);
  }, []);

  const startAutoPlay = useCallback(() => {
    if (!autoPlayEnabled) return;
    if (autoPlayRef.current) {
      clearInterval(autoPlayRef.current);
      autoPlayRef.current = null;
    }
    autoPlayRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % carouselItems.length);
    }, 9500);
  }, [autoPlayEnabled]);

  const stopAutoPlay = useCallback(() => {
    if (autoPlayRef.current) {
      clearInterval(autoPlayRef.current);
      autoPlayRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (autoPlayEnabled) startAutoPlay();
    return () => stopAutoPlay();
  }, [autoPlayEnabled, startAutoPlay, stopAutoPlay]);

  useEffect(() => {
    const el = carouselRef.current;
    if (!el) return;
    const compute = () => {
      const width = el.clientWidth || 1200;
      const isMobile = width < 640;
      // On mobile, the active card is 280px wide. We need near offset to be enough to see the edges.
      const near = isMobile ? 180 : Math.round(Math.min(340, Math.max(210, width * 0.22)));
      const far = isMobile ? 320 : Math.round(Math.min(620, near * 1.68));
      setXOffsets({ near, far });
    };
    compute();
    const ro = new ResizeObserver(() => compute());
    ro.observe(el);
    window.addEventListener('resize', compute);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', compute);
    };
  }, []);

  const goNext = useCallback(() => {
    setActiveIndex((p) => (p + 1) % carouselItems.length);
    pauseAutoPlay();
  }, [pauseAutoPlay]);

  const goPrev = useCallback(() => {
    setActiveIndex((p) => (p - 1 + carouselItems.length) % carouselItems.length);
    pauseAutoPlay();
  }, [pauseAutoPlay]);

  const toggleWishlist = () => {
    setWishlist((prev) => {
      const next = new Set(prev);
      if (next.has(active.id)) next.delete(active.id);
      else next.add(active.id);
      return next;
    });
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    dragStartX.current = e.clientX;
    isDragging.current = true;
    stopAutoPlay();
  };
  const handleMouseUp = (e: React.MouseEvent) => {
    if (!isDragging.current) return;
    const diff = dragStartX.current - e.clientX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) setActiveIndex((p) => (p + 1) % carouselItems.length);
      else setActiveIndex((p) => (p - 1 + carouselItems.length) % carouselItems.length);
      pauseAutoPlay();
    }
    isDragging.current = false;
  };
  const handleTouchStart = (e: React.TouchEvent) => {
    dragStartX.current = e.touches[0].clientX;
    stopAutoPlay();
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    const diff = dragStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) setActiveIndex((p) => (p + 1) % carouselItems.length);
      else setActiveIndex((p) => (p - 1 + carouselItems.length) % carouselItems.length);
      pauseAutoPlay();
    }
  };

  const getItemStyle = (index: number) => {
    const total = carouselItems.length;
    let offset = index - activeIndex;
    if (offset > total / 2) offset -= total;
    if (offset < -total / 2) offset += total;

    const absOffset = Math.abs(offset);

    if (absOffset > 2) return null;

    const xMap: Record<number, number> = { 0: 0, 1: xOffsets.near, '-1': -xOffsets.near, 2: xOffsets.far, '-2': -xOffsets.far };
    const scaleMap: Record<number, number> = { 0: 1.15, 1: 0.88, '-1': 0.88, 2: 0.72, '-2': 0.72 };
    const opacMap: Record<number, number> = { 0: 1, 1: 0.60, '-1': 0.60, 2: 0.30, '-2': 0.30 };
    const zMap: Record<number, number> = { 0: 30, 1: 20, '-1': 20, 2: 10, '-2': 10 };
    const rotY: Record<number, number> = { 0: 0, 1: -18, '-1': 18, 2: -28, '-2': 28 };

    return {
      x: xMap[offset] ?? 0,
      scale: scaleMap[offset] ?? 0,
      opacity: opacMap[offset] ?? 0,
      zIndex: zMap[offset] ?? 0,
      rotateY: rotY[offset] ?? 0,
    };
  };

  const active = carouselItems[activeIndex];

  return (
    <div className="relative w-full overflow-hidden pt-10 pb-8 flex flex-col items-center">
      {/* Hero Title */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }}
        className="text-center z-10 mb-12 px-4 max-w-5xl mx-auto"
      >
        <p className="text-xs uppercase tracking-[0.3em] text-violet-400 font-semibold mb-4">Premium Streaming Platform</p>
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-black leading-tight mb-6">
          <span className="shimmer-text">Discover</span>{' '}
          <span className="text-white">the Series</span>
          <br />
          <span className="text-white/80">Streaming</span>{' '}
          <span className="grad-text">Experience</span>
        </h1>
        <p className="text-base sm:text-lg text-white/40 max-w-xl mx-auto font-light leading-relaxed mb-8">
          Curated by world-class creators — cinematic stories, live streams, and exclusive premieres await you
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 relative z-20">
          <motion.button
            onClick={() => router.push(`/event/evt-${active.id}`)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-3.5 rounded-full font-bold text-sm text-white"
            style={{
              background: 'linear-gradient(135deg, #7c3aed 0%, #4f46e5 50%, #2563eb 100%)',
              boxShadow: '0 0 30px rgba(124, 58, 237, 0.4)'
            }}
          >
            <Play size={16} fill="white" /> Watch Now
          </motion.button>
          <motion.button
            onClick={toggleWishlist}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className={`flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-3.5 rounded-full font-semibold text-sm transition-colors ${wishlist.has(active.id) ? 'bg-green-500/20 text-green-400 border border-green-500/30' : 'glass-icon text-white/80'}`}
          >
            {wishlist.has(active.id) ? (
              <>
                <Check size={16} /> Added to Wishlist
              </>
            ) : (
              <>
                <Plus size={16} /> My Wishlist
              </>
            )}
          </motion.button>
        </div>
      </motion.div>

      {/* 3D Coverflow */}
      <div
        ref={carouselRef}
        className="relative w-full h-[260px] sm:h-[360px] md:h-[460px] flex items-center justify-center cursor-grab active:cursor-grabbing select-none"
        style={{ perspective: 1400 }}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseLeave={() => { isDragging.current = false; }}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Prev/Next controls */}
        <div className="absolute inset-0 z-30 pointer-events-none">
          <div className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-auto">
            <button
              type="button"
              aria-label="Previous"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                goPrev();
              }}
              className="glass-icon w-10 h-10 rounded-full flex hidden sm:flex items-center justify-center text-white/70 hover:text-white"
            >
              <ChevronLeft size={18} />
            </button>
          </div>
          <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-auto">
            <button
              type="button"
              aria-label="Next"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                goNext();
              }}
              className="glass-icon w-10 h-10 rounded-full flex hidden sm:flex items-center justify-center text-white/70 hover:text-white"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {carouselItems.map((item, index) => {
          const style = getItemStyle(index);
          if (!style) return null;
          const isActive = index === activeIndex;
          return (
            <motion.div
              key={item.id}
              initial={false}
              animate={{
                x: style.x,
                scale: style.scale,
                opacity: style.opacity,
                rotateY: style.rotateY,
              }}
              transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
              style={{ zIndex: style.zIndex, transformStyle: 'preserve-3d' }}
              className="absolute w-[280px] sm:w-[320px] md:w-[480px] aspect-video rounded-3xl overflow-hidden"
              onClick={() => {
                if (!isActive) {
                  setActiveIndex(index);
                  pauseAutoPlay();
                }
              }}
            >
              {/* Card glow border */}
              {isActive && (
                <div className="absolute inset-0 rounded-3xl ring-1 ring-violet-400/30 shadow-[0_0_60px_rgba(124,58,237,0.3)] z-20 pointer-events-none" />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/20 to-transparent z-10" />
              <img src={item.image} alt={item.title} className="w-full h-full object-cover" draggable={false} />

              {isActive && (
                <div className="absolute bottom-6 left-6 right-6 z-20">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-xs bg-violet-500/30 border border-violet-400/30 text-violet-300 px-2 py-0.5 rounded-full backdrop-blur-sm font-medium">{item.genre}</span>
                    <StarRating rating={item.rating} />
                  </div>
                  <h2 className="text-xl sm:text-3xl font-black text-white tracking-tight leading-tight">{item.title}</h2>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1 sm:mt-2 text-[10px] sm:text-xs text-white/50 font-medium">
                    <span>⏱ {item.time}</span>
                    <span>📅 {item.year}</span>
                    <span>🌐 {item.lang}</span>
                  </div>
                </div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Dot indicators */}
      <div className="flex items-center gap-2 mt-8 z-10">
        {carouselItems.map((_, i) => (
          <button
            key={i}
            onClick={() => {
              setActiveIndex(i);
              pauseAutoPlay();
            }}
            className={`rounded-full transition-all duration-300 ${i === activeIndex ? 'w-8 h-2 bg-violet-400' : 'w-2 h-2 bg-white/20 hover:bg-white/40'}`}
          />
        ))}
      </div>
    </div>
  );
}
