import { useState } from 'react';
import { brandStory } from '../../data/content';

export function BrandStoryTabs() {
  const [activeTab, setActiveTab] = useState(0);
  const current = brandStory.tabs[activeTab];

  return (
    <section className="relative h-[500vh]">
      <div className="sticky top-0 h-screen flex items-center">
        <div className="w-full max-w-7xl mx-auto px-6 lg:px-10 py-20">
          {/* Heading */}
          <h2 className="text-4xl md:text-5xl font-bold text-text-primary leading-[0.95] mb-12">
            {brandStory.heading}
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left: Tabs */}
            <div className="lg:col-span-4 flex flex-col gap-2">
              {brandStory.tabs.map((tab, i) => (
                <button
                  key={i}
                  onClick={() => setActiveTab(i)}
                  className={`text-left p-4 rounded-lg transition-all duration-300 ${
                    activeTab === i
                      ? 'bg-bg-dark text-text-on-dark'
                      : 'text-text-muted-light hover:text-text-primary'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`text-sm font-mono ${activeTab === i ? 'text-accent' : 'text-text-muted-light'}`}>
                      {tab.number}.
                    </span>
                    <span className="text-lg font-medium">{tab.title}</span>
                  </div>
                </button>
              ))}
            </div>

            {/* Right: Content */}
            <div className="lg:col-span-8">
              <div className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-bg-dark">
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-bg-dark/30 to-transparent z-10" />

                {/* Placeholder image */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-6xl font-bold text-white/10 mb-4">
                      {current.number}
                    </div>
                    <p className="text-sm text-text-muted-dark">
                      [Imagen: {current.title}]
                    </p>
                  </div>
                </div>

                {/* Content overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-8 z-20">
                  <h3 className="text-2xl md:text-3xl font-bold text-text-on-dark mb-3">
                    {current.heading}
                  </h3>
                  <p className="text-text-muted-dark max-w-lg">
                    {current.description}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
