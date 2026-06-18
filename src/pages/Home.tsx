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
      {/* 1. Hero — Dark, 100vh */}
      <Hero />

      {/* 2. Product Showcase — Light, 100vh */}
      <ProductShowcase
        product={featured}
        variant="light"
        tabs={productTabs}
        activeTab={activeProductTab}
        onTabChange={setActiveProductTab}
      />

      {/* 3. Press Marquee — Transparent */}
      <PressMarquee />

      {/* 4. Workshop Feature — Light, scrollytelling */}
      <WorkshopFeature />

      {/* 5. Tech Features Grid — Sticky, 200vh */}
      <TechFeaturesGrid />

      {/* 6. Community Stats — Light */}
      <CommunityStats />

      {/* 7. Quiz Section — Light */}
      <QuizSection />

      {/* 8. Brand Story Tabs — Sticky, 500vh */}
      <BrandStoryTabs />

      {/* 9. Blog Section — Light */}
      <BlogSection />

      {/* 10. Keep Exploring — Dark */}
      <KeepExploring />
    </>
  );
}
