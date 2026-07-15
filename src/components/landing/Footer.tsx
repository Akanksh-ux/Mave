import React from 'react';
import { motion } from 'framer-motion';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-stroke bg-[#09090b] py-16 px-6 font-sans text-xs select-none relative z-10">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
        
        {/* Column 1: logo and description */}
        <div className="md:col-span-4 space-y-4">
          <div className="flex items-center gap-2.5">
            {/* Logo */}
            <motion.div
              whileHover={{ rotate: 360, scale: 1.1, boxShadow: '0 0 10px rgba(137,170,204,0.4)' }}
              transition={{ duration: 0.6 }}
              className="w-7 h-7 rounded-full p-[1px] bg-gradient-to-r from-[#89AACC] to-[#4E85BF] flex items-center justify-center cursor-pointer"
            >
              <div className="w-full h-full rounded-full bg-[#09090b] flex items-center justify-center">
                <span className="font-heading font-extrabold text-[9px] text-white">M</span>
              </div>
            </motion.div>
            <span className="font-heading font-semibold text-sm text-neutral-100 tracking-tight">
              Maven
            </span>
          </div>

          <p className="text-neutral-500 max-w-xs leading-normal">
            The AI operating system for modern product teams. Complete tasks, prioritize milestones, and sync biometrics.
          </p>

          {/* Social Icons */}
          <div className="flex gap-3 text-neutral-500 pt-2">
            {['Github', 'LinkedIn', 'Twitter', 'Discord'].map((soc) => (
              <a
                key={soc}
                href="#"
                className="hover:text-white hover:-translate-y-0.5 transition-all text-[10px] font-mono hover:shadow-[0_0_10px_rgba(255,255,255,0.1)]"
              >
                {soc}
              </a>
            ))}
          </div>
        </div>

        {/* Column 2: Product */}
        <div className="md:col-span-2 space-y-3">
          <h4 className="font-semibold text-neutral-200 uppercase tracking-widest text-[9px] font-mono">Product</h4>
          <ul className="space-y-2 text-neutral-500">
            {['Features', 'Pricing', 'Integrations', 'Roadmap'].map((item) => (
              <li key={item}>
                <a href="#" className="hover:text-white transition-colors">{item}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Resources */}
        <div className="md:col-span-2 space-y-3">
          <h4 className="font-semibold text-neutral-200 uppercase tracking-widest text-[9px] font-mono">Resources</h4>
          <ul className="space-y-2 text-neutral-500">
            {['Documentation', 'Blog', 'API', 'Community'].map((item) => (
              <li key={item}>
                <a href="#" className="hover:text-white transition-colors">{item}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4: Company */}
        <div className="md:col-span-4 space-y-3">
          <h4 className="font-semibold text-neutral-200 uppercase tracking-widest text-[9px] font-mono">Company</h4>
          <ul className="space-y-2 text-neutral-500">
            {['About', 'Careers', 'Privacy', 'Terms'].map((item) => (
              <li key={item}>
                <a href="#" className="hover:text-white transition-colors">{item}</a>
              </li>
            ))}
          </ul>
        </div>

      </div>

      <div className="max-w-[1200px] mx-auto border-t border-stroke/60 mt-12 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-neutral-500">
        <span>© 2026 Maven.</span>
        <span>Crafted with precision.</span>
      </div>
    </footer>
  );
};
export default Footer;
