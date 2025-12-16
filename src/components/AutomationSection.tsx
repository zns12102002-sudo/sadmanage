import { motion } from 'framer-motion';
import { Cpu, Check, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import NodeVisualization from './NodeVisualization';

const features = [
  'Eliminate repetitive tasks',
  'Scale operations without hiring',
  'Zero-error data handling',
  'Auto-respond to leads instantly',
  'Sync data across all platforms',
  'AI-powered decision making',
];

const AutomationSection = () => {
  return (
    <section id="automation" className="py-32 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/50 to-background" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-6">
              <Cpu className="w-4 h-4 text-ignite-orange" />
              <span className="text-sm font-medium text-muted-foreground">
                The Specialist
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Advanced Automation with{' '}
              <span className="gradient-text">n8n</span>
            </h2>

            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Why work hard when your workflows can work for you? We build intelligent 
              automation systems that connect your apps, sync your data, and scale your 
              operations—all without writing a single line of code.
            </p>

            {/* Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-3"
                >
                  <div className="w-6 h-6 rounded-full bg-ignite-orange/20 flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-ignite-orange" />
                  </div>
                  <span className="text-sm text-foreground">{feature}</span>
                </motion.div>
              ))}
            </div>

            <Button variant="ignite" size="xl" className="group">
              Build My Workflow
              <Zap className="ml-2 w-5 h-5 group-hover:rotate-12 transition-transform" />
            </Button>
          </motion.div>

          {/* Right - Node Visualization */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="glass-card p-6 md:p-10">
              <NodeVisualization />
            </div>
            
            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              viewport={{ once: true }}
              className="absolute -bottom-6 -left-6 glass-card px-4 py-3 glow-orange"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-ignite-orange/20 flex items-center justify-center">
                  <Zap className="w-5 h-5 text-ignite-orange" />
                </div>
                <div>
                  <div className="text-sm font-semibold">Always Running</div>
                  <div className="text-xs text-muted-foreground">24/7 Automation</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AutomationSection;
