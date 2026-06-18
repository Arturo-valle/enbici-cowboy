import { Link } from 'react-router-dom';
import { Wrench, Settings, Shield, ArrowRight } from 'lucide-react';
import { workshop } from '../../data/content';

const iconMap: Record<string, React.ReactNode> = {
  wrench: <Wrench size={24} />,
  settings: <Settings size={24} />,
  shield: <Shield size={24} />,
};

export function WorkshopFeature() {
  return (
    <section className="section-full flex flex-col text-center py-20 lg:py-32">
      <div className="max-w-4xl mx-auto px-6 lg:px-10">
        {/* Kicker */}
        <p className="text-sm font-medium text-accent mb-4 tracking-wide">
          {workshop.kicker}
        </p>

        {/* Heading */}
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-text-primary leading-[0.95] mb-6">
          {workshop.heading}
        </h2>

        {/* Feature title */}
        <p className="text-lg text-text-muted-light mb-12">
          {workshop.featureTitle}
        </p>

        {/* Features grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {workshop.features.map((feature, i) => (
            <div
              key={i}
              className="flex flex-col items-center gap-4 p-6 rounded-xl bg-bg-white"
            >
              <div className="w-12 h-12 rounded-full bg-bg-light flex items-center justify-center text-accent">
                {iconMap[feature.icon] || <Wrench size={24} />}
              </div>
              <span className="text-sm font-medium text-text-primary">
                {feature.label}
              </span>
            </div>
          ))}
        </div>

        {/* Description */}
        <p className="text-base text-text-muted-light max-w-2xl mx-auto mb-10">
          {workshop.description}
        </p>

        {/* CTA */}
        <Link
          to="/taller"
          className="btn-primary btn-primary-on-light"
        >
          {workshop.cta}
          <ArrowRight size={18} />
        </Link>
      </div>
    </section>
  );
}
