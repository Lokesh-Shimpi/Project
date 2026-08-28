import { useState, useEffect, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import toast from 'react-hot-toast';
import { Camera, Upload, Scan, Sparkles, AlertCircle, Heart } from 'lucide-react';
import { recognizeFaces } from '../utils/faceRecognition';

export default function FaceRecognitionZone({ onSisterIdentified }) {
  const [selectedImage, setSelectedImage] = useState(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scanStatus, setScanStatus] = useState('');

  const processImageFile = useCallback((file) => {
    if (!file.type.startsWith('image/')) {
      toast.error('Please upload an image file!');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setSelectedImage(reader.result);
      runRecognition(reader.result);
    };
    reader.readAsDataURL(file);
  }, []);

  // Handle Ctrl+V / Cmd+V paste support
  useEffect(() => {
    const handlePaste = (e) => {
      const items = e.clipboardData?.items;
      if (!items) return;
      for (const item of items) {
        if (item.type.indexOf('image') !== -1) {
          const file = item.getAsFile();
          if (file) {
            toast.success('Image pasted from clipboard! 📸');
            processImageFile(file);
          }
          break;
        }
      }
    };

    document.addEventListener('paste', handlePaste);
    return () => document.removeEventListener('paste', handlePaste);
  }, [processImageFile]);

  // Dropzone callback
  const onDrop = useCallback((acceptedFiles) => {
    if (acceptedFiles.length > 0) {
      processImageFile(acceptedFiles[0]);
    }
  }, [processImageFile]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': [] },
    multiple: false,
  });

  const runRecognition = async (imageDataUrl) => {
    setIsScanning(true);
    setScanStatus('Initializing scanning scanner...');
    const scanToast = toast.loading('Analyzing selfie...');

    try {
      setScanStatus('Looking for Bhaiya in the photo...');
      await new Promise((r) => setTimeout(r, 1200));

      setScanStatus('Identifying which sister you are...');
      await new Promise((r) => setTimeout(r, 1200));

      // Create HTMLImageElement for face-api.js
      const img = new Image();
      img.src = imageDataUrl;
      await new Promise((resolve) => (img.onload = resolve));

      const result = await recognizeFaces(img);
      toast.dismiss(scanToast);
      setIsScanning(false);

      if (!result.brotherFound) {
        toast.error("Hmm... bhaiya needs to be in this photo! Try again 😄", { duration: 4000 });
        return;
      }

      if (!result.sisterFound) {
        toast.error("I couldn't recognize you! Make sure it's a clear photo 💕", { duration: 4000 });
        return;
      }

      toast.success("Sister Identified! Unlocking Certificate 🎉");
      onSisterIdentified(result.sisterFound);
    } catch (err) {
      toast.dismiss(scanToast);
      setIsScanning(false);
      console.warn("Face Recognition Notice:", err.message);

      // Friendly fallback toast if models or photos are missing
      toast((t) => (
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2 text-amber-700 font-bold">
            <AlertCircle className="w-5 h-5 text-amber-500" />
            <span>Face Recognition Setup Notice</span>
          </div>
          <p className="text-xs text-gray-600">
            {err.message || 'Models not found in /models/ or reference photos missing.'}
          </p>
          <p className="text-xs text-maroon font-semibold">
            Use the manual test buttons below to test the Certificate Reveal! 👇
          </p>
        </div>
      ), { duration: 6000 });
    }
  };

  return (
    <section className="relative min-h-screen w-full bg-ivory py-20 px-4 flex flex-col items-center justify-center overflow-hidden">
      <div className="max-w-3xl mx-auto text-center mb-12">
        <span className="text-gold font-dancing text-2xl font-bold">Identity Verification</span>
        <h2 className="font-playfair text-3xl sm:text-5xl font-bold text-maroon mt-1 mb-3">
          Who's there? 👀💕
        </h2>
        <p className="font-dancing text-xl text-rose max-w-xl mx-auto">
          Paste or drop a selfie of you with Bhaiya — let's see who you are 🎭
        </p>
      </div>

      {/* Main Interactive Dropzone Box */}
      <div className="w-full max-w-xl mx-auto">
        <div
          {...getRootProps()}
          className={`relative border-4 border-dashed rounded-3xl p-8 sm:p-12 text-center transition-all duration-300 cursor-pointer overflow-hidden shadow-xl ${
            isDragActive
              ? 'border-rose bg-rose/10 scale-102'
              : 'border-gold/60 bg-white/80 hover:border-rose hover:bg-cream/50'
          }`}
        >
          <input {...getInputProps()} />

          {/* Image Preview & Scan Laser Line */}
          {selectedImage ? (
            <div className="relative max-h-72 mx-auto rounded-xl overflow-hidden shadow-md">
              <img src={selectedImage} alt="Selfie preview" className="w-full h-full object-cover max-h-72 rounded-xl" />
              {isScanning && (
                <div className="absolute inset-0 bg-maroon/20">
                  <div className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold to-transparent animate-scan shadow-[0_0_15px_#D4A017]" />
                  <div className="absolute bottom-4 left-4 right-4 bg-black/70 backdrop-blur text-gold text-xs font-nunito py-2 px-3 rounded-full flex items-center justify-center gap-2">
                    <Scan className="w-4 h-4 animate-spin" />
                    <span>{scanStatus}</span>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center space-y-4">
              <div className="w-20 h-20 rounded-full bg-petal/50 border-2 border-rose/30 flex items-center justify-center text-maroon shadow-inner">
                <Camera className="w-10 h-10 text-maroon animate-bounce" />
              </div>
              <div className="space-y-1">
                <p className="font-playfair text-xl font-bold text-maroon">
                  Drag & drop your selfie here, or click to choose
                </p>
                <p className="font-nunito text-xs text-maroon/60">
                  Supports JPG, PNG, WEBP files
                </p>
              </div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/20 text-maroon text-xs font-semibold border border-gold/40">
                <Upload className="w-4 h-4" />
                <span>Or paste (Ctrl+V / Cmd+V) a screenshot</span>
              </div>
            </div>
          )}
        </div>

        {/* Manual Test Override Buttons (Quick Preview for prompt testing) */}
        <div className="mt-10 p-6 rounded-2xl bg-white/70 border border-gold/30 shadow-md text-center">
          <div className="flex items-center justify-center gap-2 mb-3">
            <Sparkles className="w-4 h-4 text-gold" />
            <span className="text-xs font-bold font-nunito text-maroon uppercase tracking-wider">
              Quick Test Certificate Preview
            </span>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              onClick={() => onSisterIdentified('sister1')}
              className="px-4 py-2 rounded-full bg-rose text-white text-xs font-bold hover:bg-maroon transition-colors shadow-sm flex items-center gap-1.5"
            >
              <Heart className="w-3.5 h-3.5 fill-current" />
              <span>Test Sister 1</span>
            </button>
            <button
              onClick={() => onSisterIdentified('sister2')}
              className="px-4 py-2 rounded-full bg-gold text-maroon text-xs font-bold hover:bg-amber-600 hover:text-white transition-colors shadow-sm flex items-center gap-1.5"
            >
              <Heart className="w-3.5 h-3.5 fill-current" />
              <span>Test Sister 2</span>
            </button>
            <button
              onClick={() => onSisterIdentified('sister3')}
              className="px-4 py-2 rounded-full bg-purple-600 text-white text-xs font-bold hover:bg-purple-800 transition-colors shadow-sm flex items-center gap-1.5"
            >
              <Heart className="w-3.5 h-3.5 fill-current" />
              <span>Test Sister 3</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
