import { useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { Linkedin, Github, Twitter, Globe, Plus } from 'lucide-react';
import { useScrollTrigger } from '@/hooks/use-scroll-trigger';
import MagneticButton from '@/components/ui/magnetic-button';

const teamMembers = [
  {
    name: 'Alex Chen',
    role: 'AI Engineering Lead',
    bio: 'PhD in Machine Learning with 8+ years of experience in neural network architecture and deep learning systems.',
    avatar: 'AC',
    social: [
      { icon: Linkedin, href: '#' },
      { icon: Github, href: '#' },
      { icon: Twitter, href: '#' }
    ]
  },
  {
    name: 'Sarah Rodriguez',
    role: 'Full-Stack Developer',
    bio: 'Expert in React, Node.js, and cloud architecture with a passion for creating scalable web applications.',
    avatar: 'SR',
    social: [
      { icon: Linkedin, href: '#' },
      { icon: Github, href: '#' },
      { icon: Globe, href: '#' }
    ]
  },
  {
    name: 'Marcus Johnson',
    role: 'Data Scientist',
    bio: 'Specializes in predictive modeling and statistical analysis with extensive experience in Python and R.',
    avatar: 'MJ',
    social: [
      { icon: Linkedin, href: '#' },
      { icon: Github, href: '#' },
      { icon: Globe, href: '#' }
    ]
  },
  {
    name: 'Emma Thompson',
    role: 'UX Designer',
    bio: 'Creates intuitive user experiences with a focus on accessibility and human-centered design principles.',
    avatar: 'ET',
    social: [
      { icon: Linkedin, href: '#' },
      { icon: Globe, href: '#' },
      { icon: Twitter, href: '#' }
    ]
  },
  {
    name: 'David Kumar',
    role: 'DevOps Engineer',
    bio: 'Ensures seamless deployment and scaling with expertise in Kubernetes, Docker, and cloud infrastructure.',
    avatar: 'DK',
    social: [
      { icon: Linkedin, href: '#' },
      { icon: Github, href: '#' },
      { icon: Globe, href: '#' }
    ]
  }
];

export default function TeamSection() {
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
        { opacity: 0, y: 50, rotateY: 15 },
        { 
          opacity: 1, 
          y: 0, 
          rotateY: 0,
          duration: 0.8, 
          stagger: 0.15, 
          ease: 'power3.out',
          delay: 0.3
        }
      );
    },
  });

  return (
    <section ref={sectionRef} id="team" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={titleRef}
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
        >
          <h2 className="text-4xl font-bold mb-6">
            Meet Our <span className="gradient-text">Expert Team</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Our diverse team of AI specialists, full-stack developers, and data scientists brings decades of combined experience
            to every project.
          </p>
        </motion.div>

        <div ref={cardsRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.name}
              className="group holographic-card rounded-2xl p-8 text-center"
              whileHover={{ 
                scale: 1.05,
                rotateY: 5,
                rotateX: 5
              }}
              style={{ transformPerspective: 1000 }}
            >
              {/* Avatar */}
              <div className="relative mb-6">
                <div className="w-32 h-32 rounded-full mx-auto bg-gradient-to-br from-electric/20 to-sandstone-300/20 flex items-center justify-center text-3xl font-bold gradient-text shadow-lg group-hover:shadow-xl transition-shadow">
                  {member.avatar}
                </div>
                <motion.div
                  className="absolute inset-0 rounded-full bg-gradient-to-br from-electric/10 to-transparent"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </div>

              <h3 className="text-xl font-semibold mb-2">{member.name}</h3>
              <p className="text-electric font-medium mb-4">{member.role}</p>
              <p className="text-muted-foreground text-sm mb-6">{member.bio}</p>

              {/* Social Links */}
              <div className="flex justify-center space-x-4">
                {member.social.map((social, socialIndex) => (
                  <motion.a
                    key={socialIndex}
                    href={social.href}
                    className="text-muted-foreground hover:text-electric transition-colors"
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <social.icon size={20} />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          ))}

          {/* Hiring Card */}
          <motion.div
            className="group holographic-card rounded-2xl p-8 text-center border-2 border-dashed border-electric/30"
            whileHover={{ scale: 1.05 }}
          >
            <div className="w-32 h-32 rounded-full mx-auto mb-6 bg-gradient-to-br from-electric/10 to-electric/20 flex items-center justify-center">
              <Plus className="w-12 h-12 text-electric" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Join Our Team</h3>
            <p className="text-electric font-medium mb-4">We're Hiring!</p>
            <p className="text-muted-foreground text-sm mb-6">
              Looking for passionate developers and AI enthusiasts to join our growing team.
            </p>
            <MagneticButton variant="primary" size="sm">
              View Openings
            </MagneticButton>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
