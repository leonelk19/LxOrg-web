import React from 'react';
import Link from 'next/link';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'dark' | 'secondary' | 'outline' | 'ghost';
  href?: string;
  children: React.ReactNode;
  className?: string;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  href,
  children,
  className = '',
  ...props
}) => {
  const baseStyles = "inline-flex items-center justify-center font-semibold text-sm transition-all duration-200 rounded-lg px-5 py-2.5 shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/40";

  const variants = {
    primary: "bg-primary text-white hover:bg-primaryHover shadow-[0_4px_14px_rgba(22,163,74,0.3)] hover:shadow-[0_6px_20px_rgba(22,163,74,0.4)]",
    dark: "bg-accent text-white hover:bg-black shadow-[0_4px_14px_rgba(5,46,22,0.2)]",
    secondary: "bg-secondaryBg text-accent border border-cardBorder hover:bg-white hover:border-primary",
    outline: "border border-gray-300 text-foreground hover:border-primary hover:bg-secondaryBg",
    ghost: "text-muted hover:text-accent hover:bg-secondaryBg"
  };

  const combinedClasses = `${baseStyles} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={combinedClasses}>
        {children}
      </Link>
    );
  }

  return (
    <button className={combinedClasses} {...props}>
      {children}
    </button>
  );
};
