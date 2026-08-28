import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Gift, Heart } from 'lucide-react';
import FloatingPetals from './FloatingPetals';

const titleText = "Something special is waiting for you... 💕";

const containerVariant = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.05, delayChildren: 0.4 },
  },
};

const letterVariant = {
  hidden: { opacity: 0, y: 15, scale: 0.8 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.3 } },
};

export default function Preloader({ onComplete }) {
  const [showSubtext, setShowSubtext] = useState(false);
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const subTimer = setTimeout(() => setShowSubtext(true), 2000);
    const btnTimer = setTimeout(() => setShowButton(true), 3200);
    return () => {
      clearTimeout(subTimer);
      clearTimeout(btnTimer);
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05, transition: { duration: 0.8 } }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-b from-cream via-[#FFF0F3] to-cream text-maroon px-4 text-center overflow-hidden"
    >
      {/* Global Petals Background */}
      <FloatingPetals />

      {/* Floating Sparkle Particles */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-gold animate-pulse"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              width: `${Math.random() * 6 + 2}px`,
              height: `${Math.random() * 6 + 2}px`,
              animationDuration: `${Math.random() * 3 + 2}s`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-xl mx-auto flex flex-col items-center">
        {/* Animated Handcrafted Glowing Diya Lamp */}
        <motion.div
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, type: 'spring' }}
          className="relative w-44 h-44 mb-4 flex items-center justify-center cursor-pointer group"
        >
          {/* Radial Light Glow Aura */}
          <div className="absolute inset-0 rounded-full bg-gold/30 blur-2xl animate-pulse" />
          <div className="absolute inset-4 rounded-full bg-rose/20 blur-xl animate-ping opacity-50" />

          {/* Handcrafted SVG Glowing Diya */}
          <svg className="w-36 h-36 drop-shadow-2xl z-10" viewBox="0 0 100 100" fill="none">
            {/* Ambient Flame Glow */}
            <circle cx="50" cy="35" r="20" fill="url(#flameGlow)" className="animate-pulse opacity-85" />
            
            {/* Outer Flame Flickering */}
            <path
              d="M50 12 C56 26 64 34 50 48 C36 34 44 26 50 12 Z"
              fill="url(#outerFlame)"
              className="animate-bounce origin-bottom transform transition-transform duration-300"
              style={{ animationDuration: '1.1s' }}
            />
            
            {/* Inner Flame Core */}
            <path
              d="M50 20 C53 29 57 33 50 44 C43 33 47 29 50 20 Z"
              fill="#FFF7D6"
              className="animate-pulse"
            />
            
            {/* Diya Clay Base */}
            <path
              d="M18 50 C18 76 82 76 82 50 C74 65 26 65 18 50 Z"
              fill="url(#diyaBase)"
              stroke="#D4A017"
              strokeWidth="1.5"
            />
            <path
              d="M16 50 C16 48 84 48 84 50 C76 56 24 56 16 50 Z"
              fill="#D4A017"
            />

            {/* Decorative Gold Rakhi Motif on Base */}
            <circle cx="50" cy="62" r="5" fill="#D4A017" stroke="#6B0F1A" strokeWidth="1" />
            <circle cx="50" cy="62" r="2.5" fill="#C9485B" />
            
            {/* SVG Gradients */}
            <defs>
              <radialGradient id="flameGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFD700" stopOpacity="0.9" />
                <stop offset="60%" stopColor="#FF8C00" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#C9485B" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="outerFlame" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FFF3B0" />
                <stop offset="40%" stopColor="#FF8C00" />
                <stop offset="100%" stopColor="#C9485B" />
              </linearGradient>
              <linearGradient id="diyaBase" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#D4A017" />
                <stop offset="50%" stopColor="#8B4513" />
                <stop offset="100%" stopColor="#6B0F1A" />
              </linearGradient>
            </defs>
          </svg>

          {/* Floating Heart & Sparkle icons */}
          <div className="absolute top-2 right-4 animate-bounce">
            <Sparkles className="w-5 h-5 text-gold" />
          </div>
          <div className="absolute top-6 left-4 animate-pulse">
            <Heart className="w-4 h-4 text-rose fill-rose" />
          </div>
        </motion.div>

        {/* Typewriter Title */}
        <motion.h1
          variants={containerVariant}
          initial="hidden"
          animate="show"
          className="font-playfair text-2xl sm:text-4xl md:text-5xl font-bold text-maroon drop-shadow-sm leading-tight mb-4 min-h-[4rem]"
        >
          {titleText.split("").map((char, index) => (
            <motion.span key={index} variants={letterVariant}>
              {char}
            </motion.span>
          ))}
        </motion.h1>

        {/* Sub-text */}
        {showSubtext && (
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-dancing text-xl sm:text-3xl text-rose font-bold mb-8"
          >
            From your little brother, with all the love in the world 🌸
          </motion.p>
        )}

        {/* Action Button */}
        {showButton && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, type: 'spring', stiffness: 200 }}
            className="relative"
          >
            <div className="absolute -inset-1 bg-gradient-to-r from-gold via-rose to-gold rounded-full blur opacity-75 animate-pulse" />
            <button
              onClick={onComplete}
              className="relative px-8 py-4 bg-maroon hover:bg-rose border-2 border-gold text-gold hover:text-white font-nunito font-bold text-lg rounded-full shadow-2xl transition-all duration-300 transform hover:scale-105 flex items-center gap-3 cursor-pointer group"
            >
              <Gift className="w-6 h-6 text-gold group-hover:rotate-12 transition-transform duration-300" />
              <span>Open Your Surprise 🎁</span>
              <Sparkles className="w-5 h-5 text-gold group-hover:scale-125 transition-transform duration-300" />
            </button>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
