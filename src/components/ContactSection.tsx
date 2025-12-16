import { motion } from 'framer-motion';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Send, Mail, Phone, MapPin } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const ContactSection = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Workflow Triggered! 🚀",
        description: "We'll be in touch within 24 hours.",
      });
    }, 1500);
  };

  return (
    <section id="contact" className="py-32 relative">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left - Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to{' '}
              <span className="gradient-text">Ignite?</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
              Stop trading time for growth. Let's build intelligent workflows that 
              automate your business and free you to focus on what matters most.
            </p>

            <div className="space-y-6">
              {[
                { icon: Mail, label: 'hello@ignitedigital.agency' },
                { icon: Phone, label: '+1 (555) 123-4567' },
                { icon: MapPin, label: 'San Francisco, CA' },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-ignite-orange/10 flex items-center justify-center">
                    <item.icon className="w-5 h-5 text-ignite-orange" />
                  </div>
                  <span className="text-muted-foreground">{item.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right - Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <form onSubmit={handleSubmit} className="glass-card p-8 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Name</label>
                  <Input 
                    placeholder="John Doe" 
                    className="bg-white/5 border-white/10 focus:border-ignite-orange/50"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Email</label>
                  <Input 
                    type="email" 
                    placeholder="john@company.com" 
                    className="bg-white/5 border-white/10 focus:border-ignite-orange/50"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Company</label>
                <Input 
                  placeholder="Your Company" 
                  className="bg-white/5 border-white/10 focus:border-ignite-orange/50"
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">
                  What do you want to automate?
                </label>
                <Textarea 
                  placeholder="Tell us about your workflow challenges..."
                  rows={4}
                  className="bg-white/5 border-white/10 focus:border-ignite-orange/50 resize-none"
                />
              </div>

              <Button 
                type="submit" 
                variant="ignite" 
                size="lg" 
                className="w-full group"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                    />
                    Processing...
                  </>
                ) : (
                  <>
                    Trigger Workflow
                    <Send className="ml-2 w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </>
                )}
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
