import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { galleryPhotos } from '../data/sisters';
import { Camera, Sparkles, ChevronLeft, ChevronRight, Heart } from 'lucide-react';

const cardRotations = [-6, 4, -4, 7, -5, 3];

export default function GallerySection() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: '-50px' });
  const [activeIndex, setActiveIndex] = useState(0);
  const [likedPhotos, setLikedPhotos] = useState({});

  const toggleLike = (idx) => {
    setLikedPhotos((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? galleryPhotos.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === galleryPhotos.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      ref={containerRef}
      id="gallery-section"
      className="relative min-h-screen w-full bg-cream py-16 sm:py-20 px-4 sm:px-8 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto text-center mb-10 sm:mb-16">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-petal/60 text-maroon text-xs font-bold mb-3 border border-rose/30">
          <Camera className="w-3.5 h-3.5" />
          <span>Treasured Moments</span>
        </div>
        <h2 className="font-playfair text-3xl sm:text-5xl font-bold text-maroon drop-shadow-sm">
          Our Beautiful Chaos 📸
        </h2>
        <p className="font-dancing text-xl sm:text-2xl text-rose mt-2">
          Every picture holds a thousand laughs, secrets, and endless love
        </p>
      </div>

      {/* MOBILE INTERACTIVE MEMORY SLIDER (< sm screens) */}
      <div className="block sm:hidden max-w-sm mx-auto">
        <div className="relative bg-white p-4 pb-6 rounded-2xl shadow-2xl border border-gold/30">
          {/* Tape Pin */}
          <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-20 h-6 bg-amber-100/90 border border-gold/40 shadow-sm rotate-1 z-20" />

          {/* Photo Frame Container */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, x: 50, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -50, scale: 0.95 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="relative aspect-[4/5] w-full overflow-hidden bg-ivory rounded-xl border border-black/5"
              onClick={() => toggleLike(activeIndex)}
            >
              <img
                src={galleryPhotos[activeIndex].src}
                alt={galleryPhotos[activeIndex].caption}
                style={{ objectPosition: galleryPhotos[activeIndex].objectPosition || 'center top' }}
                className="w-full h-full object-cover"
              />

              {/* Heart Badge on Tap */}
              {likedPhotos[activeIndex] && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: [0, 1.3, 1] }}
                  className="absolute inset-0 flex items-center justify-center bg-black/20 pointer-events-none"
                >
                  <Heart className="w-16 h-16 text-rose fill-rose drop-shadow-lg" />
                </motion.div>
              )}

              {/* Counter Badge */}
              <div className="absolute top-3 right-3 bg-maroon/85 backdrop-blur text-gold font-nunito font-bold text-xs px-3 py-1 rounded-full border border-gold/40 shadow-md">
                {activeIndex + 1} / {galleryPhotos.length}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Caption */}
          <div className="mt-4 text-center">
            <p className="font-dancing text-2xl font-bold text-maroon">
              {galleryPhotos[activeIndex].caption}
            </p>
          </div>

          {/* Arrow Controls & Dots */}
          <div className="mt-6 flex items-center justify-between px-2">
            <button
              onClick={handlePrev}
              className="w-11 h-11 rounded-full bg-cream hover:bg-rose hover:text-white text-maroon border border-gold/40 flex items-center justify-center shadow-md active:scale-95 transition-all"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Dots Indicator */}
            <div className="flex items-center gap-1.5">
              {galleryPhotos.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    idx === activeIndex
                      ? 'w-7 bg-maroon'
                      : 'w-2.5 bg-rose/40 hover:bg-rose/70'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className="w-11 h-11 rounded-full bg-cream hover:bg-rose hover:text-white text-maroon border border-gold/40 flex items-center justify-center shadow-md active:scale-95 transition-all"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
          <p className="text-[11px] font-nunito text-center text-maroon/50 mt-3">
            Tap photo to heart • Tap arrows to flip memories 💕
          </p>
        </div>
      </div>

      {/* DESKTOP & TABLET POLAROID GRID WALL (>= sm screens) */}
      <div className="hidden sm:grid max-w-6xl mx-auto sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-12 items-center justify-center">
        {galleryPhotos.map((photo, index) => {
          const rotation = cardRotations[index % cardRotations.length];
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: -80, rotate: rotation * 2 }}
              animate={isInView ? { opacity: 1, y: 0, rotate: rotation } : {}}
              transition={{
                duration: 0.8,
                delay: index * 0.15,
                type: 'spring',
                stiffness: 120,
                damping: 12,
              }}
              whileHover={{
                scale: 1.08,
                rotate: 0,
                zIndex: 30,
                transition: { duration: 0.3 },
              }}
              className="relative group bg-white p-4 pb-6 rounded-sm shadow-xl border border-gold/20 cursor-pointer transform transition-all duration-300 hover:shadow-2xl hover:shadow-rose/30"
            >
              {/* Decorative Tape Pin */}
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-16 h-6 bg-amber-100/80 border border-gold/30 shadow-sm rotate-1 z-10 opacity-90" />

              {/* Photo Wrapper */}
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-ivory rounded-sm border border-black/5">
                <img
                  src={photo.src}
                  alt={photo.caption}
                  style={{ objectPosition: photo.objectPosition || 'center top' }}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {/* Fallback frame */}
                <div className="hidden w-full h-full bg-gradient-to-br from-rose/10 to-gold/20 flex-col items-center justify-center p-4 text-center">
                  <Camera className="w-8 h-8 text-maroon/50 mb-2" />
                  <span className="text-xs font-nunito font-semibold text-maroon/70">
                    Add Photo: {photo.src.split('/').pop()}
                  </span>
                </div>

                {/* Hover Sparkle Badge */}
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Sparkles className="w-5 h-5 text-gold animate-spin" />
                </div>
              </div>

              {/* Handwritten Caption */}
              <div className="mt-4 text-center">
                <p className="font-dancing text-2xl font-bold text-maroon group-hover:text-rose transition-colors duration-200">
                  {photo.caption}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
