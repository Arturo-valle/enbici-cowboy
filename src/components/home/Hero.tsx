import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { hero } from '../../data/content';

export function Hero() {
  return (
    <section className="section-full section-dark relative h-[100svh] lg:h-screen flex items-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-bg-dark via-bg-dark/90 to-bg-dark" />
      
      {/* Grain overlay */}
      <div className="grain absolute inset-0" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-10 py-20">
        <div className="max-w-3xl">
          {/* Kicker */}
          <p className="text-sm font-medium text-text-muted-dark mb-4 tracking-wide">
            {hero.kicker}
          </p>

          {/* Main heading */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-text-on-dark leading-[0.95] mb-6">
            {hero.heading}
            <br />
            <span className="text-text-on-dark">{hero.headingAccent}</span>
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-text-muted-dark max-w-xl mb-8">
            {hero.subheading}
          </p>

          {/* Delivery badge */}
          <div className="inline-flex items-center gap-2 text-sm text-accent mb-8">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            {hero.deliveryBadge}
          </div>

          {/* CTA */}
          <div className="mb-12">
            <Link
              to={hero.ctaLink}
              className="btn-primary btn-primary-on-dark text-base"
            >
              {hero.cta}
              <ArrowRight size={18} />
            </Link>
          </div>

          {/* Features */}
          <ul className="flex flex-col sm:flex-row gap-6 text-sm">
            {hero.features.map((f, i) => (
              <li key={i} className="flex flex-col">
                <strong className="text-text-on-dark font-semibold">{f.bold}</strong>
                <span className="text-text-muted-dark">{f.normal}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
