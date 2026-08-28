import { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import ReactConfetti from 'react-confetti';
import html2canvas from 'html2canvas';
import toast from 'react-hot-toast';
import { Download, Share2, X, Award, Sparkles, Heart } from 'lucide-react';

export default function CertificateReveal({ sister, onClose }) {
  const certificateRef = useRef(null);
  const [windowSize, setWindowSize] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 800,
    height: typeof window !== 'undefined' ? window.innerHeight : 600,
  });

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleDownload = async () => {
    if (!certificateRef.current) return;
    const downloadToast = toast.loading('Generating certificate PNG...');
    try {
      const canvas = await html2canvas(certificateRef.current, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#FFFDF8',
        logging: false,
        onclone: (clonedDoc) => {
          // Ensure cloned certificate maintains full opacity & visible layout
          const clonedCert = clonedDoc.querySelector('[data-certificate-frame]');
          if (clonedCert) {
            clonedCert.style.transform = 'none';
          }
        }
      });
      const link = document.createElement('a');
      const filename = `${sister?.name || 'Best_Sister'}_Best_Sister_Certificate.png`;
      link.download = filename.replace(/\s+/g, '_');
      link.href = canvas.toDataURL('image/png');
      link.click();
      toast.dismiss(downloadToast);
      toast.success('Certificate downloaded! 💾');
    } catch (err) {
      toast.dismiss(downloadToast);
      toast.error('Could not download certificate');
      console.error(err);
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Best Sister Certificate - ${sister?.name}`,
          text: `Check out this Best Sister Award for ${sister?.name}! Happy Raksha Bandhan 🌸`,
          url: window.location.href,
        });
        toast.success('Shared successfully!');
      } catch {
        // User cancelled or share error
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Website link copied to clipboard! 🔗');
    }
  };

  const sisterName = sister?.name || '[Sister Name]';
  const sisterTitle = sister?.certificateTitle || 'Best Sister in the Universe';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-md overflow-y-auto">
      {/* Heart Burst Confetti Explosion */}
      <ReactConfetti
        width={windowSize.width}
        height={windowSize.height}
        recycle={false}
        numberOfPieces={350}
        colors={['#6B0F1A', '#C9485B', '#D4A017', '#FFD6E0', '#FFF5E6']}
      />

      {/* Modal Container with 3D Scroll Unroll Animation */}
      <motion.div
        initial={{ opacity: 0, rotateX: -35, scale: 0.75, y: -60 }}
        animate={{ opacity: 1, rotateX: 0, scale: 1, y: 0 }}
        exit={{ opacity: 0, rotateX: 35, scale: 0.75, y: 60 }}
        transition={{ type: 'spring', stiffness: 150, damping: 17 }}
        className="relative w-full max-w-3xl bg-cream rounded-3xl p-4 sm:p-8 shadow-2xl my-auto overflow-hidden"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-maroon/10 hover:bg-maroon hover:text-white text-maroon flex items-center justify-center transition-colors shadow-sm cursor-pointer"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Certificate Frame element for html2canvas download */}
        <div
          ref={certificateRef}
          data-certificate-frame="true"
          className="relative w-full bg-[#FFFDF8] text-deep border-8 border-double border-maroon p-6 sm:p-10 rounded-2xl shadow-inner overflow-hidden select-none"
        >
          {/* Outer Gold Inner Border */}
          <div className="absolute inset-2 border-2 border-gold/60 rounded-xl pointer-events-none" />

          {/* Golden Royal Ribbon Bar Top */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="w-full h-1.5 bg-gradient-to-r from-gold via-rose to-gold mb-4 rounded-full"
          />

          {/* Floral Corners */}
          <div className="absolute top-3 left-3 text-2xl">🌸</div>
          <div className="absolute top-3 right-3 text-2xl">🌸</div>
          <div className="absolute bottom-3 left-3 text-2xl">🌸</div>
          <div className="absolute bottom-3 right-3 text-2xl">🌸</div>

          {/* Header Banner */}
          <div className="text-center space-y-2 mb-6">
            <div className="inline-block px-6 py-1.5 rounded-full bg-maroon text-gold font-nunito font-bold text-xs uppercase tracking-widest border-2 border-gold shadow-md">
              ✨ Official Raksha Bandhan Award ✨
            </div>

            <h1 className="font-playfair text-3xl sm:text-5xl font-black text-maroon tracking-wider pt-2">
              BEST SISTER
            </h1>
          </div>

          {/* Body Content */}
          <div className="text-center space-y-4 my-6">
            <p className="font-dancing text-xl sm:text-2xl text-deep/80">
              This certificate is proudly presented to
            </p>

            <motion.h2
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.4, type: 'spring', stiffness: 200 }}
              className="font-vibes text-4xl sm:text-6xl text-rose font-bold drop-shadow-sm py-1"
            >
              ✨ {sisterName} ✨
            </motion.h2>

            <p className="font-dancing text-xl sm:text-2xl text-maroon font-bold">
              for being not just {sisterTitle.toLowerCase()}, <br />
              <span className="text-rose">♥ but a true blessing in my life. ♥</span>
            </p>

            <div className="max-w-xl mx-auto font-nunito text-xs sm:text-sm text-deep/90 leading-relaxed bg-gold/5 p-4 rounded-xl border border-gold/20">
              You're my protector, guide, support system, comedian, secret keeper and my biggest strength.
              No matter what life brings, thank you for standing by me, understanding me and loving me endlessly.
            </div>

            <p className="font-dancing text-lg text-maroon font-bold pt-2">
              Awarded for a lifetime of love, laughter & memories. <br />
              <span className="text-xl text-rose">Happy Raksha Bandhan! 🎊</span>
            </p>
          </div>

          {/* Footer Seals & Signature */}
          <div className="mt-8 pt-6 border-t border-gold/30 flex items-center justify-between px-2 sm:px-6">
            {/* Left Signature Block */}
            <div className="text-left">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-2xl">👫</span>
                <span className="font-vibes text-2xl text-maroon font-bold">Lucky</span>
              </div>
              <p className="font-nunito text-[11px] font-bold text-maroon uppercase tracking-wider">
                Your Brother
              </p>
              <p className="font-dancing text-xs text-rose">ALWAYS YOURS</p>
            </div>

            {/* Right Seal Badge with Stamping Bounce Effect */}
            <motion.div
              initial={{ scale: 0, rotate: -30 }}
              animate={{ scale: [0, 1.3, 1], rotate: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-br from-gold via-amber-400 to-amber-600 border-4 border-white shadow-xl flex flex-col items-center justify-center text-maroon p-2 text-center transform rotate-6"
            >
              <Award className="w-6 h-6 text-maroon mb-0.5" />
              <span className="font-playfair text-[9px] font-black leading-tight uppercase">
                World's Best Didi ✦
              </span>
            </motion.div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={handleDownload}
            className="px-6 py-3 rounded-full bg-maroon hover:bg-rose text-gold hover:text-white font-bold font-nunito text-sm shadow-lg flex items-center gap-2 transition-all transform hover:scale-105"
          >
            <Download className="w-4 h-4" />
            <span>Download Certificate 💾</span>
          </button>
          <button
            onClick={handleShare}
            className="px-6 py-3 rounded-full bg-gold hover:bg-amber-600 text-maroon hover:text-white font-bold font-nunito text-sm shadow-lg flex items-center gap-2 transition-all transform hover:scale-105"
          >
            <Share2 className="w-4 h-4" />
            <span>Share 🔗</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
}
