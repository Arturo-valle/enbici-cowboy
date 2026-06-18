import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import type { Product } from '../../data/products';

interface ProductShowcaseProps {
  product: Product;
  variant: 'light' | 'dark';
  tabs?: { label: string; id: string }[];
  activeTab?: string;
  onTabChange?: (id: string) => void;
}

export function ProductShowcase({ product, variant, tabs, activeTab, onTabChange }: ProductShowcaseProps) {
  const [currentImage, setCurrentImage] = useState(0);
  const isDark = variant === 'dark';

  return (
    <section
      className={`section-full relative h-[100svh] lg:h-screen flex items-center ${
        isDark ? 'section-dark' : 'section-white'
      }`}
    >
      <div className="w-full max-w-7xl mx-auto px-6 lg:px-10 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Specs */}
          <div>
            {/* Product name + tagline */}
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[0.95] mb-2">
              <span className={isDark ? 'text-text-on-dark' : 'text-text-primary'}>
                {product.name}
              </span>
            </h2>
            <p className={`text-lg ${isDark ? 'text-text-muted-dark' : 'text-text-muted-light'} mb-8`}>
              {product.tagline}
            </p>

            {/* Specs list */}
            <ul className="space-y-3 mb-8">
              {product.specs.map((spec, i) => (
                <li
                  key={i}
                  className={`flex items-center gap-2 text-sm ${
                    isDark ? 'text-text-on-dark' : 'text-text-primary'
                  }`}
                >
                  <span className={isDark ? 'text-accent' : 'text-accent'}>+</span>
                  {spec}
                </li>
              ))}
            </ul>

            {/* Delivery */}
            <p className={`text-sm ${isDark ? 'text-text-muted-dark' : 'text-text-muted-light'} mb-6`}>
              {product.delivery}
            </p>

            {/* CTA */}
            <Link
              to={`/bicicletas/${product.id}`}
              className={`btn-primary ${isDark ? 'btn-primary-on-dark' : 'btn-primary-on-light'}`}
            >
              Explorar modelo
              <ArrowRight size={18} />
            </Link>
          </div>

          {/* Right: Image */}
          <div className="relative">
            <div className="relative aspect-square overflow-hidden rounded-lg bg-bg-light/10">
              {/* Placeholder with product name */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className={`text-6xl font-bold ${isDark ? 'text-white/10' : 'text-black/5'} mb-4`}>
                    {product.name}
                  </div>
                  <p className={`text-sm ${isDark ? 'text-text-muted-dark' : 'text-text-muted-light'}`}>
                    [Imagen del producto]
                  </p>
                </div>
              </div>

              {/* Image (when available) */}
              {/* <img
                src={product.images[currentImage]}
                alt={product.name}
                className="w-full h-full object-cover img-zoom"
                loading="lazy"
              /> */}
            </div>

            {/* Image carousel controls */}
            {product.images.length > 1 && (
              <div className="flex items-center justify-center gap-4 mt-4">
                <button
                  onClick={() => setCurrentImage((i) => (i - 1 + product.images.length) % product.images.length)}
                  className={`p-2 rounded-full ${isDark ? 'text-white/60 hover:text-white' : 'text-black/40 hover:text-black'} transition-colors`}
                >
                  <ChevronLeft size={20} />
                </button>
                <div className="flex gap-2">
                  {product.images.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrentImage(i)}
                      className={`w-2 h-2 rounded-full transition-colors ${
                        i === currentImage
                          ? isDark ? 'bg-white' : 'bg-black'
                          : isDark ? 'bg-white/30' : 'bg-black/20'
                      }`}
                    />
                  ))}
                </div>
                <button
                  onClick={() => setCurrentImage((i) => (i + 1) % product.images.length)}
                  className={`p-2 rounded-full ${isDark ? 'text-white/60 hover:text-white' : 'text-black/40 hover:text-black'} transition-colors`}
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Tabs (if provided) */}
        {tabs && (
          <div className="flex items-center justify-center gap-4 mt-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => onTabChange?.(tab.id)}
                className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all ${
                  activeTab === tab.id
                    ? isDark
                      ? 'bg-white text-bg-dark'
                      : 'bg-bg-dark text-white'
                    : isDark
                    ? 'text-white/50 hover:text-white/80'
                    : 'text-black/40 hover:text-black/70'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
