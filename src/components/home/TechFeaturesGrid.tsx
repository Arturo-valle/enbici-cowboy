import { useState } from 'react';
import {
  Search, Settings, Shield, Sparkles, Users, CheckCircle, Circle,
  Zap, Disc, Droplet, Package, Activity, Palette, Clock, Award
} from 'lucide-react';
import { techFeatures } from '../../data/content';

const iconMap: Record<string, React.ReactNode> = {
  search: <Search size={20} />,
  settings: <Settings size={20} />,
  shield: <Shield size={20} />,
  sparkles: <Sparkles size={20} />,
  users: <Users size={20} />,
  'check-circle': <CheckCircle size={20} />,
  circle: <Circle size={20} />,
  zap: <Zap size={20} />,
  disc: <Disc size={20} />,
  droplet: <Droplet size={20} />,
  package: <Package size={20} />,
  activity: <Activity size={20} />,
  palette: <Palette size={20} />,
  clock: <Clock size={20} />,
  award: <Award size={20} />,
};

export function TechFeaturesGrid() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section className="relative h-[200vh]">
      <div className="sticky top-0 h-screen flex items-center">
        <div className="w-full max-w-7xl mx-auto px-6 lg:px-10">
          {/* Heading */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-text-primary leading-[0.95] mb-12 text-center">
            {techFeatures.heading}
          </h2>

          {/* Grid */}
          <div
            className="grid grid-cols-3 md:grid-cols-5 gap-px"
            style={{ background: 'rgba(29, 29, 29, 0.05)' }}
          >
            {techFeatures.items.map((item, i) => (
              <div
                key={i}
                className="relative bg-bg-light p-6 flex flex-col items-center justify-center text-center cursor-pointer group transition-all duration-300"
                onMouseEnter={() => setHoveredIdx(i)}
                onMouseLeave={() => setHoveredIdx(null)}
              >
                {/* Icon */}
                <div className="mb-3 text-text-primary/60 group-hover:text-accent transition-colors">
                  {iconMap[item.icon] || <Settings size={20} />}
                </div>

                {/* Label */}
                <span className="text-sm font-medium text-text-primary">
                  {item.label}
                </span>

                {/* Description (hidden by default, shown on hover) */}
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    hoveredIdx === i ? 'max-h-20 opacity-100 mt-2' : 'max-h-0 opacity-0'
                  }`}
                >
                  <p className="text-xs text-text-muted-light">
                    {item.desc}
                  </p>
                </div>

                {/* Accent line on hover */}
                <div
                  className={`absolute bottom-0 left-0 h-0.5 bg-accent transition-all duration-500 ${
                    hoveredIdx === i ? 'w-full' : 'w-0'
                  }`}
                />
              </div>
            ))}
          </div>

          {/* Bottom text */}
          <p className="text-center text-sm text-text-muted-light mt-8">
            {techFeatures.subheading}
          </p>
        </div>
      </div>
    </section>
  );
}
