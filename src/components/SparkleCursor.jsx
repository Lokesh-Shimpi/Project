import { useEffect, useState } from 'react';

export default function SparkleCursor() {
  const [sparkles, setSparkles] = useState([]);

  useEffect(() => {
    let count = 0;
    const handleMouseMove = (e) => {
      count++;
      if (count % 3 !== 0) return; // Throttle sparkle creation

      const id = `${Date.now()}-${Math.random()}`;
      const newSparkle = {
        id,
        x: e.clientX,
        y: e.clientY,
        size: Math.random() * 12 + 10,
        sparkleChar: ['✨', '🌟', '💫', '💖', '🌸'][Math.floor(Math.random() * 5)],
      };

      setSparkles((prev) => [...prev.slice(-12), newSparkle]);

      setTimeout(() => {
        setSparkles((prev) => prev.filter((s) => s.id !== id));
      }, 700);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {sparkles.map((s) => (
        <span
          key={s.id}
          className="absolute transform -translate-x-1/2 -translate-y-1/2 transition-all duration-700 ease-out select-none"
          style={{
            left: s.x,
            top: s.y,
            fontSize: `${s.size}px`,
            opacity: 0.9,
            animation: 'sparkleFade 0.7s ease-out forwards',
          }}
        >
          {s.sparkleChar}
        </span>
      ))}
      <style>{`
        @keyframes sparkleFade {
          0% {
            transform: translate(-50%, -50%) scale(0.5) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translate(-50%, -120%) scale(1.4) rotate(45deg);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}
