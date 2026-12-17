'use client';

import { useEffect, useLayoutEffect } from 'react';
import { useScrollSequence, SECTIONS } from '@/hooks/useScrollSequence';
import { usePreloader } from '@/hooks/usePreloader';
import ScrollyCanvas from '@/components/ScrollyCanvas';
import SectionContent from '@/components/SectionContent';
import SectionLabel from '@/components/SectionLabel';
import LoadingScreen from '@/components/LoadingScreen';
import ScrollIndicator from '@/components/ScrollIndicator';
import BurgerMenu from '@/components/BurgerMenu';
import TopBar from '@/components/TopBar';

export default function Home() {
  const { scrollProgress, currentSection, currentFrameIndex, sectionIndex, totalSections } = useScrollSequence();
  const { isLoading, progress, loadedImages } = usePreloader();
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (!isLoading) {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, [isLoading]);

  return (
    <div>
      {/* Loading Screen Overlay */}
      {isLoading && <LoadingScreen progress={progress} />}

      {/* Main Content */}
      <div
        className="relative"
        style={{
          visibility: isLoading ? 'hidden' : 'visible',
          opacity: isLoading ? 0 : 1,
          transition: 'opacity 0.3s ease-out'
        }}
      >
        {/* Sticky Canvas Background */}
        <ScrollyCanvas
          currentSection={currentSection}
          currentFrameIndex={currentFrameIndex}
          loadedImages={loadedImages}
        />

        {/* Section Label - Top Left */}
        <SectionLabel
          currentSection={currentSection}
          sectionIndex={sectionIndex}
          totalSections={totalSections}
        />

        {/* Section Content Overlays */}
        <SectionContent
          currentSection={currentSection}
        />

        {/* Scroll Indicator */}
        {scrollProgress < 0.03 && <ScrollIndicator />}

        {/* Progress Bar */}
        <div className="fixed top-0 left-0 w-full h-[1.5px] z-50">
          <div
            className="h-full bg-white/60 transition-all duration-150 ease-out"
            style={{ width: `${scrollProgress * 100}%` }}
          />
        </div>

        {/* Persistent Top Bar — Resume + Contact */}
        <TopBar />

        {/* Burger Menu Navigation */}
        <BurgerMenu currentSection={currentSection} />

        {/* Section Navigator - Minimal Dots */}
        <nav className="fixed right-6 md:right-10 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-2">
          {SECTIONS.map((section, index) => (
            <button
              key={section.id}
              onClick={() => {
                const targetProgress = section.startProgress + 0.01;
                const docHeight = document.documentElement.scrollHeight - window.innerHeight;
                window.scrollTo({ top: targetProgress * docHeight, behavior: 'smooth' });
              }}
              className="group flex items-center gap-3 transition-all duration-300 py-1"
              title={section.name}
            >
              {/* Label (shown on hover) */}
              <span className={`
                text-[10px] font-medium tracking-wider uppercase
                opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0
                transition-all duration-300 whitespace-nowrap
                ${currentSection.id === section.id ? 'text-white/60' : 'text-white/40'}
              `}>
                {section.name}
              </span>

              {/* Dot */}
              <div className={`
                w-1.5 h-1.5 rounded-full transition-all duration-300
                ${currentSection.id === section.id
                  ? 'bg-white scale-125'
                  : 'bg-white/20 group-hover:bg-white/40'
                }
              `} />
            </button>
          ))}
        </nav>
      </div>

      {/* Scroll Container - Fixed height for smooth scrolling */}
      <div className="h-[900vh]" />
    </div>
  );
}
