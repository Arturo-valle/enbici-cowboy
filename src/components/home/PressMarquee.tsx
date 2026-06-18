import { press } from '../../data/content';

export function PressMarquee() {
  // Duplicate items for seamless loop
  const items = [...press.items, ...press.items];

  return (
    <section className="section-full py-16 overflow-hidden bg-bg-light">
      {/* Heading */}
      <div className="flex items-center justify-center mb-8">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-text-muted-light">
          {press.heading}
        </h2>
      </div>

      {/* Marquee */}
      <div className="overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap">
          {items.map((item, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-8 mx-8 text-lg md:text-xl font-medium text-text-primary/40"
            >
              <span>{item}</span>
              <span className="text-text-primary/20">•</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
