import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { Network, Activity, Shield, TrendingUp } from 'lucide-react';
import { useScrollTrigger } from '@/hooks/use-scroll-trigger';
import AnimatedCounter from '@/components/ui/animated-counter';

const features = [
  {
    icon: Network,
    title: 'Neural Network Architecture',
    description: 'Custom-designed neural networks with real-time inference and adaptive learning for your specific use cases.'
  },
  {
    icon: Activity,
    title: 'Real-time Data Processing',
    description: 'Process massive data streams with distributed computing for low latency and high throughput applications.'
  },
  {
    icon: Shield,
    title: 'Secure AI Deployment',
    description: 'Enterprise-grade security with encrypted pipelines, model protection, and industry compliance standards.'
  },
  {
    icon: TrendingUp,
    title: 'Predictive Analytics',
    description: 'Advanced forecasting and trend analysis powered by ML for confident, data-driven decisions.'
  }
];

export default function AIShowcaseSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const demoRef = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  useScrollTrigger({
    trigger: sectionRef.current,
    start: 'top 80%',
    onEnter: () => {
      setIsProcessing(true);
      
      gsap.fromTo(
        demoRef.current,
        { opacity: 0, x: -50 },
        { opacity: 1, x: 0, duration: 1, ease: 'power3.out' }
      );
      
      gsap.fromTo(
        featuresRef.current?.children || [],
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.2, delay: 0.3 }
      );
    },
  });

  return (
    <section ref={sectionRef} id="ai-integration" className="min-h-screen py-8 sm:py-12 md:py-16 lg:py-20 bg-gradient-to-br from-muted/50 to-sandstone-50/50 flex items-center relative z-10">
      <div className="w-full max-w-md sm:max-w-2xl md:max-w-4xl lg:max-w-7xl mx-auto px-6 sm:px-8 md:px-10 lg:px-12">
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6 leading-tight break-words hyphens-auto">
            <span className="gradient-text">AI Integration</span> Capabilities
          </h2>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-muted-foreground max-w-xs sm:max-w-2xl md:max-w-3xl mx-auto leading-relaxed break-words hyphens-auto">
            Discover how our AI integration solutions transform business processes and drive innovation across industries.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12 lg:gap-16 items-start lg:items-center">
          {/* Interactive Demo */}
          <motion.div ref={demoRef} initial={{ opacity: 0, x: -50 }}>
            <div className="glass-card p-4 sm:p-6 md:p-8 relative overflow-hidden">
              <h3 className="text-lg sm:text-xl md:text-2xl font-semibold mb-4 sm:mb-6 leading-tight break-words hyphens-auto">Live AI Processing Demo</h3>
              
              {/* AI Visualization Demo */}
              <div className="relative h-40 sm:h-48 md:h-56 lg:h-64 bg-gray-900 rounded-xl overflow-hidden mb-4 sm:mb-6">
                <div className="absolute inset-0 flex items-center justify-center p-3">
                  <div className="text-electric font-mono text-xs sm:text-sm md:text-base text-center leading-relaxed">
                    <motion.div
                      animate={{ opacity: [0.7, 1, 0.7] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      Processing data stream...<br />
                      Neural network: ACTIVE<br />
                      Confidence: <AnimatedCounter value={94.7} suffix="%" duration={1000} /><br />
                      Latency: <AnimatedCounter value={23} suffix="ms" duration={800} />
                    </motion.div>
                  </div>
                </div>
              </div>
              
              {/* Real-time metrics */}
              <div className="grid grid-cols-3 gap-4 sm:gap-6">
                <div className="text-center">
                  <div className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold gradient-text">
                    <AnimatedCounter value={847} duration={1500} />
                  </div>
                  <div className="text-xs sm:text-sm text-muted-foreground break-words hyphens-auto">Requests/sec</div>
                </div>
                <div className="text-center">
                  <div className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold gradient-text">
                    <AnimatedCounter value={12} suffix="ms" duration={1200} />
                  </div>
                  <div className="text-xs sm:text-sm text-muted-foreground break-words hyphens-auto">Avg Response</div>
                </div>
                <div className="text-center">
                  <div className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold gradient-text">
                    <AnimatedCounter value={99.2} suffix="%" duration={1800} />
                  </div>
                  <div className="text-xs sm:text-sm text-muted-foreground break-words hyphens-auto">Accuracy</div>
                </div>
              </div>

              {/* Processing indicator */}
              <div className="absolute top-4 right-4">
                <motion.div
                  className="w-2 h-2 sm:w-3 sm:h-3 bg-green-400 rounded-full"
                  animate={isProcessing ? { 
                    scale: [1, 1.3, 1],
                    opacity: [0.7, 1, 0.7] 
                  } : {}}
                  transition={{ duration: 1, repeat: Infinity }}
                />
              </div>
            </div>
          </motion.div>

          {/* Features List */}
          <motion.div ref={featuresRef} initial={{ opacity: 0, x: 50 }}>
            <div className="space-y-4 sm:space-y-6 md:space-y-8">
              {features.map((feature, index) => (
                <div key={feature.title} className="flex flex-col sm:flex-row items-start sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 group">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-electric/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-5 h-5 sm:w-6 sm:h-6 text-electric" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-sm sm:text-base md:text-lg mb-2 sm:mb-3 leading-tight break-words hyphens-auto">{feature.title}</h4>
                    <p className="text-xs sm:text-sm md:text-base text-muted-foreground leading-relaxed break-words hyphens-auto">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
