import React from 'react';
import { TimelineMilestone } from '../types';
import { Sparkles, Clock } from 'lucide-react';

interface TimelineSectionProps {
  sectionTitle: string;
  sectionSubtitle: string;
  milestones: TimelineMilestone[];
}

export const TimelineSection: React.FC<TimelineSectionProps> = ({
  sectionTitle,
  sectionSubtitle,
  milestones
}) => {
  return (
    <section id="linea-de-tiempo" className="w-full py-28 px-4 sm:px-6 md:px-12 bg-gradient-to-b from-[#0d2a52] via-[#103768] to-[#0c284f] relative overflow-hidden border-y-2 border-[#38bdf8]/40">
      {/* Background glow effects in atmospheric cyan and blue */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#38bdf8]/20 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border-2 border-[#7dd3fc] bg-[#133d73] text-[#f0f9ff] text-xs uppercase tracking-widest font-bold shadow-xl shadow-[#0284c7]/40">
            <Clock className="w-4 h-4 text-[#7dd3fc]" />
            <span>Cronología de Nuestra Historia</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#ffffff] font-light drop-shadow-[0_2px_15px_rgba(2,132,199,0.5)]">
            {sectionTitle}
          </h2>
          
          <p className="text-base text-[#bae6fd] max-w-md mx-auto font-light">
            {sectionSubtitle}
          </p>
        </div>

        {/* Vertical Timeline container */}
        <div className="relative pl-6 sm:pl-10 md:pl-0">
          {/* Central vertical line in bright sky blue */}
          <div className="absolute left-6 sm:left-10 md:left-1/2 top-0 bottom-0 w-[3px] bg-gradient-to-b from-transparent via-[#7dd3fc] to-transparent md:-translate-x-1/2 shadow-[0_0_15px_rgba(125,211,252,0.8)]" />

          <div className="space-y-16 sm:space-y-24">
            {milestones.map((item, index) => {
              const isEven = index % 2 === 0;

              return (
                <div
                  key={item.number}
                  id={`timeline-step-${item.number}`}
                  className={`relative flex flex-col md:flex-row items-start md:items-center ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline central node / dot with celestial glow */}
                  <div className="absolute -left-6 sm:-left-10 md:left-1/2 -translate-x-1/2 top-1.5 md:top-auto flex items-center justify-center z-20">
                    <div className="w-9 h-9 rounded-full bg-[#7dd3fc] border-2 border-[#ffffff] flex items-center justify-center shadow-xl shadow-[#38bdf8]/60">
                      <span className="text-xs font-serif text-[#0c2b54] font-bold">
                        {item.number}
                      </span>
                    </div>
                  </div>

                  {/* Content card */}
                  <div className={`w-full md:w-[44%] ${isEven ? 'md:text-left' : 'md:text-right'}`}>
                    <div className="p-6 rounded-2xl bg-[#10386b]/95 border-2 border-[#7dd3fc] shadow-2xl hover:border-[#bae6fd] transition-all duration-300 backdrop-blur-md">
                      <div className={`flex items-center gap-2 mb-2 ${isEven ? 'md:justify-start' : 'md:justify-end'}`}>
                        <span className="text-xs uppercase tracking-widest text-[#0c2b54] font-bold bg-[#7dd3fc] px-3 py-1 rounded-full border border-white">
                          {item.period || `Paso ${item.number}`}
                        </span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-serif text-[#ffffff] mb-2.5 font-bold">
                        {item.number} — {item.title}
                      </h3>

                      <p className="text-sm sm:text-base text-[#e0f2fe] leading-relaxed font-light mb-3">
                        {item.description}
                      </p>

                      {item.detailQuote && (
                        <div className={`text-xs italic font-serif text-[#bae6fd] pt-2.5 border-t border-[#38bdf8]/30 flex items-center gap-1.5 ${isEven ? 'md:justify-start' : 'md:justify-end'}`}>
                          <Sparkles className="w-3.5 h-3.5 text-[#7dd3fc] shrink-0" />
                          <span>&ldquo;{item.detailQuote}&rdquo;</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
