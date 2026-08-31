import React from 'react';

interface IntroSectionProps {
  quote: string;
  subquote?: string;
}

export const IntroSection: React.FC<IntroSectionProps> = ({ quote, subquote }) => {
  return (
    <section 
      id="introduccion" 
      className="relative w-full py-28 px-6 sm:px-10 flex flex-col items-center justify-center bg-gradient-to-b from-[#0d284f] via-[#103768] to-[#0d2a52] text-center overflow-hidden border-y-2 border-[#38bdf8]/40"
    >
      {/* Background ambient light in sky cyan */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#38bdf8]/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-2xl mx-auto flex flex-col items-center gap-8 relative z-10">
        {/* Decorative Celeste Header */}
        <div className="flex items-center gap-4">
          <div className="w-16 h-[2px] bg-gradient-to-r from-transparent to-[#7dd3fc]" />
          <span className="text-xs font-serif tracking-[0.3em] uppercase text-[#0c2b54] bg-[#7dd3fc] font-bold px-4 py-1.5 rounded-full border border-[#ffffff] shadow-lg">Prólogo</span>
          <div className="w-16 h-[2px] bg-gradient-to-l from-transparent to-[#7dd3fc]" />
        </div>

        <blockquote className="text-2xl sm:text-3xl md:text-4xl font-serif font-light text-[#ffffff] leading-[1.6] tracking-wide text-balance drop-shadow-[0_2px_15px_rgba(2,132,199,0.5)]">
          &ldquo;{quote}&rdquo;
        </blockquote>

        {subquote && (
          <p className="text-base sm:text-lg text-[#bae6fd] font-sans font-light tracking-wider max-w-lg leading-relaxed">
            {subquote}
          </p>
        )}

        <div className="w-32 h-[2px] bg-gradient-to-r from-transparent via-[#7dd3fc] to-transparent" />
      </div>
    </section>
  );
};
