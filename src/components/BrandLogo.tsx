import React from 'react';

interface BrandLogoProps {
  variant?: 'cream' | 'purple' | 'orange';
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ variant = 'cream', className = 'w-[128px] h-[58px]' }) => {
  // Crops the exact panel from the official CampusKey Overseas logo sheet (/assets/aistudio/image_4069713d.png, 1512x490)
  const cropStyles: Record<'cream' | 'purple' | 'orange', React.CSSProperties> = {
    cream: {
      width: '400%',
      height: '276.836%',
      left: '-284.656%',
      top: '-88.136%',
      maxWidth: 'none',
    },
    purple: {
      width: '402.128%',
      height: '280%',
      left: '-14.894%',
      top: '-89.143%',
      maxWidth: 'none',
    },
    orange: {
      width: '402.128%',
      height: '280%',
      left: '-149.468%',
      top: '-89.143%',
      maxWidth: 'none',
    },
  };

  const containerBg =
    variant === 'cream'
      ? 'bg-[#FFF6E8]'
      : variant === 'purple'
        ? 'bg-[#1F0446]'
        : 'bg-[#CB1D03]';

  return (
    <div
      className={`relative overflow-hidden shrink-0 select-none ${containerBg} ${className}`}
    >
      <img
        src="/assets/aistudio/image_4069713d.png"
        alt="CampusKey Overseas"
        referrerPolicy="no-referrer"
        className="absolute pointer-events-none"
        style={cropStyles[variant]}
      />
    </div>
  );
};
