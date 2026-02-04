
import React from 'react';

interface LogoProps {
  className?: string;
  variant?: 'full' | 'icon';
  color?: 'light' | 'dark';
}

const Logo: React.FC<LogoProps> = ({ className = "h-12", variant = 'full', color = 'light' }) => {
  const textColor = color === 'light' ? 'text-white' : 'text-[#0A2540]';
  
  const Icon = () => (
    <svg viewBox="0 0 100 100" className="h-full w-auto inline-block align-middle mr-3" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Institutional Shield */}
      <path d="M50 5L15 20V50C15 72.0914 30.668 91.5455 50 95C69.332 91.5455 85 72.0914 85 50V20L50 5Z" fill={color === 'light' ? '#ffffff' : '#0A2540'} />
      
      {/* Inner Design */}
      <path d="M50 15L25 26V48C25 64.5 37.5 79.5 50 85C62.5 79.5 75 64.5 75 48V26L50 15Z" fill={color === 'light' ? '#0A2540' : '#ffffff'} />
      
      {/* Book / Forge Anvil Hybrid */}
      <path d="M35 45H65L50 65L35 45Z" fill="#2ECC71" />
      <rect x="35" y="40" width="30" height="4" rx="1" fill="#2ECC71" />
      
      {/* Tech Spark / Knowledge Pulse */}
      <circle cx="50" cy="32" r="4" fill="#2ECC71" />
      <path d="M50 25V28M50 36V39M43 32H40M60 32H57" stroke="#2ECC71" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );

  if (variant === 'icon') {
    return <Icon />;
  }

  return (
    <div className={`flex items-center ${className} select-none`}>
      <Icon />
      <div className="flex flex-col">
        <span className={`text-xl md:text-2xl font-black tracking-tight leading-none ${textColor}`}>
          CS Edu<span className="text-[#2ECC71]">Forge</span>
        </span>
        <span className={`text-[7px] md:text-[9px] tracking-[0.35em] font-bold uppercase mt-1 ${color === 'light' ? 'text-gray-300' : 'text-gray-500'}`}>
          Technologies
        </span>
      </div>
    </div>
  );
};

export default Logo;
