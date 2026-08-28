import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';

export default function LetterSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen w-full bg-ivory py-20 px-4 flex flex-col items-center justify-center overflow-hidden"
    >
      <div className="text-center mb-10 max-w-xl mx-auto">
        <span className="text-rose font-dancing text-2xl font-bold">A Personal Note</span>
        <h2 className="font-playfair text-3xl sm:text-5xl font-bold text-maroon mt-1">
          The Heart of My Letter ✉️
        </h2>
        <p className="font-nunito text-deep/70 text-sm mt-2">
          Click the envelope to unfold the message inside 💕
        </p>
      </div>

      {/* Perspective Container */}
      <div className="perspective-1000 w-full max-w-2xl mx-auto flex justify-center">
        {/* Envelope Container */}
        <div
          onClick={() => setIsOpen(!isOpen)}
          className="relative w-full max-w-xl cursor-pointer group"
        >
          {/* Main Envelope Body */}
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="relative bg-gradient-to-br from-[#8B1220] via-[#6B0F1A] to-[#4A0A12] border-2 border-gold/40 rounded-b-2xl shadow-2xl p-6 sm:p-10 min-h-[220px] flex items-end justify-center"
          >
            {/* Triangular Flap (Top) */}
            <div
              className={`envelope-flap absolute top-0 left-0 right-0 h-32 sm:h-40 bg-gradient-to-b from-[#A01627] to-[#6B0F1A] border-b-2 border-gold/40 rounded-t-lg z-30 shadow-md ${
                isOpen ? 'open' : ''
              }`}
              style={{
                clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
              }}
            >
              <div className="flex justify-center pt-3">
                <div className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center border border-gold">
                  <Heart className="w-4 h-4 text-gold fill-gold" />
                </div>
              </div>
            </div>

            {/* Seals & Decorative Wax Badge */}
            {!isOpen && (
              <div className="absolute top-12 z-40 transform transition-transform group-hover:scale-110">
                <div className="w-16 h-16 rounded-full bg-gold border-2 border-cream shadow-xl flex items-center justify-center text-maroon font-vibes text-2xl font-bold">
                  Open
                </div>
              </div>
            )}

            {/* Letter Document sliding up & unfolding (0% transparency when closed) */}
            <motion.div
              initial={{ y: 0, scale: 0.8, opacity: 0 }}
              animate={
                isOpen
                  ? { y: -60, scale: 1, opacity: 1, zIndex: 40 }
                  : { y: 20, scale: 0.85, opacity: 0, zIndex: 10 }
              }
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full bg-[#FFFDF7] text-deep border-4 border-double border-maroon/30 rounded-lg p-6 sm:p-10 shadow-2xl overflow-hidden font-dancing text-xl sm:text-2xl leading-relaxed"
            >
              {/* Corner Floral Ornaments */}
              <div className="absolute top-2 left-2 text-rose/40 text-xs select-none">🌸</div>
              <div className="absolute top-2 right-2 text-rose/40 text-xs select-none">🌸</div>
              <div className="absolute bottom-2 left-2 text-rose/40 text-xs select-none">🌸</div>
              <div className="absolute bottom-2 right-2 text-rose/40 text-xs select-none">🌸</div>

              {/* Letter Header Illustration */}
              <div className="flex items-center justify-center gap-3 mb-6 border-b border-rose/20 pb-4">
                <span className="text-3xl">✨</span>
                <span className="font-playfair text-maroon font-bold text-lg sm:text-xl">
                  For My Dearest Sisters ✨
                </span>
                <Sparkles className="w-5 h-5 text-gold" />
              </div>

              {/* Emotional Letter Text */}
              <div className="space-y-4 text-maroon font-dancing font-bold">
                <p className="text-2xl sm:text-3xl text-rose font-bold">Dear Dida, Mona Didi & Akka Didi,</p>
                <p>
                  I got lucky in life — <br />
                  not because of anything I did, <br />
                  but because I was born your brother.
                </p>
                <p className="text-deep font-semibold">
                  You three never let me feel alone. <br />
                  Not once.
                </p>
                <p>
                  This Raksha Bandhan, <br />
                  I just want to say what I always forget to —
                </p>
                <p className="text-2xl sm:text-3xl text-rose text-center py-2 font-black">
                  I love you. More than you know. 💕
                </p>
                <p className="text-xl sm:text-2xl text-maroon text-center font-bold">
                  Happy Raksha Bandhan 🌸
                </p>
                <div className="text-right pt-4 border-t border-rose/20">
                  <p className="text-xl">Always yours,</p>
                  <p className="text-3xl sm:text-4xl text-rose font-vibes font-bold">Lucky 💕</p>
                </div>
                <p className="text-xs font-nunito text-center text-maroon/60 pt-2">
                  Keep scrolling... there's more 😊
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
