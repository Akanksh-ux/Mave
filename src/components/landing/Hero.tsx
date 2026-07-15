import React, { useEffect, useRef, useState } from 'react';
import Hls from 'hls.js';
import { gsap } from 'gsap';
import { DashboardPreview } from './DashboardPreview';
import { NavLink } from 'react-router-dom';

const roles = ['Planner', 'Manager', 'Strategist', 'Executive'];

export const Hero: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [roleIndex, setRoleIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  // Initialize HLS Background Video
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const streamUrl = 'https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8';
    let hls: Hls | null = null;

    if (Hls.isSupported()) {
      hls = new Hls({
        maxMaxBufferLength: 8,
        enableWorker: true,
      });
      hls.loadSource(streamUrl);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        video.play().catch(err => console.log('HLS play blocked', err));
      });
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = streamUrl;
      video.addEventListener('loadedmetadata', () => {
        video.play().catch(err => console.log('Native HLS play blocked', err));
      });
    }

    return () => {
      if (hls) {
        hls.destroy();
      }
    };
  }, []);

  // Cycle Roles every 2 seconds
  useEffect(() => {
    const roleTimer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2000);
    return () => clearInterval(roleTimer);
  }, []);

  // GSAP Entrance Timeline Animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // Animate eyebrow/eyeline blur-in classes
      tl.fromTo(
        '.blur-in',
        { opacity: 0, filter: 'blur(10px)', y: 20 },
        { opacity: 1, filter: 'blur(0px)', y: 0, duration: 1, stagger: 0.1, delay: 0.3 }
      );

      // Animate main title
      tl.fromTo(
        '.name-reveal',
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1.2 },
        '-=0.8'
      );

      // Staggered dashboard widget spring animations
      tl.fromTo(
        '.dashboard-preview-container',
        { opacity: 0, scale: 0.9, y: 30 },
        { opacity: 1, scale: 1, y: 0, duration: 1.5, ease: 'elastic.out(1, 0.75)' },
        '-=0.6'
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen w-full flex items-center justify-center bg-bg overflow-hidden pt-20"
    >
      {/* Absolute Background Video Container */}
      <div className="absolute inset-0 z-0 overflow-hidden w-full h-full">
        <video
          ref={videoRef}
          className="absolute top-1/2 left-1/2 min-w-full min-h-full object-cover -translate-x-1/2 -translate-y-1/2 filter brightness-[0.35]"
          playsInline
          muted
          loop
          autoPlay
        />
        {/* Cinematic Backdrop Overlay */}
        <div className="absolute inset-0 bg-black/40 z-5" />
        
        {/* Soft bottom fade to blend with background */}
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-bg to-transparent z-10" />
      </div>

      {/* Hero Content Canvas */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center min-h-[calc(100vh-80px)] py-12">
        
        {/* Left Side: Copy */}
        <div className="col-span-1 lg:col-span-6 flex flex-col text-left">
          {/* Eyebrow */}
          <div className="blur-in text-xs text-muted uppercase tracking-[0.3em] mb-4 font-sans font-semibold">
            AI Executive Manager
          </div>

          {/* Headline */}
          <h1 className="name-reveal text-6xl md:text-8xl lg:text-9xl font-display italic leading-[0.9] tracking-tight text-text-primary mb-6">
            Meet Maven.
          </h1>

          {/* Sub-headline */}
          <p className="name-reveal text-2xl md:text-3xl lg:text-4xl text-text-primary/95 font-heading tracking-tight mb-4 max-w-xl">
            The AI Executive Manager that organizes your life before you even ask.
          </p>

          {/* Cycling Roles */}
          <div className="text-lg md:text-xl font-heading text-sky-400 font-semibold mb-6 flex items-center gap-1.5 h-8">
            <span>Your AI</span>
            <div key={roleIndex} className="animate-role-fade-in font-display italic text-text-primary">
              {roles[roleIndex]}.
            </div>
          </div>

          {/* Description */}
          <p className="blur-in text-sm md:text-base text-muted max-w-md leading-relaxed mb-10 font-sans">
            Plan your schedule, prioritize tasks, organize meetings, manage goals, track productivity, and stay ahead of every deadline from one intelligent workspace.
          </p>

          {/* Action CTAs */}
          <div className="blur-in flex flex-wrap gap-4 items-center">
            {/* Button One: Solid */}
            <NavLink to="/dashboard">
              <button className="px-6 py-3 rounded-full font-sans font-semibold text-sm bg-text-primary text-bg hover:bg-bg hover:text-text-primary border border-transparent hover:border-[#89AACC] transition-all duration-300 transform hover:scale-105 cursor-pointer shadow-lg active:scale-95">
                Get Started
              </button>
            </NavLink>

            {/* Button Two: Outlined */}
            <NavLink to="/features">
              <button className="px-6 py-3 rounded-full font-sans font-semibold text-sm border-2 border-stroke text-neutral-300 hover:border-[#89AACC] hover:text-white transition-all duration-300 transform hover:scale-105 cursor-pointer bg-transparent active:scale-95">
                Watch Demo
              </button>
            </NavLink>
          </div>
        </div>

        {/* Right Side: Floating Preview */}
        <div className="col-span-1 lg:col-span-6 flex justify-center lg:justify-end dashboard-preview-container">
          <div className="w-full max-w-md aspect-square animate-widget-float">
            <DashboardPreview />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 select-none pointer-events-none">
        <span className="text-[9px] text-muted tracking-[0.25em] font-semibold uppercase">
          SCROLL
        </span>
        <div className="w-[1.5px] h-6 bg-stroke/60 rounded-full overflow-hidden relative">
          <div className="absolute top-0 left-0 right-0 h-2 bg-sky-400 rounded-full animate-scroll-down" />
        </div>
      </div>
    </section>
  );
};
