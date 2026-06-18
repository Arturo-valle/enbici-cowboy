import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { keepExploring } from '../../data/content';

export function KeepExploring() {
  return (
    <section className="section-full section-dark py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <h2 className="text-4xl md:text-5xl font-bold text-text-on-dark leading-[0.95] mb-12">
          {keepExploring.heading}
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {keepExploring.items.map((item, i) => (
            <Link
              key={i}
              to={item.link}
              className="group relative aspect-square rounded-xl overflow-hidden bg-bg-dark/50"
            >
              {/* Placeholder */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-sm text-text-muted-dark">
                  [Imagen]
                </span>
              </div>

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-bg-dark/80 to-transparent" />

              {/* Label */}
              <div className="absolute bottom-0 left-0 right-0 p-4 flex items-center justify-between">
                <span className="text-sm font-medium text-text-on-dark">
                  {item.label}
                </span>
                <ArrowRight
                  size={16}
                  className="text-text-on-dark transform group-hover:translate-x-1 transition-transform"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
