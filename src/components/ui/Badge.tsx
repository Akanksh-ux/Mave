import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'accent' | 'danger' | 'success';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'secondary',
  className = '',
}) => {
  const baseStyles = 'inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold uppercase tracking-wider select-none';
  
  const variants = {
    primary: 'bg-neutral-800 text-neutral-200 border border-neutral-700',
    secondary: 'bg-neutral-900 text-neutral-400 border border-neutral-800/80',
    accent: 'bg-sky-950/40 text-sky-300 border border-sky-900/50',
    danger: 'bg-rose-950/40 text-rose-300 border border-rose-900/50',
    success: 'bg-emerald-950/40 text-emerald-300 border border-emerald-900/50',
  };

  return (
    <span className={`${baseStyles} ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
};
