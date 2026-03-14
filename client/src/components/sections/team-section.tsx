import { useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { Linkedin, Github, Twitter, Globe, Plus } from 'lucide-react';
import { useScrollTrigger } from '@/hooks/use-scroll-trigger';
import MagneticButton from '@/components/ui/magnetic-button';

const teamMembers = [
  {
    name: "Gangeswara",
    role: "AI Research Lead",
    bio: "Pioneering AI solutions with 8+ years in machine learning and neural networks.",
    avatar: "G", // Use 'G' as the profile pic
    skills: ["TensorFlow", "PyTorch", "Python", "ML", "Deep Learning"],
    social: [
      { icon: Linkedin, href: "https://linkedin.com/in/sarahchen" },
      { icon: Github, href: "https://github.com/sarahchen" }
    ]
  },
  {
    name: "Monish Narain",
    role: "Full-Stack Architect",
    bio: "Building scalable web applications with cutting-edge technologies and best practices.",
    avatar: "M", // Use 'M' as the profile pic
    skills: ["React", "Node.js", "TypeScript", "AWS", "MongoDB"],
    social: [
      { icon: Linkedin, href: "https://linkedin.com/in/marcusrodriguez" },
      { icon: Github, href: "https://github.com/marcusrodriguez" }
    ]
  },
  {
    name: "Elena Petrov",
    role: "UX/UI Designer",
    bio: "Creating intuitive user experiences that bridge the gap between AI and human interaction.",
    avatar: "/avatars/elena.jpg",
    skills: ["Figma", "Adobe XD", "Prototyping", "User Research", "Design Systems"],
    social: [
      { icon: Linkedin, href: "https://linkedin.com/in/elenapetrov" },
      { icon: Twitter, href: "https://twitter.com/elenapetrov" }
    ]
  },
  {
    name: "David Kim",
    role: "DevOps Engineer",
    bio: "Ensuring seamless deployment and infrastructure management for AI-powered applications.",
    avatar: "/avatars/david.jpg",
    skills: ["Docker", "Kubernetes", "AWS", "CI/CD", "Monitoring"],
    social: [
      { icon: Linkedin, href: "https://linkedin.com/in/davidkim" },
      { icon: Github, href: "https://github.com/davidkim" }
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
    <section ref={sectionRef} id="team" className="min-h-screen py-20 bg-background flex items-center relative z-10">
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

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.name}
              className="glass-card p-8 text-center relative overflow-hidden group"
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ 
                y: -10,
                scale: 1.02,
                transition: { duration: 0.3, type: 'spring', stiffness: 300 }
              }}
            >
              {/* Avatar */}
              <motion.div
                className="w-24 h-24 bg-gradient-to-br from-electric to-blue-500 rounded-full flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold"
                whileHover={{
                  scale: 1.1,
                  rotate: 5,
                  transition: { duration: 0.3 }
                }}
              >
                {member.name.split(' ').map(n => n[0]).join('')}
              </motion.div>

              {/* Member Info */}
              <motion.div
                whileHover={{ 
                  y: -5,
                  transition: { duration: 0.3 }
                }}
              >
                <h3 className="text-xl font-semibold mb-2">{member.name}</h3>
                <p className="text-electric font-medium mb-3">{member.role}</p>
                <p className="text-muted-foreground text-sm mb-4">{member.bio}</p>

                {/* Skills */}
                <div className="flex flex-wrap justify-center gap-2">
                  {member.skills.map((skill, skillIndex) => (
                    <motion.span
                      key={skill}
                      className="px-3 py-1 bg-electric/10 text-electric text-xs rounded-full"
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.2 + skillIndex * 0.1 }}
                      viewport={{ once: true }}
                      whileHover={{
                        scale: 1.1,
                        backgroundColor: 'hsl(186, 100%, 20%)',
                        transition: { duration: 0.2 }
                      }}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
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
