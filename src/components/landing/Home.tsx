import React, { useEffect } from 'react';
import { Hero } from './Hero';
import { CoreFeatures } from './CoreFeatures';
import { AiExecutive } from './AiExecutive';
import { DashboardShowcase } from './DashboardShowcase';
import { FinalCta } from './FinalCta';

export const Home: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="w-full relative flex flex-col bg-bg text-text-primary">
      {/* Section 2: Hero Section with animated HLS background */}
      <Hero />

      {/* Section 3: Bento Grid Core Features */}
      <CoreFeatures />

      {/* Section 4: AI Executive Chat Parallax */}
      <AiExecutive />

      {/* Section 5: Scroll-Driven Dashboard Showcase */}
      <DashboardShowcase />

      {/* Section 6: Final CTA */}
      <FinalCta />
    </div>
  );
};
export default Home;
