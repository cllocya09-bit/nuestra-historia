import React from 'react';

interface ReflectionSectionProps {
  mainHeading: string;
  paragraphs: string[];
  closingInsight?: string;
}

export const ReflectionSection: React.FC<ReflectionSectionProps> = ({
  mainHeading,
  paragraphs,
  closingInsight
}) => {
  return (
    <section 
      id="seccion-reflexion" 
      className="relative w-full py-32 px-6 sm:px-10 bg-gradient-to-b from-[#0c284f] via-[#103b70] to-[#0d2a52] border-y-2 border-[#38bdf8]/40 flex flex-col items-center justify-center text-center overflow-hidden"
    >
      {/* Background ambient light in sky cyan */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,_rgba(125,211,252,0.2)_0%,_transparent_70%)]" />

      <div className="max-w-2xl mx-auto flex flex-col items-center space-y-12 relative z-10">
        <div className="w-20 h-[2.5px] bg-gradient-to-r from-transparent via-[#7dd3fc] to-transparent" />

        <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-light text-[#ffffff] leading-[1.5] tracking-wide text-balance drop-shadow-[0_4px_16px_rgba(2,132,199,0.6)]">
          &ldquo;{mainHeading}&rdquo;
        </h2>

        <div className="space-y-6 max-w-xl text-base sm:text-lg text-[#e0f2fe] font-light leading-relaxed">
          {paragraphs.map((p, idx) => (
            <p key={idx} className="transition-opacity duration-700">
              {p}
            </p>
          ))}
        </div>

        {closingInsight && (
          <div className="pt-4">
            <span className="text-sm sm:text-base font-serif italic text-[#0c2b54] bg-[#7dd3fc] px-6 py-2.5 rounded-full border-2 border-white shadow-xl font-medium">
              {closingInsight}
            </span>
          </div>
        )}

        <div className="w-20 h-[2.5px] bg-gradient-to-r from-transparent via-[#7dd3fc] to-transparent" />
      </div>
    </section>
  );
};
