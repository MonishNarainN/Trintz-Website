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
    <section ref={sectionRef} id="services" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={titleRef}
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
        >
          <h2 className="text-4xl font-bold mb-6">
            Our <span className="gradient-text">Pompe Services</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive AI integration and web development services designed to accelerate your digital transformation journey.
          </p>
        </motion.div>

        <div ref={cardsRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              className="group holographic-card rounded-2xl p-8 hover:shadow-2xl transition-all duration-300"
              whileHover={{ 
                scale: 1.02,
                rotateY: 5,
                rotateX: 5
              }}
              style={{ transformPerspective: 1000 }}
            >
              <div className={`w-16 h-16 bg-gradient-to-br ${service.gradient} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <service.icon className="w-8 h-8 text-white" />
              </div>
              
              <h3 className="text-xl font-semibold mb-4">{service.title}</h3>
              
              <p className="text-muted-foreground mb-6">{service.description}</p>
              
              <ul className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <motion.li
                    key={feature}
                    className="flex items-center text-sm text-muted-foreground"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: featureIndex * 0.1 }}
                  >
                    <div className="w-2 h-2 bg-electric rounded-full mr-3" />
                    {feature}
                  </motion.li>
                ))}
              </ul>

              {/* Hover effect overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-electric/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
