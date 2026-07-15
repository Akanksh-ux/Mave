import React, { useEffect, useState, useRef } from 'react';
import { gsap } from 'gsap';

export const CustomCursor: React.FC = () => {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [hoverType, setHoverType] = useState<'none' | 'button' | 'card'>('none');

  useEffect(() => {
    // Check mobile screen width
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (isMobile) return;

    const ring = ringRef.current;
    const dot = dotRef.current;

    if (!ring || !dot) return;

    // GSAP coordinates quickTo trackers for smooth interpolation
    const xRingTo = gsap.quickTo(ring, 'x', { duration: 0.25, ease: 'power3.out' });
    const yRingTo = gsap.quickTo(ring, 'y', { duration: 0.25, ease: 'power3.out' });

    const xDotTo = gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'power3.out' });
    const yDotTo = gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'power3.out' });

    const handleMouseMove = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      
      // Determine hover states
      if (target) {
        const isInteractive = target.closest('button') || target.closest('a') || target.tagName === 'BUTTON' || target.tagName === 'A' || target.closest('.cursor-pointer');
        const isCard = target.closest('.bg-surface') || target.closest('.p-5') || target.closest('.p-6');

        if (isInteractive) {
          setHoverType('button');
        } else if (isCard) {
          setHoverType('card');
        } else {
          setHoverType('none');
        }
      }

      xRingTo(e.clientX);
      yRingTo(e.clientY);
      xDotTo(e.clientX);
      yDotTo(e.clientY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [isMobile]);

  if (isMobile) return null;

  return (
    <>
      {/* Outer Ring */}
      <div
        ref={ringRef}
        className={`
          fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none z-50 transition-all duration-300
          ${hoverType === 'button'
            ? 'w-10 h-10 border border-sky-400 bg-sky-400/5 scale-110 shadow-[0_0_12px_rgba(56,189,248,0.2)]'
            : hoverType === 'card'
            ? 'w-8 h-8 border border-[#89AACC]/40 bg-sky-300/5 shadow-[0_0_10px_rgba(137,170,204,0.15)]'
            : 'w-6 h-6 border border-neutral-600 bg-transparent'
          }
        `}
      />
      
      {/* Inner Dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-white pointer-events-none z-50"
      />
    </>
  );
};
export default CustomCursor;
