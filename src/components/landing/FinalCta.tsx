import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';

export const FinalCta: React.FC = () => {
  return (
    <section className="bg-bg py-20 relative overflow-hidden select-none font-sans">
      
      {/* Decorative gradient glowing orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-[#89AACC]/10 to-[#4E85BF]/5 blur-[120px] pointer-events-none z-0" />
      
      {/* Animated absolute grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f2937_1px,transparent_1px),linear-gradient(to_bottom,#1f2937_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-20 pointer-events-none z-0" />

      <div className="max-w-[1200px] mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <Card className="p-8 md:p-16 bg-surface/50 border border-stroke rounded-[28px] backdrop-blur-md text-center flex flex-col items-center gap-6 relative overflow-hidden group hover:border-[#89AACC]/20 transition-all duration-75">
            
            {/* AI badge decoration */}
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-stroke bg-neutral-900/60 text-[9px] font-mono tracking-widest text-[#89AACC] uppercase font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>LAUNCH WITH CORE PRECISION</span>
            </div>

            <div className="space-y-4 max-w-2xl">
              <h2 className="text-3xl md:text-5xl font-heading font-semibold text-neutral-100 tracking-tight leading-none">
                Ready to build the future?
              </h2>
              <p className="text-xs md:text-sm text-neutral-400 font-sans max-w-md mx-auto leading-relaxed">
                Ship products faster with AI-powered workflows. Experience executive management built with Linear-quality physics.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 mt-4">
              <Button
                variant="primary"
                size="md"
                className="rounded-full px-6 py-3 text-xs font-semibold bg-white text-black hover:bg-neutral-200 cursor-pointer flex items-center gap-2"
              >
                <span>Start Free</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button
                variant="secondary"
                size="md"
                className="rounded-full px-6 py-3 text-xs font-semibold border border-stroke text-neutral-300 hover:text-white cursor-pointer"
              >
                Book Demo
              </Button>
            </div>

          </Card>
        </motion.div>
      </div>

    </section>
  );
};
export default FinalCta;
