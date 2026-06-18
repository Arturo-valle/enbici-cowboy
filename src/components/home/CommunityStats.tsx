import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { stats } from '../../data/content';

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 2000;
          const steps = 60;
          const increment = value / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= value) {
              setCount(value);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div ref={ref} className="text-5xl md:text-6xl lg:text-7xl font-bold text-text-on-dark">
      {count.toLocaleString()}{suffix}
    </div>
  );
}

export function CommunityStats() {
  return (
    <section className="section-full py-20 lg:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Stats grid */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-text-primary leading-[0.95] mb-6">
            {stats.heading}
          </h2>
          <p className="text-lg text-text-muted-light max-w-2xl mx-auto">
            {stats.description}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
          {stats.items.map((stat, i) => (
            <div key={i} className="text-center">
              <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              <p className="text-sm text-text-muted-light mt-2">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* CTA section */}
        <div className="bg-bg-dark rounded-2xl overflow-hidden p-10 md:p-16 text-center">
          <h3 className="text-3xl md:text-4xl font-bold text-text-on-dark mb-4">
            {stats.cta.heading}
          </h3>
          <p className="text-text-muted-dark max-w-xl mx-auto mb-8">
            {stats.cta.description}
          </p>
          <a
            href={stats.cta.link}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary btn-primary-on-dark"
          >
            {stats.cta.button}
            <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
