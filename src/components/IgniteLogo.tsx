const IgniteLogo = ({ className = "" }: { className?: string }) => {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <svg
        width="40"
        height="40"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-lg"
      >
        <defs>
          <linearGradient id="flameGradient" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FF4D4D" />
            <stop offset="50%" stopColor="#FF6B35" />
            <stop offset="100%" stopColor="#FFB347" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        <path
          d="M20 4C20 4 12 12 12 20C12 24.4183 15.5817 28 20 28C24.4183 28 28 24.4183 28 20C28 16 24 12 24 12C24 12 26 16 24 20C22 24 20 22 20 20C20 18 22 16 22 14C22 12 20 10 20 10C20 10 18 12 18 16C18 18 20 20 20 22C20 24 18 26 16 24C14 22 14 18 16 14C18 10 20 4 20 4Z"
          fill="url(#flameGradient)"
          filter="url(#glow)"
        />
        <circle
          cx="20"
          cy="32"
          r="5"
          fill="url(#flameGradient)"
          opacity="0.3"
        />
      </svg>
      <span className="text-2xl font-bold tracking-tight">
        <span className="gradient-text">Ignite</span>
      </span>
    </div>
  );
};

export default IgniteLogo;
