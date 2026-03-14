import { useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ArrowRight, ExternalLink, Code, Database, Cloud, Brain, Globe, Shield } from 'lucide-react';
import { useScrollTrigger } from '@/hooks/use-scroll-trigger';
import MagneticButton from '@/components/ui/magnetic-button';

const projects = [
  {
    title: 'AI-Powered E-commerce Platform',
    description: 'Intelligent product recommendations and automated inventory management system.',
    tags: ['React', 'TensorFlow', 'AWS'],
    gradient: 'from-blue-500 to-purple-600',
    category: 'E-commerce',
    icon: Brain,
    stats: { users: '50K+', accuracy: '95%', revenue: '+300%' }
  },
  {
    title: 'Healthcare Analytics Dashboard',
    description: 'Real-time patient monitoring and predictive health analytics system.',
    tags: ['Vue.js', 'Python', 'Azure'],
    gradient: 'from-green-500 to-teal-600',
    category: 'Healthcare',
    icon: Shield,
    stats: { patients: '10K+', accuracy: '98%', efficiency: '+250%' }
  },
  {
    title: 'Financial Trading Automation',
    description: 'Algorithmic trading platform with machine learning risk assessment.',
    tags: ['Angular', 'PyTorch', 'GCP'],
    gradient: 'from-yellow-500 to-orange-600',
    category: 'Finance',
    icon: Cloud,
    stats: { trades: '1M+', accuracy: '92%', profit: '+180%' }
  },
  {
    title: 'Smart Manufacturing IoT',
    description: 'Predictive maintenance and quality control system for manufacturing.',
    tags: ['React', 'Node.js', 'IoT'],
    gradient: 'from-indigo-500 to-blue-600',
    category: 'Manufacturing',
    icon: Database,
    stats: { devices: '5K+', uptime: '99.9%', savings: '+200%' }
  },
  {
    title: 'AI-Powered Learning Platform',
    description: 'Personalized learning experiences with adaptive content delivery.',
    tags: ['Next.js', 'OpenAI', 'MongoDB'],
    gradient: 'from-pink-500 to-rose-600',
    category: 'Education',
    icon: Globe,
    stats: { students: '25K+', completion: '85%', improvement: '+150%' }
  },
  {
    title: 'Virtual Real Estate Platform',
    description: 'Immersive property viewing with AI-powered valuation and recommendations.',
    tags: ['Three.js', 'WebXR', 'ML'],
    gradient: 'from-cyan-500 to-blue-600',
    category: 'Real Estate',
    icon: Code,
    stats: { properties: '15K+', accuracy: '94%', sales: '+220%' }
  }
];

// Tech stack color mapping
const techColors = {
  'React': 'bg-blue-500',
  'Vue.js': 'bg-green-500',
  'Angular': 'bg-red-500',
  'Next.js': 'bg-slate-600',
  'Node.js': 'bg-green-600',
  'Python': 'bg-yellow-500',
  'TensorFlow': 'bg-orange-500',
  'PyTorch': 'bg-red-600',
  'OpenAI': 'bg-purple-500',
  'AWS': 'bg-orange-400',
  'Azure': 'bg-blue-600',
  'GCP': 'bg-blue-500',
  'MongoDB': 'bg-green-600',
  'IoT': 'bg-indigo-500',
  'WebXR': 'bg-purple-600',
  'ML': 'bg-pink-500',
  'Three.js': 'bg-slate-700'
};

export default function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

  useScrollTrigger({
    trigger: sectionRef.current,
    start: 'top 80%',
    onEnter: () => {
      gsap.fromTo(
        titleRef.current,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }
      );
    },
  });

  return (
    <section ref={sectionRef} id="projects" className="min-h-screen py-20 bg-gradient-to-br from-sandstone-50/50 to-muted/50 flex items-center relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={titleRef}
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
        >
          <h2 className="text-4xl font-bold mb-6">
            Our <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Explore our latest projects showcasing cutting-edge AI integration and innovative web development solutions.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              className="group relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-all duration-500"
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ 
                y: -10,
                transition: { duration: 0.25, type: 'spring', stiffness: 400 }
              }}
            >
              {/* Gradient Header */}
              <div className={`h-32 bg-gradient-to-br ${project.gradient} relative overflow-hidden`}>
                {/* Icon that appears on hover */}
                <motion.div
                  className="absolute inset-0 flex items-center justify-center"
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileHover={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.25 }}
                >
                  <project.icon className="w-16 h-16 text-white/80" />
                </motion.div>
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm font-medium">
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold mb-3 text-gray-800 group-hover:text-electric transition-colors duration-150">
                  {project.title}
                </h3>
                
                <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`px-3 py-1 rounded-full text-xs font-medium text-white ${techColors[tag as keyof typeof techColors] || 'bg-gray-500'}`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-2 mb-4">
                  {Object.entries(project.stats).map(([key, value]) => (
                    <div key={key} className="text-center">
                      <div className="text-lg font-bold text-electric">{value}</div>
                      <div className="text-xs text-gray-500 capitalize">{key}</div>
                    </div>
                  ))}
                </div>

                {/* View Project Button */}
                <motion.button
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-electric/10 text-electric rounded-xl font-medium hover:bg-electric hover:text-white transition-all duration-150 group/btn"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span>View Project</span>
                  <motion.div
                    className="flex items-center gap-1"
                    initial={{ x: 0 }}
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.15 }}
                  >
                    <ExternalLink className="w-4 h-4" />
                  </motion.div>
                </motion.button>
              </div>

              {/* Hover Glow Effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-electric/5 to-transparent rounded-2xl"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.15 }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
