import React from 'react';
import { FinalMemoryItem } from '../types';
import { ImageWithFallback } from './ImageWithFallback';
import { Sparkles } from 'lucide-react';

interface LastMemoriesSectionProps {
  sectionTitle: string;
  sectionSubtitle: string;
  items: FinalMemoryItem[];
}

export const LastMemoriesSection: React.FC<LastMemoriesSectionProps> = ({
  sectionTitle,
  sectionSubtitle,
  items
}) => {
  return (
    <section id="ultimos-recuerdos" className="w-full py-24 px-4 sm:px-6 md:px-12 bg-gradient-to-b from-[#0d2a52] via-[#103a6e] to-[#0c284f]">
      <div className="max-w-4xl mx-auto space-y-20">
        {/* Section Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-serif uppercase tracking-[0.25em] text-[#0c2b54] bg-[#7dd3fc] px-5 py-2 rounded-full border-2 border-white shadow-lg font-bold">
            <Sparkles className="w-4 h-4 text-[#0c2b54]" />
            <span>Memoria Final</span>
            <Sparkles className="w-4 h-4 text-[#0c2b54]" />
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#ffffff] font-light drop-shadow-[0_2px_15px_rgba(2,132,199,0.5)]">
            {sectionTitle}
          </h2>
          <p className="text-base text-[#bae6fd] font-light max-w-md mx-auto">
            {sectionSubtitle}
          </p>
        </div>

        {/* Vertical/Portrait Card Grid or Centered Flow */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6">
          {items.map((item) => (
            <div
              key={item.id}
              id={`final-memory-${item.number}`}
              className="flex flex-col items-center text-center bg-[#10386b]/70 p-5 rounded-3xl border-2 border-[#7dd3fc]/60 shadow-xl shadow-[#02244c]/80 hover:border-[#bae6fd] transition-all duration-300"
            >
              <div className="relative w-full rounded-2xl overflow-hidden border border-[#38bdf8]/50 shadow-inner bg-[#0c284f] mb-4">
                <ImageWithFallback
                  src={item.image}
                  fallbackSrc={item.fallbackImage}
                  alt={item.title}
                  aspectRatio="aspect-[3/4]"
                  containerClassName="w-full"
                  kenBurns={true}
                />
              </div>

              <div className="space-y-2 px-2">
                <span className="text-xs uppercase tracking-[0.2em] text-[#0c2b54] font-bold bg-[#7dd3fc] px-3.5 py-1 rounded-full border border-white inline-block">
                  {item.number}
                </span>
                <h3 className="text-lg font-serif text-[#ffffff] font-medium pt-1">
                  {item.title}
                </h3>
                <p className="text-sm text-[#e0f2fe] font-light leading-relaxed italic font-serif">
                  &ldquo;{item.thought}&rdquo;
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
