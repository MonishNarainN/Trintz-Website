import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Mail, Phone, MapPin, Linkedin, Twitter, Github, Facebook } from 'lucide-react';
import emailjs from '@emailjs/browser';

// Form validation schema
const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email'),
  subject: z.string().min(5, 'Subject must be at least 5 characters'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type ContactFormData = z.infer<typeof contactSchema>;

// Contact information
const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: 'hello@trintz.com'
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+1 (555) 123-4567'
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'San Francisco, CA'
  }
];

// EmailJS configuration only

export default function ContactSection() {
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema)
  });



  const sendEmailViaEmailJS = async (data: ContactFormData) => {
    try {
      // EmailJS configuration
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'your_service_id';
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'your_template_id';
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'your_public_key';

      // Send email using EmailJS
      const result = await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: data.name,
          from_email: data.email,
          subject: data.subject,
          message: data.message,
          to_name: 'TRINTZ Team'
        },
        publicKey
      );

      if (result.status === 200) {
        return { success: true, message: 'Email sent successfully via EmailJS' };
      } else {
        return { success: false, message: 'Failed to send email via EmailJS' };
      }
    } catch (error) {
      console.error('EmailJS error:', error);
      return { success: false, message: 'Failed to send email via EmailJS' };
    }
  };

  const onSubmit = async (data: ContactFormData) => {
    try {
      // Use EmailJS only
      const result = await sendEmailViaEmailJS(data);

      if (result.success) {
        toast({
          title: "Success!",
          description: result.message,
        });
        reset();
      } else {
        toast({
          title: "Error",
          description: result.message,
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error('Email sending error:', error);
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <section id="contact" className="min-h-screen py-20 bg-gradient-to-br from-sandstone-50/50 to-muted/50 flex items-center relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-6">
            Get in <span className="gradient-text">Touch</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Ready to transform your business with AI? Let's discuss how TRINTZ can help you achieve your goals.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <motion.div
            className="glass-card p-8"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-semibold mb-6">Send us a Message</h3>
            <form ref={formRef} onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Input
                    {...register('name')}
                    placeholder="Your Name"
                    className="w-full"
                  />
                  {errors.name && (
                    <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
                  )}
                </div>
                <div>
                  <Input
                    {...register('email')}
                    type="email"
                    placeholder="Your Email"
                    className="w-full"
                  />
                  {errors.email && (
                    <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                  )}
                </div>
              </div>
              
              <div>
                <Input
                  {...register('subject')}
                  placeholder="Subject"
                  className="w-full"
                />
                {errors.subject && (
                  <p className="text-red-500 text-sm mt-1">{errors.subject.message}</p>
                )}
              </div>
              
              <div>
                <Textarea
                  {...register('message')}
                  placeholder="Your Message"
                  rows={5}
                  className="w-full resize-none"
                />
                {errors.message && (
                  <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>
                )}
              </div>
              
              <Button 
                type="submit" 
                className="w-full" 
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </Button>
            </form>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            viewport={{ once: true }}
          >
            {/* Contact Details */}
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold mb-6">Contact Information</h3>
              {contactInfo.map((info, index) => (
                <motion.div
                  key={info.label}
                  className="flex items-center space-x-4"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                  viewport={{ once: true }}
                >
                  <div className="w-12 h-12 bg-electric/10 rounded-xl flex items-center justify-center">
                    <info.icon className="w-6 h-6 text-electric" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{info.label}</p>
                    <p className="text-muted-foreground">{info.value}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Social Links */}
            <motion.div
              className="glass-card p-8"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-semibold mb-6 text-black">Connect With Us</h3>
              <p className="text-black/70 mb-6">
                Follow us on social media to stay updated with our latest projects and AI innovations.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com/company/trintz-ai', color: 'hover:bg-blue-500/20' },
                  { icon: Twitter, label: 'Twitter', href: 'https://twitter.com/trintz_ai', color: 'hover:bg-sky-400/20' },
                  { icon: Github, label: 'GitHub', href: 'https://github.com/trintz', color: 'hover:bg-gray-600/20' },
                  { icon: Facebook, label: 'Facebook', href: 'https://facebook.com/trintz.ai', color: 'hover:bg-blue-600/20' }
                ].map((social, socialIndex) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full h-12 bg-electric/10 rounded-xl flex items-center justify-center text-black transition-colors ${social.color} group`}
                    whileHover={{ 
                      scale: 1.02,
                      y: -2,
                      transition: { duration: 0.3, type: 'spring', stiffness: 300 }
                    }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <social.icon className="w-5 h-5 mr-3" />
                    <span className="text-sm font-medium">{social.label}</span>
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
