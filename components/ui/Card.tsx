import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  glow?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  glow = false
}) => {
  return (
    <div className={`relative bg-cardBg text-foreground rounded-xl border border-gray-200/80 p-6 shadow-sm transition-all duration-300 hover:border-primary/50 hover:shadow-md ${glow ? 'hover:shadow-[0_8px_30px_rgba(22,163,74,0.12)]' : ''} ${className}`}>
      {glow && (
        <div className="absolute -top-px left-1/4 right-1/4 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
      )}
      {children}
    </div>
  );
};
