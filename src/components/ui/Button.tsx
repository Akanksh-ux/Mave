import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline' | 'accent';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 outline-none select-none cursor-pointer active:scale-95 disabled:opacity-50 disabled:pointer-events-none';
  
  const variants = {
    primary: 'bg-white text-black hover:bg-neutral-200 shadow-md',
    secondary: 'bg-neutral-800 text-neutral-200 border border-neutral-700 hover:bg-neutral-700 hover:text-white',
    ghost: 'text-neutral-400 hover:text-white hover:bg-neutral-800/50',
    outline: 'border border-neutral-800 text-neutral-300 hover:border-neutral-600 hover:bg-neutral-900',
    accent: 'text-white shadow-lg bg-gradient-to-r from-[#89AACC] to-[#4E85BF] hover:opacity-90 transition-opacity',
  };

  const sizes = {
    sm: 'text-xs px-3 py-1.5 gap-1.5',
    md: 'text-sm px-4 py-2 gap-2',
    lg: 'text-base px-5 py-2.5 gap-2.5',
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
