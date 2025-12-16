import { motion } from 'framer-motion';
import { Facebook, Sheet, Mail, Database, Bot, Send } from 'lucide-react';

const nodes = [
  { id: 1, icon: Facebook, label: 'Facebook Ads', x: 10, y: 30, color: '#1877F2' },
  { id: 2, icon: Mail, label: 'Email', x: 10, y: 70, color: '#EA4335' },
  { id: 3, icon: Bot, label: 'AI Agent', x: 50, y: 50, color: '#FF6B35' },
  { id: 4, icon: Sheet, label: 'Google Sheets', x: 90, y: 30, color: '#34A853' },
  { id: 5, icon: Database, label: 'CRM', x: 90, y: 70, color: '#8B5CF6' },
];

const connections = [
  { from: 1, to: 3 },
  { from: 2, to: 3 },
  { from: 3, to: 4 },
  { from: 3, to: 5 },
];

const NodeVisualization = () => {
  const getNodePosition = (id: number) => {
    const node = nodes.find(n => n.id === id);
    return node ? { x: node.x, y: node.y } : { x: 0, y: 0 };
  };

  return (
    <div className="relative w-full h-[400px] md:h-[500px]">
      {/* Connection Lines */}
      <svg className="absolute inset-0 w-full h-full">
        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FF6B35" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#FF6B35" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#FF6B35" stopOpacity="0.2" />
          </linearGradient>
          <filter id="lineGlow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        {connections.map((conn, index) => {
          const from = getNodePosition(conn.from);
          const to = getNodePosition(conn.to);
          return (
            <motion.line
              key={index}
              x1={`${from.x}%`}
              y1={`${from.y}%`}
              x2={`${to.x}%`}
              y2={`${to.y}%`}
              stroke="url(#lineGradient)"
              strokeWidth="2"
              filter="url(#lineGlow)"
              className="node-line"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1, delay: index * 0.2 }}
              viewport={{ once: true }}
            />
          );
        })}
        
        {/* Data flow dots */}
        {connections.map((conn, index) => {
          const from = getNodePosition(conn.from);
          const to = getNodePosition(conn.to);
          return (
            <motion.circle
              key={`dot-${index}`}
              r="4"
              fill="#FF6B35"
              filter="url(#lineGlow)"
              initial={{ cx: `${from.x}%`, cy: `${from.y}%` }}
              animate={{
                cx: [`${from.x}%`, `${to.x}%`],
                cy: [`${from.y}%`, `${to.y}%`],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: index * 0.5,
                ease: 'linear',
              }}
            />
          );
        })}
      </svg>

      {/* Nodes */}
      {nodes.map((node, index) => (
        <motion.div
          key={node.id}
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          viewport={{ once: true }}
          className="absolute transform -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${node.x}%`, top: `${node.y}%` }}
        >
          <motion.div
            whileHover={{ scale: 1.1 }}
            className="glass-card p-4 cursor-pointer group"
            style={{
              boxShadow: `0 0 30px ${node.color}20`,
            }}
          >
            <div 
              className="w-12 h-12 rounded-xl flex items-center justify-center mb-2"
              style={{ backgroundColor: `${node.color}20` }}
            >
              <node.icon 
                className="w-6 h-6 transition-transform group-hover:scale-110" 
                style={{ color: node.color }} 
              />
            </div>
            <span className="text-xs font-medium text-muted-foreground whitespace-nowrap">
              {node.label}
            </span>
          </motion.div>
        </motion.div>
      ))}

      {/* Center glow effect */}
      <div 
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full blur-3xl opacity-30"
        style={{ background: 'radial-gradient(circle, #FF6B35 0%, transparent 70%)' }}
      />
    </div>
  );
};

export default NodeVisualization;
