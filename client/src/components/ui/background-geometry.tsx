import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import ParticleSystem from './particle-system';

const geometricShapes = [
  {
    type: 'square',
    size: 'w-32 h-32',
    position: 'top-20 left-10',
    rotation: 'rotate-45',
    animation: 'animate-spin-slow'
  },
  {
    type: 'circle',
    size: 'w-20 h-20',
    position: 'top-1/3 right-20',
    rotation: '',
    animation: 'animate-float'
  },
  {
    type: 'rectangle',
    size: 'w-24 h-24',
    position: 'bottom-1/4 left-1/4',
    rotation: 'rotate-12',
    animation: 'animate-pulse-slow'
  }
];

export default function BackgroundGeometry() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      
      const xPercent = (clientX / innerWidth - 0.5) * 20;
      const yPercent = (clientY / innerHeight - 0.5) * 20;
      
      if (containerRef.current) {
        containerRef.current.style.transform = `translate(${xPercent}px, ${yPercent}px)`;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-0 opacity-10"
    >
      {/* Geometric Shapes */}
      {geometricShapes.map((shape, index) => (
        <motion.div
          key={index}
          className={`absolute ${shape.size} ${shape.position} ${shape.rotation} ${shape.animation} border border-electric/20 rounded-lg`}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ 
            opacity: [0.1, 0.3, 0.1], 
            scale: [1, 1.1, 1],
            rotate: [0, 360]
          }}
          transition={{
            duration: 10 + index * 2,
            repeat: Infinity,
            ease: 'linear'
          }}
        />
      ))}

      {/* Particle System */}
      <div className="absolute inset-0 opacity-30">
        <ParticleSystem />
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-electric/5" />
    </div>
  );
}
