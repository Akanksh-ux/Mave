import React from 'react';

interface ProgressProps {
  value: number; // 0 to 100
  className?: string;
}

export const Progress: React.FC<ProgressProps> = ({
  value,
  className = '',
}) => {
  const clampedValue = Math.min(Math.max(value, 0), 100);

  return (
    <div className={`w-full h-2 bg-neutral-900 border border-neutral-800/80 rounded-full overflow-hidden ${className}`}>
      <div
        className="h-full rounded-full transition-all duration-500 ease-out"
        style={{
          width: `${clampedValue}%`,
          background: 'linear-gradient(90deg, #89AACC 0%, #4E85BF 100%)',
        }}
      />
    </div>
  );
};
