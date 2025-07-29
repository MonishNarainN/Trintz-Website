import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import NeuralNetwork from '@/components/ui/neural-network';
import AnimatedCounter from '@/components/ui/animated-counter';
import MagneticButton from '@/components/ui/magnetic-button';
import { useScrollTrigger } from '@/hooks/use-scroll-trigger';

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

  useScrollTrigger({
    trigger: sectionRef.current,
    start: 'top center',
    end: 'bottom center',
    onEnter: () => {
      gsap.fromTo(
        [titleRef.current, subtitleRef.current, buttonsRef.current, statsRef.current],
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1, stagger: 0.2, ease: 'power3.out' }
      );
    },
  });

  useEffect(() => {
    if (!sectionRef.current) return;

    // Parallax effect for hero content
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 1,
      },
    });

    tl.to(sectionRef.current, {
      y: -100,
      scale: 0.95,
      ease: 'none',
    });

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
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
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
      className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden"
    >
      {/* Neural Network Background */}
      <div className="absolute inset-0 z-0">
        <NeuralNetwork />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
      >
        {/* Main Title */}
        <motion.div variants={itemVariants} ref={titleRef} className="mb-8">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6">
            <span className="gradient-text">AI Integration</span>
            <br />
            <span className="text-foreground">& Advanced Web Development</span>
          </h1>
          <p
            ref={subtitleRef}
            className="text-xl sm:text-2xl text-muted-foreground max-w-3xl mx-auto mb-8"
          >
            Transforming businesses through intelligent automation and cutting-edge web technologies.
            Experience the future of digital innovation with TRINTZ.
          </p>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          ref={buttonsRef}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
        >
          <MagneticButton
            variant="primary"
            size="lg"
            onClick={() => document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Explore Our Services
          </MagneticButton>
          <MagneticButton
            variant="secondary"
            size="lg"
            onClick={() => document.querySelector('#ai-integration')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Watch Demo
          </MagneticButton>
        </motion.div>

        {/* Stats Row */}
        <motion.div
          variants={itemVariants}
          ref={statsRef}
          className="grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {statsData.map((stat, index) => (
            <motion.div
              key={stat.label}
              className="text-center"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1 + index * 0.2 }}
            >
              <div className="text-3xl font-bold gradient-text mb-2">
                <AnimatedCounter 
                  value={stat.value} 
                  suffix={stat.suffix}
                  duration={2000}
                  delay={1000 + index * 200}
                />
              </div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-electric rounded-full flex justify-center">
          <motion.div
            className="w-1 h-3 bg-electric rounded-full mt-2"
            animate={{ y: [0, 14, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
}
