import { useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { useScrollTrigger } from '@/hooks/use-scroll-trigger';
import MagneticButton from '@/components/ui/magnetic-button';

const projects = [
  {
    title: 'AI-Powered E-commerce Platform',
    description: 'Intelligent product recommendations and automated inventory management system.',
    tags: ['React', 'TensorFlow', 'AWS'],
    gradient: 'from-blue-500 to-purple-600',
    category: 'E-commerce'
  },
  {
    title: 'Healthcare Analytics Dashboard',
    description: 'Real-time patient monitoring and predictive health analytics system.',
    tags: ['Vue.js', 'Python', 'Azure'],
    gradient: 'from-green-500 to-teal-600',
    category: 'Healthcare'
  },
  {
    title: 'Financial Trading Automation',
    description: 'Algorithmic trading platform with machine learning risk assessment.',
    tags: ['Angular', 'PyTorch', 'GCP'],
    gradient: 'from-yellow-500 to-orange-600',
    category: 'Finance'
  },
  {
    title: 'Smart Manufacturing IoT',
    description: 'Predictive maintenance and quality control system for manufacturing.',
    tags: ['React', 'Node.js', 'IoT'],
    gradient: 'from-indigo-500 to-blue-600',
    category: 'Manufacturing'
  },
  {
    title: 'AI-Powered Learning Platform',
    description: 'Personalized learning experiences with adaptive content delivery.',
    tags: ['Next.js', 'OpenAI', 'MongoDB'],
    gradient: 'from-pink-500 to-rose-600',
    category: 'Education'
  },
  {
    title: 'Virtual Real Estate Platform',
    description: 'Immersive property viewing with AI-powered valuation and recommendations.',
    tags: ['Three.js', 'WebXR', 'ML'],
    gradient: 'from-cyan-500 to-blue-600',
    category: 'Real Estate'
  }
];

export default function PortfolioSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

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
        gridRef.current?.children || [],
        { opacity: 0, y: 50, scale: 0.9 },
        { 
          opacity: 1, 
          y: 0, 
          scale: 1,
          duration: 0.8, 
          stagger: 0.15, 
          ease: 'power3.out',
          delay: 0.3
        }
      );
    },
  });

  return (
    <section ref={sectionRef} id="portfolio" className="py-20 bg-gradient-to-br from-sandstone-50/50 to-muted/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={titleRef}
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
        >
          <h2 className="text-4xl font-bold mb-6">
            Our <span className="gradient-text">Portfolio</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Explore our latest projects showcasing cutting-edge AI integration and innovative web development solutions.
          </p>
        </motion.div>

        <div ref={gridRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              className="group holographic-card rounded-2xl overflow-hidden"
              whileHover={{ 
                scale: 1.03,
                rotateY: 5
              }}
              style={{ transformPerspective: 1000 }}
            >
              {/* Project Image/Visual */}
              <div className={`relative h-48 bg-gradient-to-br ${project.gradient} flex items-center justify-center overflow-hidden`}>
                <div className="absolute inset-0 bg-black/20" />
                <div className="text-center text-white z-10">
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-2">
                    <ExternalLink className="w-8 h-8" />
                  </div>
                  <p className="text-sm font-medium">{project.category}</p>
                </div>
                
                {/* Hover overlay */}
                <motion.div
                  className="absolute inset-0 bg-electric/20"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </div>

              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                <p className="text-muted-foreground mb-4">{project.description}</p>
                
                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-electric/10 text-electric rounded-full text-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <motion.button
                  className="flex items-center text-electric font-medium hover:underline group"
                  whileHover={{ x: 5 }}
                >
                  View Case Study
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <MagneticButton variant="secondary" size="lg">
            View All Projects
            <ArrowRight className="ml-2 w-5 h-5" />
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
