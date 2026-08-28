import { useMemo } from 'react';

export default function FloatingPetals() {
  const petals = useMemo(() => {
    const emojis = ['🌸', '🌺', '🏵️', '✨', '🌸', '💐'];
    return Array.from({ length: 22 }, (_, i) => ({
      id: i,
      emoji: emojis[i % emojis.length],
      left: Math.random() * 100, // percentage
      size: Math.floor(Math.random() * 20) + 14, // 14px to 34px
      duration: Math.random() * 12 + 10, // 10s to 22s
      delay: Math.random() * 10, // 0s to 10s
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {petals.map((petal) => (
        <div
          key={petal.id}
          className="absolute animate-float-petal select-none"
          style={{
            left: `${petal.left}%`,
            fontSize: `${petal.size}px`,
            animationDuration: `${petal.duration}s`,
            animationDelay: `${petal.delay}s`,
            top: '-50px',
          }}
        >
          {petal.emoji}
        </div>
      ))}
    </div>
  );
}
