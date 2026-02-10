import React from 'react';
import LogoIcon from './LogoIcon';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  light?: boolean;
}

const BrandLogo: React.FC<BrandLogoProps> = ({ size = 'md', className = '', light = false }) => {
  const textSizes = {
    sm: 'text-xl',
    md: 'text-2xl',
    lg: 'text-4xl',
    xl: 'text-6xl md:text-8xl',
  };

  const iconSizes = {
    sm: 20,
    md: 26,
    lg: 42,
    xl: 80,
  };

  const spacing = {
    sm: 'space-x-1.5',
    md: 'space-x-2',
    lg: 'space-x-4',
    xl: 'space-x-6',
  };

  const colorClass = light ? 'text-white' : 'text-[#800000]';

  return (
    <div className={`flex items-center ${spacing[size]} ${className}`}>
      <span className={`${textSizes[size]} font-montserrat font-extrabold tracking-[-0.04em] italic leading-none ${colorClass}`}>
        FARADAY
      </span>
      <LogoIcon size={iconSizes[size]} />
    </div>
  );
};

export default BrandLogo;