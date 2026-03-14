import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '@/components/ui/button';
import MagneticButton from '@/components/ui/magnetic-button';
import { createAdvancedParallax, createPerspectiveZoom, createTextReveal } from '@/lib/gsap-config';
import { useScrollTrigger } from '@/hooks/use-scroll-trigger';
import NeuralNetwork from '@/components/ui/neural-network';
import AnimatedCounter from '@/components/ui/animated-counter';

gsap.registerPlugin(ScrollTrigger);

const statsData = [
  { value: 50, suffix: '+', label: 'Projects Delivered' },
  { value: 25, suffix: '+', label: 'Happy Clients' },
  { value: 300, suffix: '%', label: 'Efficiency Boost' },
  { value: 99.9, suffix: '%', label: 'System Uptime' },
];

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const backgroundRef = useRef<HTMLDivElement>(null);
  const floatingElementsRef = useRef<HTMLDivElement>(null);
  const neuralNetworkRef = useRef<HTMLDivElement>(null);

  useScrollTrigger({
    trigger: sectionRef.current,
    start: 'top center',
    end: 'bottom center',
    onEnter: () => {
      // Enhanced staggered animation with 3D effects
      const tl = gsap.timeline();
      
      tl.fromTo(
        titleRef.current,
        { opacity: 0, y: 100, rotationX: -45 },
        { opacity: 1, y: 0, rotationX: 0, duration: 1.2, ease: 'power3.out', transformPerspective: 1000 }
      )
      .fromTo(
        subtitleRef.current,
        { opacity: 0, y: 50, scale: 0.8 },
        { opacity: 1, y: 0, scale: 1, duration: 1, ease: 'power3.out' },
        '-=0.8'
      )
      .fromTo(
        buttonsRef.current,
        { opacity: 0, y: 30, scale: 0.9 },
        { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: 'back.out(1.7)' },
        '-=0.6'
      )
      .fromTo(
        statsRef.current?.children || [],
        { opacity: 0, y: 40, rotationY: -15 },
        { opacity: 1, y: 0, rotationY: 0, duration: 0.6, stagger: 0.1, ease: 'power3.out' },
        '-=0.4'
      );
    },
  });

  useEffect(() => {
    if (!sectionRef.current) return;

    // Advanced 3D parallax for background elements
    if (backgroundRef.current) {
      createAdvancedParallax(backgroundRef.current, {
        speed: 0.3,
        direction: 'up',
        depth: 150,
        perspective: 1200
      });
    }

    // Floating elements parallax
    if (floatingElementsRef.current) {
      const floatingElements = floatingElementsRef.current.children;
      Array.from(floatingElements).forEach((element, index) => {
        createAdvancedParallax(element as Element, {
          speed: 0.2 + index * 0.1,
          direction: 'up',
          depth: 50 + index * 20,
          perspective: 1000
        });
      });
    }

    // Perspective zoom for main content
    if (titleRef.current) {
      createPerspectiveZoom(titleRef.current, {
        zoomInScale: 1.05,
        zoomOutScale: 0.98,
        rotationX: 5,
        rotationY: 5
      });
    }

    // Text reveal animation
    if (subtitleRef.current) {
      createTextReveal(subtitleRef.current, {
        duration: 1.5,
        stagger: 0.03,
        ease: 'power3.out'
      });
    }

    // Scroll-linked rotation for stats
    if (statsRef.current) {
      const statsElements = statsRef.current.children;
      Array.from(statsElements).forEach((element, index) => {
        gsap.timeline({
          scrollTrigger: {
            trigger: element,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1
          }
        }).to(element, {
          rotationY: 360,
          transformPerspective: 800,
          ease: 'none'
        });
      });
    }

    // Neural network parallax
    if (neuralNetworkRef.current) {
      createAdvancedParallax(neuralNetworkRef.current, {
        speed: 0.1,
        direction: 'up',
        depth: 200,
        perspective: 1500
      });
    }

    // Cleanup function
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.8 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-background via-background to-sandstone-50/20 px-2 sm:px-0"
    >
      {/* Neural Network Background */}
      <div ref={neuralNetworkRef} className="absolute inset-0 z-0 opacity-10">
        <NeuralNetwork />
      </div>

      {/* Enhanced 3D Background Elements */}
      <div ref={backgroundRef} className="absolute inset-0">
        <div className="absolute top-8 left-2 w-20 h-20 sm:top-20 sm:left-10 sm:w-32 sm:h-32 bg-electric/10 rounded-full blur-xl" />
        <div className="absolute top-24 right-4 w-16 h-16 sm:top-40 sm:right-20 sm:w-24 sm:h-24 bg-electric/5 rounded-full blur-lg" />
        <div className="absolute bottom-8 left-1/4 w-24 h-24 sm:bottom-20 sm:w-40 sm:h-40 bg-electric/8 rounded-full blur-2xl" />
      </div>

      {/* Floating 3D Elements */}
      <div ref={floatingElementsRef} className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-1/4 left-1/6 w-16 h-16 border border-electric/20 rounded-lg"
          animate={{
            rotate: [0, 360],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear'
          }}
        />
        <motion.div
          className="absolute top-1/3 right-1/4 w-12 h-12 bg-electric/10 rounded-full"
          animate={{
            y: [0, -20, 0],
            opacity: [0.3, 0.8, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />
        <motion.div
          className="absolute bottom-1/3 left-1/3 w-20 h-20 border-2 border-electric/15 rounded-full"
          animate={{
            rotate: [0, -360],
            scale: [1, 0.8, 1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: 'linear'
          }}
        />
      </div>

      <div className="relative z-10 w-full max-w-2xl sm:max-w-3xl md:max-w-5xl lg:max-w-7xl mx-auto px-2 sm:px-4 md:px-6 lg:px-8 text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          {/* Enhanced Title with 3D Effects */}
          <motion.h1
            ref={titleRef}
            variants={itemVariants}
            className="text-3xl xs:text-4xl sm:text-5xl md:text-7xl font-bold leading-tight break-words"
          >
            <span className="gradient-text">TRINTZ</span>
            <br />
            <span className="text-2xl xs:text-3xl sm:text-4xl md:text-6xl font-light">
              AI-Powered
            </span>
            <br />
            <span className="text-xl xs:text-2xl sm:text-3xl md:text-5xl font-medium">
              Solutions
            </span>
          </motion.h1>

          {/* Enhanced Subtitle */}
          <motion.p
            ref={subtitleRef}
            variants={itemVariants}
            className="text-base xs:text-lg sm:text-xl md:text-2xl text-muted-foreground max-w-xs xs:max-w-md sm:max-w-2xl md:max-w-4xl mx-auto leading-relaxed"
          >
            Transforming businesses through cutting-edge AI integration, custom development, 
            and innovative data solutions that drive real results.
          </motion.p>

          {/* Enhanced Stats with 3D Effects */}
          <motion.div
            ref={statsRef}
            variants={itemVariants}
            className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8 mt-8 sm:mt-16"
          >
            {statsData.map((stat, index) => (
              <motion.div
                key={stat.label}
                className="text-center group cursor-pointer relative"
                whileHover={{ 
                  scale: 1.1,
                  rotateY: 15,
                  rotateX: 5,
                  z: 50,
                  transition: { 
                    duration: 0.4,
                    type: 'spring',
                    stiffness: 200
                  }
                }}
                whileTap={{ 
                  scale: 0.95,
                  transition: { duration: 0.1 }
                }}
                style={{
                  transformStyle: 'preserve-3d',
                  perspective: '1000px'
                }}
              >
                {/* Content with 3D Effects */}
                <div className="relative z-10">
                  <motion.div 
                    className="text-3xl md:text-4xl font-bold gradient-text mb-2"
                    style={{
                      transformStyle: 'preserve-3d'
                    }}
                    whileHover={{
                      scale: 1.2,
                      rotateY: 10,
                      rotateX: 5,
                      z: 20,
                      transition: { duration: 0.3 }
                    }}
                  >
                    <AnimatedCounter 
                      value={stat.value} 
                      suffix={stat.suffix}
                      duration={2000}
                      delay={1000 + index * 200}
                    />
                  </motion.div>
                  <motion.div 
                    className="text-sm text-muted-foreground font-medium"
                    style={{
                      transformStyle: 'preserve-3d'
                    }}
                    whileHover={{
                      color: 'hsl(186, 100%, 50%)',
                      scale: 1.1,
                      rotateY: 5,
                      z: 10,
                      transition: { duration: 0.3 }
                    }}
                  >
                    {stat.label}
                  </motion.div>
                </div>

                {/* Enhanced Transparent 3D Glow Effect */}
                <motion.div
                  className="absolute inset-0 bg-electric/10 rounded-xl blur-xl -z-10"
                  style={{
                    transform: 'translateZ(-10px)',
                    backfaceVisibility: 'hidden'
                  }}
                  whileHover={{
                    opacity: 0.4,
                    scale: 1.4,
                    transition: { duration: 0.4 }
                  }}
                />

                {/* Enhanced Transparent 3D Shadow Effect */}
                <motion.div
                  className="absolute inset-0 bg-electric/5 rounded-xl"
                  style={{
                    transform: 'translateZ(-20px)',
                    backfaceVisibility: 'hidden'
                  }}
                  whileHover={{
                    opacity: 0.3,
                    scale: 1.3,
                    transition: { duration: 0.4 }
                  }}
                />

                {/* Additional Transparent 3D Layer */}
                <motion.div
                  className="absolute inset-0 bg-electric/3 rounded-xl"
                  style={{
                    transform: 'translateZ(-30px)',
                    backfaceVisibility: 'hidden'
                  }}
                  whileHover={{
                    opacity: 0.2,
                    scale: 1.2,
                    transition: { duration: 0.4 }
                  }}
                />

                {/* Transparent Floating Particles with 3D */}
                <motion.div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    transformStyle: 'preserve-3d'
                  }}
                  animate={{
                    opacity: [0, 0.6, 0],
                    scale: [0.8, 1.2, 0.8],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    delay: index * 0.7
                  }}
                >
                  <motion.div 
                    className="absolute top-2 left-1/2 w-2 h-2 bg-electric/40 rounded-full"
                    style={{
                      transform: 'translateZ(5px)'
                    }}
                  />
                  <motion.div 
                    className="absolute bottom-2 right-1/4 w-1.5 h-1.5 bg-electric/30 rounded-full"
                    style={{
                      transform: 'translateZ(10px)'
                    }}
                  />
                  <motion.div 
                    className="absolute top-1/2 left-2 w-1 h-1 bg-electric/20 rounded-full"
                    style={{
                      transform: 'translateZ(15px)'
                    }}
                  />
                  <motion.div 
                    className="absolute top-1/3 right-2 w-1.5 h-1.5 bg-electric/25 rounded-full"
                    style={{
                      transform: 'translateZ(8px)'
                    }}
                  />
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
