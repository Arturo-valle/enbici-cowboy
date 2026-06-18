import { press } from '../../data/content';

export function PressMarquee() {
  // Duplicate items for seamless loop
  const items = [...press.items, ...press.items];

  return (
    <section className="section-full py-10 overflow-hidden">
      <div className="flex items-center justify-center mb-6">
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
              className="inline-flex items-center gap-6 mx-6 text-sm text-text-muted-light"
            >
              <span>{item}</span>
              <span className="text-text-muted-light/30">•</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
