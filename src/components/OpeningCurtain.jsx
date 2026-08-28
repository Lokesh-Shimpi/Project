import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { motion } from 'framer-motion';

export default function OpeningCurtain() {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Split curtains apart
      gsap.to('.curtain-left', {
        x: '-100%',
        duration: 1.8,
        ease: 'power3.inOut',
        delay: 0.3,
      });
      gsap.to('.curtain-right', {
        x: '100%',
        duration: 1.8,
        ease: 'power3.inOut',
        delay: 0.3,
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-cream py-20"
    >
      {/* GSAP Velvet Red Curtains */}
      <div className="curtain-left fixed top-0 left-0 w-1/2 h-full bg-gradient-to-r from-[#3D0C11] via-[#6B0F1A] to-[#8B1220] border-r-4 border-gold shadow-2xl z-40 flex items-center justify-end pr-4">
        <div className="w-4 h-full bg-black/20 blur-sm" />
      </div>
      <div className="curtain-right fixed top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#3D0C11] via-[#6B0F1A] to-[#8B1220] border-l-4 border-gold shadow-2xl z-40 flex items-center justify-start pl-4">
        <div className="w-4 h-full bg-black/20 blur-sm" />
      </div>

      {/* Bokeh background glow circles */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-petal/40 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gold/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }} />
      </div>

      {/* Hero Reveal Content */}
      <div className="relative z-20 text-center px-4 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.7, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 1.2, ease: 'easeOut' }}
        >
          <span className="text-4xl sm:text-6xl mb-4 block">✨ 🌸 ✨</span>
          <h1 className="font-vibes great-vibes-title text-maroon drop-shadow-lg mb-6 leading-none">
            Happy Raksha Bandhan
          </h1>
          <p className="font-dancing text-2xl sm:text-4xl text-rose font-bold max-w-2xl mx-auto leading-relaxed">
            Akka Didi, Mona Didi, Dida... this website is just for the three of you 🌸
          </p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.2, duration: 1 }}
            className="mt-12 text-maroon/60 text-sm font-nunito animate-bounce"
          >
            ↓ Scroll down to read your letter 💕
          </motion.div>
        </motion.div>
      </div>

      {/* Decorative Wave Divider at Bottom */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden leading-none z-10">
        <svg
          className="relative block w-full h-16 sm:h-24 text-ivory fill-current"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path d="M0,0 C150,90 350,-40 500,65 C650,170 900,10 1200,40 L1200,120 L0,120 Z"></path>
        </svg>
      </div>
    </section>
  );
}
