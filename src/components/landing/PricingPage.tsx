import React, { useEffect, useRef } from 'react';
import { Sparkles, Check, HelpCircle } from 'lucide-react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { gsap } from 'gsap';

export const PricingPage: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.pricing-card-anim',
        { opacity: 0, scale: 0.95, y: 30 },
        { opacity: 1, scale: 1, y: 0, duration: 1.2, stagger: 0.2, ease: 'power3.out' }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const tiers = [
    {
      name: 'Self-Managed',
      price: '$0',
      period: 'forever',
      desc: 'Essential scheduling and prioritize checklists for solo builders.',
      features: [
        'Local Calendar auto-sync',
        'Standard Focus stopwatches',
        'Manual Priorities Board',
        'Notion local notes sync',
      ],
      recommended: false,
    },
    {
      name: 'Assisted Engine',
      price: '$29',
      period: 'per month',
      desc: 'Continuous AI schedule optimization and biometrics ledger for founders.',
      features: [
        'Everything in Self-Managed',
        'AI Conflict Resolution Engine',
        'Apple Health & Oura sync',
        'Recharts Financial Ledger area charts',
        'Interactive Raycast Console (Cmd+K)',
        'HLS Ambient Stream widgets',
      ],
      recommended: true,
    },
    {
      name: 'Executive Suite',
      price: '$149',
      period: 'per month',
      desc: 'Full executive assistant suite with backup coordinator hotlines.',
      features: [
        'Everything in Assisted Engine',
        'Personal Human Assistant fallback',
        'Custom edge domain hostings',
        'Priority AI model context window',
        'End-to-end Ledger auditor access',
        '24/7 direct messaging hotline',
      ],
      recommended: false,
    },
  ];

  return (
    <div
      ref={containerRef}
      className="min-h-screen bg-bg text-text-primary pt-28 pb-20 px-6 sm:px-8 lg:px-12 flex flex-col items-center select-none"
    >
      <div className="w-full max-w-5xl">
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <div className="text-xs text-muted uppercase tracking-[0.3em] mb-4 font-semibold">
            EXECUTIVE PACKAGES
          </div>
          <h1 className="text-4xl md:text-6xl font-display italic text-text-primary tracking-tight leading-tight">
            Transparent pricing for busy minds.
          </h1>
          <p className="text-sm md:text-base text-muted mt-4 font-sans leading-relaxed">
            Choose a tier and let Maven take over coordination details today. Cancel anytime.
          </p>
        </div>

        {/* Pricing columns */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {tiers.map((tier, idx) => (
            <Card
              key={idx}
              className={`
                pricing-card-anim border p-6 flex flex-col justify-between h-[520px] relative group
                ${tier.recommended
                  ? 'border-[#89AACC] bg-[#111827]/40 shadow-2xl'
                  : 'border-stroke bg-surface/50 backdrop-blur-md'
                }
              `}
            >
              {/* Highlight badge for recommended package */}
              {tier.recommended && (
                <div className="absolute top-0 right-6 -translate-y-1/2">
                  <Badge variant="accent" className="flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-sky-300" />
                    <span>RECOMMENDED</span>
                  </Badge>
                </div>
              )}

              <div>
                <div className="text-xs font-semibold text-neutral-400 uppercase tracking-widest">
                  {tier.name}
                </div>
                <div className="flex items-baseline gap-1 mt-4">
                  <span className="text-4xl md:text-5xl font-mono font-bold text-neutral-100">
                    {tier.price}
                  </span>
                  <span className="text-xs text-neutral-500 font-mono">
                    /{tier.period}
                  </span>
                </div>
                <p className="text-xs text-muted mt-3 leading-relaxed">
                  {tier.desc}
                </p>

                {/* Features List */}
                <ul className="space-y-2.5 mt-6 border-t border-neutral-900 pt-6">
                  {tier.features.map((feat, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-2.5 text-xs text-neutral-300">
                      <Check className="w-3.5 h-3.5 text-sky-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <Button
                  variant={tier.recommended ? 'accent' : 'secondary'}
                  className="w-full text-xs py-2.5 cursor-pointer"
                >
                  Subscribe
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* Pricing footnote */}
        <div className="flex items-center justify-center gap-2 text-[10px] text-neutral-500 mt-10">
          <HelpCircle className="w-3.5 h-3.5" />
          <span>Need custom enterprise plans or bulk licenses? Contact our executive partners.</span>
        </div>
      </div>
    </div>
  );
};
