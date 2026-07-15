import React, { useRef, useState } from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  glow?: boolean;
  lift?: boolean;
  shimmer?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  glow = true,
  lift = true,
  shimmer = true,
  ...props
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`
        relative overflow-hidden rounded-xl bg-[#111827] border border-neutral-800/80 p-5 text-white transition-all duration-300
        ${lift ? 'hover:translate-y-[-4px] hover:border-neutral-700/80' : ''}
        ${shimmer ? 'glass-shimmer' : ''}
        ${className}
      `}
      style={{
        boxShadow: isHovered && lift ? '0 20px 40px -15px rgba(0, 0, 0, 0.7)' : 'none',
      }}
      {...props}
    >
      {/* Dynamic Cursor Glow Layer */}
      {glow && isHovered && (
        <div
          className="pointer-events-none absolute rounded-full opacity-60 transition-opacity duration-300"
          style={{
            width: '350px',
            height: '350px',
            background: 'radial-gradient(circle, rgba(137, 170, 204, 0.08) 0%, transparent 70%)',
            left: `${coords.x}px`,
            top: `${coords.y}px`,
            transform: 'translate(-50%, -50%)',
            zIndex: 0,
          }}
        />
      )}
      <div className="relative z-10 w-full h-full flex flex-col">
        {children}
      </div>
    </div>
  );
};
