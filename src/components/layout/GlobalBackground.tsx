import React, { useEffect, useState } from 'react';

export const GlobalBackground: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    handleResize();
    window.addEventListener('resize', handleResize);

    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div className="fixed inset-0 w-full h-full pointer-events-none overflow-hidden z-0 bg-[#000000]">
      
      {/* Huge blurred floating gradient orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-[#89AACC]/5 blur-[120px] animate-pulse" style={{ animationDuration: '8s' }} />
      <div className="absolute bottom-[10%] right-[-10%] w-[600px] h-[600px] rounded-full bg-[#4E85BF]/3 blur-[140px] animate-pulse" style={{ animationDuration: '12s' }} />
      
      {/* Noise Overlay Grid */}
      <div className="absolute inset-0 bg-[#09090b] opacity-98 mix-blend-normal pointer-events-none" />

      {/* Grid Pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f2937_1px,transparent_1px),linear-gradient(to_bottom,#1f2937_1px,transparent_1px)] bg-[size:5rem_5rem] opacity-[0.07] pointer-events-none" />

      {/* Mouse Radial Light Highlight */}
      {!isMobile && (
        <div
          className="absolute rounded-full opacity-[0.25] blur-[100px] transition-all duration-300 pointer-events-none"
          style={{
            width: '350px',
            height: '350px',
            background: 'radial-gradient(circle, rgba(137, 170, 204, 0.1) 0%, rgba(78, 133, 191, 0.02) 70%, transparent 100%)',
            left: `${mousePos.x}px`,
            top: `${mousePos.y}px`,
            transform: 'translate(-50%, -50%)',
          }}
        />
      )}

      {/* Drifting particles */}
      <div className="absolute inset-0 opacity-[0.15]">
        <div className="absolute top-[30%] left-[25%] w-1.5 h-1.5 bg-[#89AACC] rounded-full animate-ping" style={{ animationDuration: '5s' }} />
        <div className="absolute bottom-[30%] right-[30%] w-1 h-1 bg-[#4E85BF] rounded-full animate-ping" style={{ animationDuration: '7s' }} />
      </div>

    </div>
  );
};
export default GlobalBackground;
