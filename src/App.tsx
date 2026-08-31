import React from 'react';
import { memoriesData } from './data/memoriesData';
import { HeroSection } from './components/HeroSection';
import { IntroSection } from './components/IntroSection';
import { MemoriesGallery } from './components/MemoriesGallery';
import { TimelineSection } from './components/TimelineSection';
import { ReflectionSection } from './components/ReflectionSection';
import { LastMemoriesSection } from './components/LastMemoriesSection';
import { FinalScreen } from './components/FinalScreen';
import { SparkleTapEffect } from './components/SparkleTapEffect';

export function App() {
  const handleStartExperience = () => {
    const introElement = document.getElementById('introduccion');
    if (introElement) {
      introElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#0d284f] text-[#f0f9ff] overflow-x-hidden selection:bg-[#38bdf8] selection:text-[#0c2b54]">
      {/* Background rich Sky Blue & Royal Blue glowing atmospheres */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-0 right-0 h-[600px] bg-gradient-to-b from-[#194f8f] via-[#10386b] to-transparent opacity-90" />
        <div className="absolute top-1/4 -left-20 w-[600px] h-[600px] bg-[#0284c7]/40 rounded-full blur-[100px]" />
        <div className="absolute top-2/4 -right-20 w-[700px] h-[700px] bg-[#38bdf8]/30 rounded-full blur-[110px]" />
        <div className="absolute top-3/4 left-1/4 w-[650px] h-[650px] bg-[#0ea5e9]/35 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 left-0 right-0 h-[700px] bg-gradient-to-t from-[#0a1f3d] via-[#0d2a52] to-transparent opacity-95" />
      </div>

      {/* Subtle Film Grain Overlay */}
      <div className="fixed inset-0 pointer-events-none z-40 bg-grain opacity-25" />

      {/* 1. Hero / Portada */}
      <HeroSection
        title={memoriesData.hero.title}
        subtitle={memoriesData.hero.subtitle}
        coverImage={memoriesData.hero.coverImage}
        coverFallbackImage={memoriesData.hero.coverFallbackImage}
        ctaText={memoriesData.hero.ctaText}
        onStart={handleStartExperience}
      />

      {/* 2. Prólogo / Introducción Reflexiva */}
      <IntroSection
        quote={memoriesData.intro.quote}
        subquote={memoriesData.intro.subquote}
      />

      {/* 3. Galería de Recuerdos con diseño variado */}
      <MemoriesGallery memories={memoriesData.memories} />

      {/* 4. Línea de Tiempo / Cronología */}
      <TimelineSection
        sectionTitle={memoriesData.timeline.sectionTitle}
        sectionSubtitle={memoriesData.timeline.sectionSubtitle}
        milestones={memoriesData.timeline.milestones}
      />

      {/* 5. Sección de Reflexión y Gratitud */}
      <ReflectionSection
        mainHeading={memoriesData.reflection.mainHeading}
        paragraphs={memoriesData.reflection.paragraphs}
        closingInsight={memoriesData.reflection.closingInsight}
      />

      {/* 6. Últimos Recuerdos */}
      <LastMemoriesSection
        sectionTitle={memoriesData.lastMemories.sectionTitle}
        sectionSubtitle={memoriesData.lastMemories.sectionSubtitle}
        items={memoriesData.lastMemories.items}
      />

      {/* 7. Pantalla Final Temporizada */}
      <FinalScreen
        part1={memoriesData.finalScreen.part1}
        part2={memoriesData.finalScreen.part2}
        part3={memoriesData.finalScreen.part3}
        signature={memoriesData.finalScreen.signature}
      />

      {/* Floating Sparkles & Hearts on Tap/Click */}
      <SparkleTapEffect />
    </div>
  );
}

export default App;
