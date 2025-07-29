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
      className="fixed inset-0 pointer-events-none z-0 transition-transform duration-1000 ease-out"
    >
      {/* Particle System */}
      <ParticleSystem />
      
      {/* Geometric Shapes */}
      {geometricShapes.map((shape, index) => (
        <motion.div
          key={index}
          className={`absolute ${shape.position} ${shape.size} ${shape.rotation} ${shape.animation}`}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 0.1, scale: 1 }}
          transition={{ delay: index * 0.5, duration: 1 }}
        >
          {shape.type === 'square' && (
            <div className="w-full h-full border border-sandstone-200" />
          )}
          {shape.type === 'circle' && (
            <div className="w-full h-full bg-gradient-to-br from-sandstone-100 to-sandstone-200 rounded-full" />
          )}
          {shape.type === 'rectangle' && (
            <div className="w-full h-full border-2 border-electric/20" />
          )}
        </motion.div>
      ))}

      {/* Neural Grid Pattern */}
      <div className="absolute inset-0 neural-grid opacity-5" />
      
      {/* Ambient Light Effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-electric/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-sandstone-300/5 rounded-full blur-3xl" />
    </div>
  );
}
