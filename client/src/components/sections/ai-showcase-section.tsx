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
    description: 'Custom-designed neural networks optimized for your specific use cases, with real-time inference and adaptive learning capabilities.'
  },
  {
    icon: Activity,
    title: 'Real-time Data Processing',
    description: 'Process massive data streams in real-time with distributed computing, ensuring low latency and high throughput for critical applications.'
  },
  {
    icon: Shield,
    title: 'Secure AI Deployment',
    description: 'Enterprise-grade security with encrypted data pipelines, model protection, and compliance with industry standards and regulations.'
  },
  {
    icon: TrendingUp,
    title: 'Predictive Analytics',
    description: 'Advanced forecasting and trend analysis powered by machine learning, helping you make data-driven decisions with confidence.'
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
    <section ref={sectionRef} id="ai-integration" className="py-20 bg-gradient-to-br from-muted/50 to-sandstone-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-6">
            <span className="gradient-text">AI Integration</span> Capabilities
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Discover how our AI integration solutions transform business processes and drive innovation across industries.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Interactive Demo */}
          <motion.div ref={demoRef} initial={{ opacity: 0, x: -50 }}>
            <div className="glass-card p-8 relative overflow-hidden">
              <h3 className="text-2xl font-semibold mb-6">Live AI Processing Demo</h3>
              
              {/* AI Visualization Demo */}
              <div className="relative h-64 bg-gray-900 rounded-xl overflow-hidden mb-6">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-electric font-mono text-sm text-center">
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
                
                {/* Animated data points */}
                {[...Array(4)].map((_, i) => (
                  <motion.div
                    key={i}
                    className={`absolute w-2 h-2 rounded-full ${
                      ['bg-electric', 'bg-green-400', 'bg-yellow-400', 'bg-purple-400'][i]
                    }`}
                    style={{
                      top: `${20 + i * 20}%`,
                      left: `${10 + i * 20}%`,
                    }}
                    animate={{
                      scale: [1, 1.5, 1],
                      opacity: [0.7, 1, 0.7],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: i * 0.5,
                    }}
                  />
                ))}
              </div>
              
              {/* Real-time metrics */}
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold gradient-text">
                    <AnimatedCounter value={847} duration={1500} />
                  </div>
                  <div className="text-sm text-muted-foreground">Requests/sec</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold gradient-text">
                    <AnimatedCounter value={12} suffix="ms" duration={1200} />
                  </div>
                  <div className="text-sm text-muted-foreground">Avg Response</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold gradient-text">
                    <AnimatedCounter value={99.2} suffix="%" duration={1800} />
                  </div>
                  <div className="text-sm text-muted-foreground">Accuracy</div>
                </div>
              </div>

              {/* Processing indicator */}
              <div className="absolute top-4 right-4">
                <motion.div
                  className="w-3 h-3 bg-green-400 rounded-full"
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
          <div ref={featuresRef} className="space-y-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                className="flex items-start space-x-4"
                initial={{ opacity: 0, y: 30 }}
              >
                <div className="w-12 h-12 bg-electric/10 rounded-xl flex items-center justify-center flex-shrink-0 mt-1">
                  <feature.icon className="w-6 h-6 text-electric" />
                </div>
                <div>
                  <h4 className="text-xl font-semibold mb-2">{feature.title}</h4>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
