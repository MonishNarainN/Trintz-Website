import { useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { Rocket, Shield, Users } from 'lucide-react';
import { useScrollTrigger } from '@/hooks/use-scroll-trigger';

const values = [
  {
    icon: Rocket,
    title: 'Innovation-First Approach',
    description: 'Pioneering cutting-edge solutions with emerging technologies'
  },
  {
    icon: Shield,
    title: 'Security & Reliability',
    description: 'Enterprise-grade security with 99.9% uptime guarantee'
  },
  {
    icon: Users,
    title: 'Client-Centric Solutions',
    description: 'Tailored solutions that grow with your business needs'
  }
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useScrollTrigger({
    trigger: sectionRef.current,
    start: 'top 80%',
    onEnter: () => {
      const tl = gsap.timeline();
      tl.fromTo(
        contentRef.current,
        { opacity: 0, x: -50 },
        { opacity: 1, x: 0, duration: 1, ease: 'power3.out' }
      ).fromTo(
        imageRef.current,
        { opacity: 0, x: 50 },
        { opacity: 1, x: 0, duration: 1, ease: 'power3.out' },
        '-=0.5'
      );
    },
  });

  return (
    <section ref={sectionRef} id="about" className="min-h-screen py-8 sm:py-12 md:py-16 lg:py-20 bg-muted/50 flex items-center relative z-10">
      <div className="w-full max-w-md sm:max-w-2xl md:max-w-4xl lg:max-w-7xl mx-auto px-6 sm:px-8 md:px-10 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12 lg:gap-16 items-start lg:items-center">
          <motion.div
            ref={contentRef}
            initial={{ opacity: 0, x: -50 }}
            className="space-y-6 sm:space-y-8"
          >
            <motion.div
              whileHover={{ 
                y: -10,
                transition: { duration: 0.3, type: 'spring', stiffness: 300 }
              }}
            >
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6 leading-tight break-words hyphens-auto">
                <span className="gradient-text">Pioneering</span> the Future of AI Integration
              </h2>
              <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-4 sm:mb-6 leading-relaxed break-words hyphens-auto">
                Founded with a vision to bridge the gap between artificial intelligence and practical business solutions,
                TRINTZ has emerged as a leader in AI integration and advanced web development.
              </p>
              <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-6 sm:mb-8 leading-relaxed break-words hyphens-auto">
                Our team of experts combines deep technical expertise with innovative thinking to deliver solutions
                that don't just meet today's needs, but anticipate tomorrow's challenges.
              </p>
            </motion.div>

            {/* Company Values */}
            <div className="space-y-4 sm:space-y-6">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  className="flex flex-col sm:flex-row items-start sm:space-x-4 group"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2 }}
                  viewport={{ once: true }}
                  whileHover={{ 
                    y: -5,
                    scale: 1.02,
                    transition: { duration: 0.3, type: 'spring', stiffness: 300 }
                  }}
                >
                  <motion.div 
                    className="w-10 h-10 sm:w-12 sm:h-12 bg-electric/10 rounded-xl flex items-center justify-center flex-shrink-0 mt-1"
                    whileHover={{
                      scale: 1.1,
                      rotate: 5,
                      transition: { duration: 0.2 }
                    }}
                  >
                    <value.icon className="w-5 h-5 sm:w-6 sm:h-6 text-electric" />
                  </motion.div>
                  <div className="mt-2 sm:mt-0 flex-1 min-w-0">
                    <h3 className="font-semibold mb-2 text-sm sm:text-base md:text-lg leading-tight break-words hyphens-auto">{value.title}</h3>
                    <p className="text-muted-foreground text-xs sm:text-sm md:text-base leading-relaxed break-words hyphens-auto">{value.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            ref={imageRef}
            initial={{ opacity: 0, x: 50 }}
            className="relative mt-8 lg:mt-0"
            whileHover={{ 
              y: -10,
              transition: { duration: 0.3, type: 'spring', stiffness: 300 }
            }}
          >
            <motion.div 
              className="glass-card p-4 sm:p-6 md:p-8 relative overflow-hidden"
              whileHover={{
                scale: 1.02,
                transition: { duration: 0.3 }
              }}
            >
              {/* Placeholder for office workspace image */}
              <div className="w-full h-48 sm:h-56 md:h-64 bg-gradient-to-br from-electric/20 to-sandstone-200/20 rounded-xl flex items-center justify-center">
                <div className="text-center p-4">
                  <motion.div 
                    className="w-12 h-12 sm:w-16 sm:h-16 bg-electric/20 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4"
                    whileHover={{
                      scale: 1.1,
                      rotate: 360,
                      transition: { duration: 0.5 }
                    }}
                  >
                    <Rocket className="w-6 h-6 sm:w-8 sm:h-8 text-electric" />
                  </motion.div>
                  <p className="text-muted-foreground text-sm sm:text-base break-words hyphens-auto">Modern AI Development Workspace</p>
                </div>
              </div>

              {/* Floating stats cards */}
              <motion.div
                className="absolute -bottom-3 -left-3 sm:-bottom-4 sm:-left-4 glass-card p-3 sm:p-4"
                whileHover={{ 
                  scale: 1.1,
                  y: -5,
                  transition: { duration: 0.3, type: 'spring', stiffness: 300 }
                }}
              >
                <div className="text-lg sm:text-xl md:text-2xl font-bold gradient-text">5+</div>
                <div className="text-xs sm:text-sm text-muted-foreground break-words hyphens-auto">Years Experience</div>
              </motion.div>
              
              <motion.div
                className="absolute -top-3 -right-3 sm:-top-4 sm:-right-4 glass-card p-3 sm:p-4"
                whileHover={{ 
                  scale: 1.1,
                  y: -5,
                  transition: { duration: 0.3, type: 'spring', stiffness: 300 }
                }}
              >
                <div className="text-lg sm:text-xl md:text-2xl font-bold gradient-text">15+</div>
                <div className="text-xs sm:text-sm text-muted-foreground break-words hyphens-auto">AI Models Deployed</div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
