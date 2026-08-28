import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import FloatingPetals from './FloatingPetals';

export default function ClosingSection() {
  return (
    <section className="relative min-h-screen w-full bg-gradient-to-b from-cream via-[#FFF0F3] to-cream text-maroon py-20 px-4 flex flex-col items-center justify-center overflow-hidden">
      {/* Global Petals Background */}
      <FloatingPetals />

      {/* Floating Sparkle Particles */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        {[...Array(15)].map((_, i) => (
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

      <div className="relative z-10 max-w-3xl mx-auto text-center space-y-8">
        {/* Rakhi Thread SVG Animation */}
        <div className="flex flex-col items-center justify-center">
          <svg className="w-72 sm:w-96 h-16 text-rose" viewBox="0 0 300 50">
            <path
              d="M10 25 Q 75 5, 150 25 T 290 25"
              fill="none"
              stroke="currentColor"
              strokeWidth="4"
              strokeDasharray="300"
              className="animate-pulse"
            />
            <circle cx="150" cy="25" r="14" fill="#C9485B" stroke="#D4A017" strokeWidth="3" />
            <circle cx="150" cy="25" r="7" fill="#FFF5E6" />
            <Sparkles className="w-6 h-6 text-gold animate-spin" x="138" y="13" />
          </svg>
          <span className="text-xs font-nunito text-maroon/80 font-bold tracking-widest uppercase mt-2">
            Tied With Endless Love
          </span>
        </div>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="space-y-3"
        >
          <h2 className="font-vibes great-vibes-title text-maroon drop-shadow-sm leading-tight">
            Happy Raksha Bandhan 🎊
          </h2>
          <p className="font-dancing text-2xl text-rose font-bold">
            From the luckiest brother in the world 🙏
          </p>
        </motion.div>

        {/* Heartfelt Quote Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="bg-white/80 backdrop-blur-md p-8 sm:p-12 rounded-3xl border-2 border-gold/40 shadow-2xl space-y-6 max-w-2xl mx-auto"
        >
          <div className="flex justify-center text-rose">
            <Heart className="w-8 h-8 fill-rose animate-pulse" />
          </div>

          <p className="font-dancing text-2xl sm:text-3xl text-maroon leading-relaxed font-bold">
            "You three are my universe. <br />
            This little website is the smallest token of the biggest love I have for you. <br />
            <span className="text-rose">Tie that rakhi tight, Didi.</span> <br />
            I'm yours. Always."
          </p>

          <div className="text-right pt-4 border-t border-gold/30">
            <p className="font-vibes text-4xl text-rose font-bold">— Lucky 💕</p>
          </div>
        </motion.div>

        {/* Footer Credit Note */}
        <div className="pt-16 border-t border-gold/30 w-full max-w-xl mx-auto text-center space-y-2">
          <p className="font-dancing text-xl sm:text-2xl text-rose font-bold">
            Made with endless love for Dida, Mona Didi & Akka Didi 🌸
          </p>
          <p className="font-nunito text-xs font-bold text-maroon/80 tracking-widest uppercase">
            Developed By Lucky • Raksha Bandhan Special 💕
          </p>
        </div>
      </div>
    </section>
  );
}
