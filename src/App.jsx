import { useState, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Toaster } from 'react-hot-toast';
import Preloader from './components/Preloader';
import AudioPlayer from './components/AudioPlayer';
import FloatingPetals from './components/FloatingPetals';
import SparkleCursor from './components/SparkleCursor';
import OpeningCurtain from './components/OpeningCurtain';
import LetterSection from './components/LetterSection';
import GallerySection from './components/GallerySection';
import SisterSection from './components/SisterSection';
import CertificateReveal from './components/CertificateReveal';
import ClosingSection from './components/ClosingSection';
import { sisters } from './data/sisters';

export default function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [identifiedSister, setIdentifiedSister] = useState(null); // null | 'sister1' | 'sister2' | 'sister3'
  const [showCertificate, setShowCertificate] = useState(false);
  const audioRef = useRef(null);

  const handlePreloaderComplete = () => {
    setPreloaderDone(true);
    // Start music on user click as allowed by browser autoplay policies
    audioRef.current?.startMusic();
  };

  const handleShowCertificate = (sisterKey) => {
    setIdentifiedSister(sisterKey);
    setShowCertificate(true);
  };

  return (
    <div className="relative overflow-x-hidden min-h-screen bg-cream text-deep">
      <Toaster 
        position="top-center" 
        toastOptions={{
          style: {
            background: '#FFF5E6',
            color: '#6B0F1A',
            border: '1px solid #D4A017',
            fontFamily: 'Nunito, sans-serif',
          },
        }} 
      />
      <SparkleCursor />

      <AnimatePresence mode="wait">
        {!preloaderDone && (
          <Preloader key="preloader" onComplete={handlePreloaderComplete} />
        )}
      </AnimatePresence>

      <AudioPlayer ref={audioRef} />

      {preloaderDone && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <FloatingPetals />
          <OpeningCurtain />
          <LetterSection />
          <GallerySection />
          {sisters.map((sister) => (
            <SisterSection 
              key={sister.id} 
              sister={sister} 
              onShowCertificate={handleShowCertificate}
            />
          ))}
          <ClosingSection />
        </motion.div>
      )}

      <AnimatePresence>
        {showCertificate && identifiedSister && (
          <CertificateReveal
            sister={sisters.find((s) => `sister${s.id}` === identifiedSister)}
            onClose={() => setShowCertificate(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
