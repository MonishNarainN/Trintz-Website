import { useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { Brain, Code, ChartLine, Bot, Lightbulb, Wrench } from 'lucide-react';
import { useScrollTrigger } from '@/hooks/use-scroll-trigger';

const services = [
  {
    icon: Brain,
    title: 'AI Model Integration',
    description: 'Seamlessly integrate cutting-edge AI models into your existing workflows. From natural language processing to computer vision, we make AI accessible and practical.',
    features: ['Custom model training', 'API development & deployment', 'Performance optimization'],
    gradient: 'from-electric to-electric/70'
  },
  {
    icon: Code,
    title: 'Advanced Web Applications',
    description: 'Build sophisticated web applications with modern frameworks, responsive design, and performance optimization that scales with your business growth.',
    features: ['React, Vue, Angular expertise', 'Progressive web apps', 'Cloud deployment & scaling'],
    gradient: 'from-sandstone-400 to-sandstone-500'
  },
  {
    icon: ChartLine,
    title: 'Data Pipeline Engineering',
    description: 'Transform raw data into actionable insights with automated pipelines, real-time processing, and intelligent visualization dashboards.',
    features: ['ETL/ELT pipeline design', 'Real-time data streaming', 'Interactive dashboards'],
    gradient: 'from-gray-600 to-gray-700'
  },
  {
    icon: Bot,
    title: 'Process Automation',
    description: 'Streamline operations with intelligent automation solutions that reduce manual work and increase efficiency while maintaining quality and compliance.',
    features: ['Workflow automation', 'Document processing', 'Quality assurance'],
    gradient: 'from-green-500 to-green-600'
  },
  {
    icon: Lightbulb,
    title: 'AI Strategy Consulting',
    description: 'Navigate the AI landscape with strategic guidance, implementation roadmaps, and best practices tailored to your industry and business objectives.',
    features: ['AI readiness assessment', 'Implementation roadmap', 'Training & support'],
    gradient: 'from-purple-500 to-purple-600'
  },
  {
    icon: Wrench,
    title: 'System Maintenance & Support',
    description: 'Ensure optimal performance with proactive monitoring, regular updates, and 24/7 support for all your AI and web applications.',
    features: ['24/7 monitoring', 'Performance optimization', 'Security updates'],
    gradient: 'from-orange-500 to-orange-600'
  }
];

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useScrollTrigger({
    trigger: sectionRef.current,
    start: 'top 80%',
    onEnter: () => {
      gsap.fromTo(
        titleRef.current,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }
      );
      
      gsap.fromTo(
        cardsRef.current?.children || [],
        { opacity: 0, y: 50, scale: 0.9 },
        { 
          opacity: 1, 
          y: 0, 
          scale: 1,
          duration: 0.8, 
          stagger: 0.2, 
          ease: 'power3.out',
          delay: 0.3
        }
      );
    },
  });

  return (
    <section ref={sectionRef} id="services" className="min-h-screen py-8 sm:py-12 md:py-16 lg:py-20 bg-background flex items-center relative z-10">
      <div className="w-full max-w-md sm:max-w-2xl md:max-w-4xl lg:max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
        <motion.div
          ref={titleRef}
          className="text-center mb-8 sm:mb-12 md:mb-16"
          initial={{ opacity: 0, y: 50 }}
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4 md:mb-6 leading-tight">
            Our <span className="gradient-text">Pompe Services</span>
          </h2>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-muted-foreground max-w-xs sm:max-w-2xl md:max-w-3xl mx-auto leading-relaxed">
            Comprehensive AI integration and web development services designed to accelerate your digital transformation journey.
          </p>
        </motion.div>

        <div ref={cardsRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              className="glass-card p-4 sm:p-6 md:p-8 relative overflow-hidden group"
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              whileHover={{ 
                y: -10,
                scale: 1.02,
                transition: { duration: 0.3, type: 'spring', stiffness: 300 }
              }}
            >
              {/* Service Icon */}
              <motion.div
                className={`w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-xl flex items-center justify-center mb-4 sm:mb-6 bg-gradient-to-br ${service.gradient}`}
                whileHover={{
                  scale: 1.1,
                  rotate: 5,
                  transition: { duration: 0.2 }
                }}
              >
                <service.icon className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white" />
              </motion.div>

              {/* Service Content */}
              <motion.div
                whileHover={{ 
                  y: -5,
                  transition: { duration: 0.3 }
                }}
              >
                <h3 className="text-lg sm:text-xl md:text-2xl font-semibold mb-2 sm:mb-3 md:mb-4 leading-tight">{service.title}</h3>
                <p className="text-xs sm:text-sm md:text-base text-muted-foreground mb-4 sm:mb-6 leading-relaxed">{service.description}</p>

                {/* Features List */}
                <ul className="space-y-2 sm:space-y-3">
                  {service.features.map((feature, featureIndex) => (
                    <motion.li
                      key={feature}
                      className="flex items-center space-x-2 text-xs sm:text-sm"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 + featureIndex * 0.1 }}
                      viewport={{ once: true }}
                      whileHover={{ 
                        x: 5,
                        transition: { duration: 0.2 }
                      }}
                    >
                      <motion.div
                        className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-electric rounded-full flex-shrink-0"
                        whileHover={{
                          scale: 1.5,
                          transition: { duration: 0.2 }
                        }}
                      />
                      <span className="leading-relaxed">{feature}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>

              {/* Hover Glow Effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-electric/5 to-transparent rounded-xl"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
