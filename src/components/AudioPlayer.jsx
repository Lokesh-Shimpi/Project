import { useEffect, useRef, useState, useImperativeHandle, forwardRef } from 'react';
import { Howl } from 'howler';
import { Music, Volume2, VolumeX, Pause, Play } from 'lucide-react';

const AUDIO_SOURCES = [
  '/assets/music/background_song.mp3',
  '/assets/music/music.mp3',
  '/music.mp3',
];

const AudioPlayer = forwardRef(({ autoStart = false, onReady }, ref) => {
  const soundRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.7);
  const [muted, setMuted] = useState(false);
  const [hasError, setHasError] = useState(false);

  const initSound = () => {
    if (!soundRef.current) {
      soundRef.current = new Howl({
        src: AUDIO_SOURCES,
        loop: true,
        html5: true, // Use HTML5 Audio streaming for large mp3 files
        volume: volume,
        onload: () => {
          setHasError(false);
          onReady?.();
        },
        onloaderror: (id, error) => {
          console.warn('Background song load error:', error);
          setHasError(true);
        },
        onplayerror: (id, error) => {
          console.warn('Play error:', error);
          soundRef.current?.once('unlock', () => {
            soundRef.current.play();
            setPlaying(true);
          });
        },
        onplay: () => {
          setPlaying(true);
        },
        onpause: () => {
          setPlaying(false);
        },
        onstop: () => {
          setPlaying(false);
        },
      });
    }
  };

  const startMusic = () => {
    initSound();
    if (soundRef.current) {
      soundRef.current.volume(muted ? 0 : volume);
      const playId = soundRef.current.play();
      if (playId === null || playId === undefined) {
        soundRef.current.once('unlock', () => {
          soundRef.current.play();
          setPlaying(true);
        });
      } else {
        setPlaying(true);
      }
    }
  };

  const togglePlay = () => {
    initSound();
    if (!soundRef.current) return;

    if (soundRef.current.playing()) {
      soundRef.current.pause();
      setPlaying(false);
    } else {
      soundRef.current.volume(muted ? 0 : volume);
      soundRef.current.play();
      setPlaying(true);
    }
  };

  useImperativeHandle(ref, () => ({
    startMusic,
    togglePlay,
  }));

  useEffect(() => {
    if (autoStart) {
      startMusic();
    }
    return () => {
      soundRef.current?.unload();
    };
  }, []);

  const handleVolumeChange = (e) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (soundRef.current) {
      soundRef.current.volume(val);
    }
    setMuted(val === 0);
  };

  const toggleMute = () => {
    if (muted) {
      setMuted(false);
      soundRef.current?.volume(volume || 0.7);
    } else {
      setMuted(true);
      soundRef.current?.volume(0);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 flex items-center gap-3 bg-cream/90 backdrop-blur-md border border-gold/40 rounded-full px-4 py-2.5 shadow-2xl transition-all duration-300 hover:shadow-rose/20">
      <button
        onClick={togglePlay}
        className="w-8 h-8 rounded-full bg-maroon text-cream flex items-center justify-center shadow-md hover:bg-rose transition-colors duration-200 cursor-pointer"
        title={playing ? 'Pause Music' : 'Play Music'}
      >
        {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 translate-x-0.5" />}
      </button>

      <div className="flex items-center gap-2">
        <Music className={`w-4 h-4 text-maroon ${playing ? 'animate-bounce' : ''}`} />
        <div className="hidden sm:flex flex-col">
          <span className="text-xs font-dancing text-maroon font-bold leading-tight">
            {hasError ? '🎵 Add song to /assets/music/' : '🎵 Special Song Playing'}
          </span>
          <span className="text-[10px] text-maroon/70 font-nunito">Raksha Bandhan Vibes</span>
        </div>
      </div>

      <div className="flex items-center gap-1.5 pl-2 border-l border-gold/30">
        <button onClick={toggleMute} className="text-maroon hover:text-rose cursor-pointer">
          {muted || volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </button>
        <input
          type="range"
          min="0"
          max="1"
          step="0.05"
          value={muted ? 0 : volume}
          onChange={handleVolumeChange}
          className="w-16 h-1.5 accent-maroon bg-petal rounded-lg appearance-none cursor-pointer"
        />
      </div>
    </div>
  );
});

AudioPlayer.displayName = 'AudioPlayer';
export default AudioPlayer;
