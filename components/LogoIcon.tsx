
import React from 'react';

interface LogoIconProps {
  className?: string;
  size?: number;
  color?: string;
}

const LogoIcon: React.FC<LogoIconProps> = ({ className = "", size = 32, color = "#800000" }) => {
  const height = size;
  const width = size * 1.35;

  return (
    <div 
      className={`relative flex items-center justify-center rounded-[2px] overflow-hidden ${className}`}
      style={{ 
        width: width, 
        height: height, 
        backgroundColor: color,
        padding: height * 0.15
      }}
    >
      <svg 
        viewBox="0 0 135 100" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        {/* Modern sharp '4' */}
        <path 
          d="M10 10 V55 H65 M65 10 V90" 
          stroke="white" 
          strokeWidth="18" 
          strokeLinecap="butt" 
          strokeLinejoin="miter" 
        />
        
        {/* Modern sharp 'T' */}
        <path 
          d="M80 15 H125 M102.5 15 V90" 
          stroke="white" 
          strokeWidth="18" 
          strokeLinecap="butt" 
        />
      </svg>
    </div>
  );
};

export default LogoIcon;
