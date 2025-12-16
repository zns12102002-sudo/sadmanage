import { motion } from 'framer-motion';
import { Megaphone, Rocket, Workflow, ArrowRight, Sparkles, Target, Cpu } from 'lucide-react';
import { Button } from '@/components/ui/button';

const services = [
  {
    icon: Megaphone,
    title: 'Facebook Ad Campaigns',
    description: 'Scale your ROI with data-driven campaigns that convert. We optimize every dollar for maximum impact.',
    features: ['Advanced targeting', 'A/B testing', 'Real-time optimization'],
    gradient: 'from-blue-500/20 to-purple-500/20',
    iconColor: '#1877F2',
    span: 'col-span-1 md:col-span-2',
  },
  {
    icon: Rocket,
    title: 'Full-Stack Marketing',
    description: 'End-to-end brand growth strategy that positions you as an industry leader.',
    features: ['Brand strategy', 'Content creation', 'Multi-channel reach'],
    gradient: 'from-ignite-orange/20 to-ignite-red/20',
    iconColor: '#FF6B35',
    span: 'col-span-1',
  },
  {
    icon: Workflow,
    title: 'n8n Automation',
    description: 'Why work hard when your workflows can work for you? Custom automation that never sleeps.',
    features: ['Custom workflows', 'API integrations', 'AI-powered agents'],
    gradient: 'from-ignite-yellow/20 to-ignite-orange/20',
    iconColor: '#FFB347',
    isHighlighted: true,
    span: 'col-span-1 md:col-span-2',
  },
  {
    icon: Target,
    title: 'Lead Generation',
    description: 'Turn strangers into customers with automated funnels that capture and nurture leads 24/7.',
    features: ['Landing pages', 'Email sequences', 'CRM integration'],
    gradient: 'from-green-500/20 to-emerald-500/20',
    iconColor: '#34D399',
    span: 'col-span-1',
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-32 relative">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-6">
            <Sparkles className="w-4 h-4 text-ignite-orange" />
            <span className="text-sm font-medium text-muted-foreground">Our Services</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Everything You Need to{' '}
            <span className="gradient-text">Scale</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            From traffic to automation, we've got the tools to transform your business
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className={`${service.span} relative group`}
            >
              <div 
                className={`glass-card h-full p-8 overflow-hidden ${
                  service.isHighlighted ? 'gradient-border' : ''
                }`}
              >
                {/* Background gradient */}
                <div 
                  className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                />

                {/* Glow effect for highlighted card */}
                {service.isHighlighted && (
                  <div className="absolute -inset-px bg-gradient-ignite rounded-2xl opacity-20 blur-xl group-hover:opacity-30 transition-opacity" />
                )}

                <div className="relative z-10">
                  {/* Icon */}
                  <div 
                    className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110"
                    style={{ backgroundColor: `${service.iconColor}20` }}
                  >
                    <service.icon className="w-7 h-7" style={{ color: service.iconColor }} />
                  </div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                  <p className="text-muted-foreground mb-6">{service.description}</p>

                  {/* Features */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {service.features.map((feature, fIndex) => (
                      <span 
                        key={fIndex}
                        className="px-3 py-1 text-xs font-medium rounded-full bg-white/5 text-muted-foreground"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  {/* CTA */}
                  <Button 
                    variant="ghost" 
                    className="group/btn p-0 h-auto text-foreground hover:text-ignite-orange hover:bg-transparent"
                  >
                    Learn more
                    <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
