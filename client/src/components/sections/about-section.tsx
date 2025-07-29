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
    <section ref={sectionRef} id="about" className="py-20 bg-muted/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            ref={contentRef}
            initial={{ opacity: 0, x: -50 }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-4xl font-bold mb-6">
                <span className="gradient-text">Pioneering</span> the Future of AI Integration
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                Founded with a vision to bridge the gap between artificial intelligence and practical business solutions,
                TRINTZ has emerged as a leader in AI integration and advanced web development.
              </p>
              <p className="text-lg text-muted-foreground mb-8">
                Our team of experts combines deep technical expertise with innovative thinking to deliver solutions
                that don't just meet today's needs, but anticipate tomorrow's challenges.
              </p>
            </div>

            {/* Company Values */}
            <div className="space-y-6">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  className="flex items-start space-x-4"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2 }}
                  viewport={{ once: true }}
                >
                  <div className="w-12 h-12 bg-electric/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <value.icon className="w-6 h-6 text-electric" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">{value.title}</h3>
                    <p className="text-muted-foreground text-sm">{value.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            ref={imageRef}
            initial={{ opacity: 0, x: 50 }}
            className="relative"
          >
            <div className="glass-card p-8 relative overflow-hidden">
              {/* Placeholder for office workspace image */}
              <div className="w-full h-64 bg-gradient-to-br from-electric/20 to-sandstone-200/20 rounded-xl flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 bg-electric/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Rocket className="w-8 h-8 text-electric" />
                  </div>
                  <p className="text-muted-foreground">Modern AI Development Workspace</p>
                </div>
              </div>

              {/* Floating stats cards */}
              <motion.div
                className="absolute -bottom-4 -left-4 glass-card p-4"
                whileHover={{ scale: 1.05 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <div className="text-2xl font-bold gradient-text">5+</div>
                <div className="text-sm text-muted-foreground">Years Experience</div>
              </motion.div>
              
              <motion.div
                className="absolute -top-4 -right-4 glass-card p-4"
                whileHover={{ scale: 1.05 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <div className="text-2xl font-bold gradient-text">15+</div>
                <div className="text-sm text-muted-foreground">AI Models Deployed</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
