import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface HeroSectionProps {
  title: string;
  subtitle: string;
  coverImage: string;
  coverFallbackImage: string;
  ctaText: string;
  onStart: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  title,
  subtitle,
  coverImage,
  coverFallbackImage,
  ctaText,
  onStart
}) => {
  const [imgSrc, setImgSrc] = useState(coverImage);
  const [hasError, setHasError] = useState(false);

  return (
    <section 
      id="portada"
      className="relative w-full h-[100dvh] flex flex-col items-center justify-center text-center px-6 py-12 overflow-hidden select-none bg-[#0c2a52]"
    >
      {/* Background Image with slow cinematic Ken Burns zoom */}
      <div className="absolute inset-0 z-0">
        <img
          src={imgSrc}
          onError={() => {
            if (!hasError) {
              setHasError(true);
              setImgSrc(coverFallbackImage);
            }
          }}
          alt="Portada - Nuestra Historia"
          className="w-full h-full object-cover object-center scale-105 animate-kenburns filter brightness-[0.55] contrast-[1.15]"
        />
        
        {/* Layered vibrant Royal Blue & Sky Celeste overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0e3364]/85 via-[#134585]/45 to-[#0d284f]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-[#0f386d]/55 to-[#0a2347]/90" />
      </div>

      {/* Floating subtle ambient particles in radiant celeste */}
      <div className="absolute inset-0 pointer-events-none z-10 opacity-85 overflow-hidden">
        <div className="absolute top-1/4 left-1/5 w-2.5 h-2.5 rounded-full bg-[#7dd3fc] blur-[1px] animate-pulse" />
        <div className="absolute top-3/5 right-1/4 w-3 h-3 rounded-full bg-[#38bdf8] blur-[1.5px] animate-pulse delay-700" />
        <div className="absolute top-2/3 left-1/3 w-2 h-2 rounded-full bg-[#bae6fd] blur-[0.5px] animate-pulse delay-1000" />
        <div className="absolute top-1/3 right-1/5 w-2.5 h-2.5 rounded-full bg-[#0284c7] blur-[1px] animate-pulse delay-500" />
      </div>

      {/* Center Cinematic Content */}
      <div className="relative z-10 max-w-xl mx-auto my-auto flex flex-col items-center gap-6">
        <div className="w-20 h-[2px] bg-gradient-to-r from-transparent via-[#7dd3fc] to-transparent" />

        <h1 
          id="hero-title"
          className="text-3xl sm:text-4xl md:text-5xl font-serif font-medium text-[#ffffff] leading-[1.3] tracking-wide text-balance drop-shadow-[0_4px_20px_rgba(2,132,199,0.7)]"
        >
          {title}
        </h1>

        <p 
          id="hero-subtitle"
          className="text-base sm:text-lg text-[#e0f2fe] font-light max-w-md tracking-wider leading-relaxed drop-shadow-md"
        >
          {subtitle}
        </p>

        <div className="w-20 h-[2px] bg-gradient-to-r from-transparent via-[#7dd3fc] to-transparent" />

        {/* Action Button in luminous Celeste */}
        <div className="flex flex-col sm:flex-row items-center gap-3.5 pt-4">
          <button
            id="start-experience-btn"
            onClick={onStart}
            className="group relative inline-flex items-center justify-center px-11 py-4 rounded-full text-sm font-bold tracking-wider uppercase text-[#0c2b54] bg-[#7dd3fc] hover:bg-[#bae6fd] active:scale-98 transition-all duration-300 shadow-2xl shadow-[#0284c7]/60 overflow-hidden border-2 border-[#ffffff]"
          >
            <span className="relative z-10 flex items-center gap-2.5 font-bold">
              <span>{ctaText}</span>
              <ChevronDown className="w-5 h-5 transition-transform duration-300 group-hover:translate-y-1 text-[#0c2b54]" />
            </span>
            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-0 bg-white/40 transition-transform duration-500 ease-out" />
          </button>
        </div>
      </div>
    </section>
  );
};
