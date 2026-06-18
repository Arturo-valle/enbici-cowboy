import { useState, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Hero } from '../components/home/Hero';
import { ProductShowcase } from '../components/home/ProductShowcase';
import { PressMarquee } from '../components/home/PressMarquee';
import { WorkshopFeature } from '../components/home/WorkshopFeature';
import { TechFeaturesGrid } from '../components/home/TechFeaturesGrid';
import { CommunityStats } from '../components/home/CommunityStats';
import { QuizSection } from '../components/home/QuizSection';
import { BrandStoryTabs } from '../components/home/BrandStoryTabs';
import { BlogSection } from '../components/home/BlogSection';
import { KeepExploring } from '../components/home/KeepExploring';
import { products } from '../data/products';

gsap.registerPlugin(ScrollTrigger);

export function Home() {
  const [activeProductTab, setActiveProductTab] = useState('gw-zebra');
  const featured = products.find((p) => p.id === activeProductTab) || products[0];

  const productTabs = products.map((p) => ({
    label: p.tabLabel,
    id: p.id,
  }));

  // GSAP scroll reveal animations
  useEffect(() => {
    // Animate sections on scroll
    const sections = document.querySelectorAll('section');
    sections.forEach((section) => {
      const revealElements = section.querySelectorAll('.reveal');
      if (revealElements.length > 0) {
        gsap.fromTo(
          revealElements,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          }
        );
      }
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <>
      {/* 1. Hero — Dark, 100vh (Cowboy: "Cowboy Cruiser Riding reinvented") */}
      <Hero />

      {/* 2. Product Showcase — White, 100vh (Cowboy: "Cowboy Cruiser The easy-rider") */}
      <ProductShowcase
        product={featured}
        variant="light"
        tabs={productTabs}
        activeTab={activeProductTab}
        onTabChange={setActiveProductTab}
      />

      {/* 3. Ocelot Hero — Dark, 100vh (Cowboy: "Cowboy Cross Shockingly smooth") */}
      <section className="section-full section-dark relative h-[100svh] lg:h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-bg-dark via-bg-dark/90 to-bg-dark" />
        <div className="grain absolute inset-0" />
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-10 py-20 text-center">
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold text-text-on-dark leading-[0.95] mb-6">
            GW Ocelot
            <br />
            <span className="text-text-on-dark">Rendimiento sin límites</span>
          </h2>
          <p className="text-lg md:text-xl text-text-muted-dark max-w-2xl mx-auto mb-8">
            Para los que buscan más. Componentes superiores y un diseño agresivo que domina cualquier terreno.
          </p>
          <a
            href="#ocelot-specs"
            className="btn-primary btn-primary-on-dark"
          >
            Descubrir Ocelot
          </a>
        </div>
      </section>

      {/* 4. Ocelot Specs — White, 100vh (Cowboy: "Cowboy Cross The explorer") */}
      <ProductShowcase
        product={products[1]}
        variant="light"
      />

      {/* 5. Press Marquee — Transparent */}
      <PressMarquee />

      {/* 6. Workshop Feature — Light, scrollytelling */}
      <WorkshopFeature />

      {/* 7. Tech Features Grid — Sticky, 200vh */}
      <TechFeaturesGrid />

      {/* 8. Community Stats — Light */}
      <CommunityStats />

      {/* 9. Quiz Section — Light */}
      <QuizSection />

      {/* 10. Brand Story Tabs — Sticky, 500vh */}
      <BrandStoryTabs />

      {/* 11. Blog Section — Light */}
      <BlogSection />

      {/* 12. Keep Exploring — Dark */}
      <KeepExploring />
    </>
  );
}
