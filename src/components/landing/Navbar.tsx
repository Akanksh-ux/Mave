import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Features', path: '/features' },
    { name: 'Dashboard', path: '/dashboard' },
    { name: 'Pricing', path: '/pricing' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 md:pt-6 px-4">
      <div
        className={`
          inline-flex items-center rounded-full backdrop-blur-md border border-white/10 bg-surface px-3 py-1.5 transition-all duration-300
          ${isScrolled ? 'shadow-md shadow-black/35 scale-[0.98]' : ''}
        `}
      >
        {/* 1. Logo */}
        <NavLink to="/" className="flex items-center shrink-0">
          <motion.div
            whileHover={{ scale: 1.1, boxShadow: '0 0 10px rgba(137, 170, 204, 0.3)' }}
            className="w-8 h-8 rounded-full p-[1px] bg-gradient-to-r from-[#89AACC] to-[#4E85BF] hover:bg-gradient-to-l transition-all duration-500 flex items-center justify-center cursor-pointer"
          >
            <div className="w-full h-full rounded-full bg-bg flex items-center justify-center">
              <span className="font-heading font-extrabold text-xs text-text-primary tracking-tighter select-none">
                M
              </span>
            </div>
          </motion.div>
        </NavLink>

        {/* 2. Divider (Hidden on Mobile) */}
        <div className="hidden sm:block w-px h-5 bg-stroke mx-2" />

        {/* 3. Navigation Links */}
        <nav className="flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={`
                  text-xs sm:text-sm font-sans rounded-full px-3 sm:px-4 py-1.5 sm:py-2 font-medium transition-all select-none
                  ${isActive
                    ? 'text-text-primary bg-stroke/50'
                    : 'text-muted hover:text-text-primary hover:bg-stroke/30'
                  }
                `}
              >
                {item.name}
              </NavLink>
            );
          })}
        </nav>

        {/* 4. Divider */}
        <div className="w-px h-5 bg-stroke mx-2" />

        {/* 5. CTA Button */}
        <NavLink to="/dashboard">
          <motion.div
            whileHover={{ scale: 1.03 }}
            className="inline-flex items-center justify-center rounded-full p-[1px] bg-neutral-800 hover:bg-gradient-to-r hover:from-[#89AACC] hover:to-[#4E85BF] transition-all duration-300 group cursor-pointer text-xs sm:text-sm font-sans font-medium"
          >
            <div className="w-full h-full rounded-full bg-surface px-4 py-1.5 sm:py-2 text-text-primary flex items-center gap-1">
              <span>Get Started</span>
              <span className="text-[10px] sm:text-xs text-neutral-400 group-hover:text-white transition-colors">
                ↗
              </span>
            </div>
          </motion.div>
        </NavLink>
      </div>
    </header>
  );
};
