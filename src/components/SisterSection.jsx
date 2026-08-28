import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Heart, Sparkles, Award } from 'lucide-react';

export default function SisterSection({ sister, onShowCertificate }) {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  const handleImageError = (e) => {
    const currentSrc = e.target.src;
    const extensions = ['.png', '.jpeg', '.webp', '.JPG', '.PNG'];
    const currentExt = currentSrc.slice(currentSrc.lastIndexOf('.'));
    const basePath = currentSrc.slice(0, currentSrc.lastIndexOf('.'));

    const currentIndex = extensions.indexOf(currentExt);
    if (currentIndex !== -1 && currentIndex < extensions.length - 1) {
      e.target.src = basePath + extensions[currentIndex + 1];
    } else {
      e.target.onerror = null;
      e.target.style.display = 'none';
      if (e.target.nextSibling) {
        e.target.nextSibling.style.display = 'flex';
      }
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen w-full py-20 px-4 sm:px-8 flex items-center justify-center overflow-hidden"
      style={{ backgroundColor: sister.bgColor || '#FFF0F3' }}
    >
      {/* Background Watermark Pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none flex items-center justify-center">
        <svg className="w-[600px] h-[600px] text-maroon fill-current" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="0.5" fill="none" />
          <circle cx="50" cy="50" r="35" stroke="currentColor" strokeWidth="0.5" fill="none" />
          <circle cx="50" cy="50" r="25" stroke="currentColor" strokeWidth="0.5" fill="none" />
        </svg>
      </div>

      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center z-10">
        {/* LEFT HALF: Sister Photo Frame */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="flex flex-col items-center"
        >
          <div className="relative group">
            {/* Soft Glow & Flower Border */}
            <div
              className="absolute -inset-4 rounded-3xl opacity-70 blur-xl transition-all duration-500 group-hover:opacity-100"
              style={{ backgroundColor: sister.color }}
            />

            {/* Photo Container floating gently */}
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="relative w-64 h-80 sm:w-80 sm:h-96 rounded-2xl overflow-hidden p-3 bg-white shadow-2xl border-4"
              style={{ borderColor: sister.color }}
            >
              <div className="relative w-full h-full rounded-xl overflow-hidden bg-ivory">
                <img
                  src={sister.photo}
                  alt={sister.name}
                  onError={handleImageError}
                  className="w-full h-full object-cover object-top transform transition-transform duration-700 group-hover:scale-105"
                />
                {/* Fallback frame */}
                <div className="hidden w-full h-full bg-gradient-to-br from-rose/20 to-gold/20 flex-col items-center justify-center p-6 text-center">
                  <Heart className="w-12 h-12 mb-3" style={{ color: sister.color }} />
                  <p className="font-playfair font-bold text-lg text-maroon">{sister.name}</p>
                  <p className="text-xs font-nunito text-maroon/70 mt-1">
                    Photo path: {sister.photo}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* RIGHT HALF: Details & Personal Message */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.9, ease: 'easeOut', delay: 0.2 }}
          className="flex flex-col text-center lg:text-left space-y-6"
        >
          {/* Header */}
          <div>
            <h2 className="font-vibes great-vibes-title text-maroon leading-tight">
              {sister.name}
            </h2>
          </div>

          {/* Personal Message */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="font-dancing text-2xl sm:text-3xl text-maroon leading-relaxed font-bold bg-white/60 p-6 rounded-2xl border border-gold/30 shadow-sm"
          >
            "{sister.personalMessage}"
          </motion.div>

          {/* View Certificate Button & Rakhi SVG Thread */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
            {onShowCertificate && (
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-gold via-rose to-gold rounded-full blur opacity-75 group-hover:opacity-100 transition duration-500 animate-pulse" />
                <button
                  onClick={() => onShowCertificate(`sister${sister.id}`)}
                  className="relative px-7 py-3.5 rounded-full text-maroon font-bold text-sm sm:text-base shadow-xl flex items-center gap-3 border-2 border-gold transition-all duration-300 transform group-hover:scale-105 cursor-pointer bg-gradient-to-r from-cream via-[#FFF0F3] to-cream hover:from-white hover:to-[#FFE8EC]"
                >
                  <Award className="w-5 h-5 text-gold animate-bounce" />
                  <span className="font-nunito font-extrabold text-maroon">View {sister.name}'s Certificate 📜</span>
                  <Sparkles className="w-4 h-4 text-rose group-hover:rotate-45 transition-transform" />
                </button>
              </div>
            )}

            <div className="flex items-center gap-3">
              <svg className="w-36 h-8 text-rose" viewBox="0 0 200 30" fill="none">
                <path
                  d="M5 15 Q 50 0, 100 15 T 195 15"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeDasharray="200"
                  className="animate-pulse"
                />
                <circle cx="100" cy="15" r="7" fill="#D4A017" />
                <circle cx="100" cy="15" r="4" fill="#6B0F1A" />
              </svg>
              <span className="font-dancing text-lg text-maroon font-bold">💕 Love you forever</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
