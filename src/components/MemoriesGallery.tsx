import React from 'react';
import { PhotoMemory } from '../types';
import { ImageWithFallback } from './ImageWithFallback';
import { Calendar, MapPin, Sparkles } from 'lucide-react';

interface MemoriesGalleryProps {
  memories: PhotoMemory[];
}

export const MemoriesGallery: React.FC<MemoriesGalleryProps> = ({ memories }) => {
  return (
    <section id="galeria-recuerdos" className="w-full py-16 px-4 sm:px-6 md:px-12 max-w-5xl mx-auto space-y-24 sm:space-y-28 relative z-10">
      {memories.map((mem) => {
        // Estilo Polaroid: Cuadrado / Vertical estilo foto instantánea
        if (mem.layoutType === 'polaroid') {
          return (
            <div
              key={mem.id}
              id={`memory-${mem.number}`}
              className="flex flex-col items-center justify-center my-10"
            >
              <div className="polaroid-card p-4 sm:p-6 pb-9 rounded-sm max-w-sm sm:max-w-md w-full rotate-[-1.5deg] hover:rotate-0 transition-all duration-500 border-4 border-[#7dd3fc] bg-[#f0f9ff] shadow-2xl shadow-[#021f42]/70">
                {/* Cinta adhesiva decorativa */}
                <div className="w-28 h-7 mx-auto -mt-7 mb-3 bg-[#7dd3fc]/90 backdrop-blur-sm border border-[#bae6fd] shadow-md transform -rotate-1 rounded-xs" />
                
                <ImageWithFallback
                  src={mem.image}
                  fallbackSrc={mem.fallbackImage}
                  alt={mem.title}
                  aspectRatio="aspect-[4/5] sm:aspect-square"
                  containerClassName="rounded-xs overflow-hidden border-2 border-[#38bdf8]/40"
                />
                
                <div className="mt-5 text-center px-2">
                  <div className="flex justify-between items-center text-xs tracking-widest text-[#0369a1] uppercase mb-1.5 font-bold">
                    <span className="bg-[#bae6fd] px-2.5 py-0.5 rounded text-[#0c2b54]">Nº {mem.number}</span>
                    {mem.date && <span className="text-[#0284c7]">{mem.date}</span>}
                  </div>
                  <h4 className="text-xl sm:text-2xl font-serif font-bold text-[#0c2b54] mb-1">
                    {mem.title}
                  </h4>
                  <p className="text-sm text-[#1e3a5f] font-light leading-relaxed">
                    {mem.caption}
                  </p>
                  {mem.accentNote && (
                    <div className="mt-3 text-xs italic font-serif text-[#0284c7] font-semibold">
                      &ldquo;{mem.accentNote}&rdquo;
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        }

        // Estilo Tarjeta Vertical / Retrato Elegante (apto para fotos verticales de celular)
        if (mem.layoutType === 'portrait-card' || mem.layoutType === 'cinematic-full') {
          return (
            <div
              key={mem.id}
              id={`memory-${mem.number}`}
              className="max-w-2xl mx-auto rounded-3xl overflow-hidden border-2 border-[#7dd3fc] bg-[#103768]/95 shadow-2xl shadow-[#022c5e]/80 transition-all duration-700 hover:border-[#bae6fd]"
            >
              {/* Contenedor adaptado a fotos verticales/retratos */}
              <div className="p-4 sm:p-6 pb-2">
                <div className="relative w-full max-w-lg mx-auto rounded-2xl overflow-hidden border border-[#38bdf8]/50 shadow-inner bg-[#0c2a52]">
                  <ImageWithFallback
                    src={mem.image}
                    fallbackSrc={mem.fallbackImage}
                    alt={mem.title}
                    aspectRatio="aspect-[3/4] sm:aspect-[4/5]"
                    containerClassName="w-full"
                    kenBurns={true}
                  />
                  {mem.location && (
                    <div className="absolute bottom-3 right-3 px-3.5 py-1.5 rounded-full bg-[#0c2b54]/90 backdrop-blur-md border border-[#7dd3fc] text-xs text-[#f0f9ff] flex items-center gap-1.5 shadow-lg font-medium">
                      <MapPin className="w-3.5 h-3.5 text-[#7dd3fc]" />
                      {mem.location}
                    </div>
                  )}
                </div>
              </div>

              {/* Información y pie de foto */}
              <div className="p-6 sm:p-8 pt-4 space-y-3">
                <div className="flex items-center gap-3">
                  <span className="px-3.5 py-1 rounded-full bg-[#7dd3fc] text-[#0c2b54] border border-[#ffffff] text-xs font-serif tracking-[0.25em] uppercase font-bold shadow-md">
                    Recuerdo {mem.number}
                  </span>
                  {mem.date && (
                    <span className="text-xs text-[#e0f2fe] font-medium flex items-center gap-1 bg-[#133d73]/80 px-3 py-1 rounded-full border border-[#38bdf8]/40">
                      • {mem.date}
                    </span>
                  )}
                </div>
                
                <h3 className="text-2xl sm:text-3xl font-serif text-[#ffffff] drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)] font-medium">
                  {mem.title}
                </h3>
                
                <p className="text-base sm:text-lg text-[#e0f2fe] font-light leading-relaxed">
                  {mem.caption}
                </p>
                
                {mem.accentNote && (
                  <div className="mt-4 inline-flex items-center gap-2 text-xs text-[#f0f9ff] tracking-wider italic font-serif bg-[#1a4f94] px-4 py-2 rounded-full border border-[#7dd3fc] w-fit shadow-md">
                    <Sparkles className="w-4 h-4 text-[#7dd3fc]" />
                    {mem.accentNote}
                  </div>
                )}
              </div>
            </div>
          );
        }

        if (mem.layoutType === 'split-right') {
          return (
            <div
              key={mem.id}
              id={`memory-${mem.number}`}
              className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-center bg-[#103768]/85 p-5 sm:p-8 rounded-3xl border-2 border-[#38bdf8]/50 backdrop-blur-sm shadow-2xl shadow-[#02244c]/60"
            >
              {/* Texto en columna izquierda */}
              <div className="md:col-span-6 flex flex-col justify-center order-2 md:order-1 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="text-4xl sm:text-5xl font-serif text-[#7dd3fc] font-bold drop-shadow-[0_2px_10px_rgba(56,189,248,0.6)]">
                    {mem.number}
                  </span>
                  <div className="h-[2.5px] w-16 bg-gradient-to-r from-[#7dd3fc] to-transparent" />
                  {mem.date && (
                    <span className="text-xs uppercase tracking-wider text-[#0c2b54] bg-[#7dd3fc] font-bold flex items-center gap-1.5 px-3 py-1 rounded-full border border-white shadow-sm">
                      <Calendar className="w-3.5 h-3.5 text-[#0c2b54]" />
                      {mem.date}
                    </span>
                  )}
                </div>

                <h3 className="text-2xl sm:text-3xl font-serif text-[#ffffff] leading-snug drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)] font-medium">
                  {mem.title}
                </h3>

                <p className="text-base text-[#e0f2fe] font-light leading-relaxed">
                  {mem.caption}
                </p>

                {mem.quote && (
                  <blockquote className="pl-4 border-l-4 border-[#7dd3fc] text-sm italic font-serif text-[#bae6fd] bg-[#0c2b54]/60 py-2.5 rounded-r-lg">
                    &ldquo;{mem.quote}&rdquo;
                  </blockquote>
                )}
              </div>

              {/* Columna de foto adaptada a formato vertical (3:4) */}
              <div className="md:col-span-6 order-1 md:order-2 flex justify-center">
                <div className="relative w-full max-w-sm rounded-2xl overflow-hidden border-2 border-[#7dd3fc] shadow-2xl group bg-[#0d2a52]">
                  <ImageWithFallback
                    src={mem.image}
                    fallbackSrc={mem.fallbackImage}
                    alt={mem.title}
                    aspectRatio="aspect-[3/4]"
                    containerClassName="w-full"
                  />
                  {mem.location && (
                    <div className="absolute bottom-3 right-3 px-3.5 py-1.5 rounded-full bg-[#0c2b54]/90 backdrop-blur-md border border-[#7dd3fc] text-xs text-[#f0f9ff] flex items-center gap-1.5 shadow-lg font-medium">
                      <MapPin className="w-3.5 h-3.5 text-[#7dd3fc]" />
                      {mem.location}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        }

        // Split Left: Foto vertical a la izquierda, Texto a la derecha
        return (
          <div
            key={mem.id}
            id={`memory-${mem.number}`}
            className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-center bg-[#103768]/85 p-5 sm:p-8 rounded-3xl border-2 border-[#38bdf8]/50 backdrop-blur-sm shadow-2xl shadow-[#02244c]/60"
          >
            {/* Columna de foto vertical */}
            <div className="md:col-span-6 flex justify-center">
              <div className="relative w-full max-w-sm rounded-2xl overflow-hidden border-2 border-[#7dd3fc] shadow-2xl group bg-[#0d2a52]">
                <ImageWithFallback
                  src={mem.image}
                  fallbackSrc={mem.fallbackImage}
                  alt={mem.title}
                  aspectRatio="aspect-[3/4]"
                  containerClassName="w-full"
                />
                {mem.location && (
                  <div className="absolute bottom-3 left-3 px-3.5 py-1.5 rounded-full bg-[#0c2b54]/90 backdrop-blur-md border border-[#7dd3fc] text-xs text-[#f0f9ff] flex items-center gap-1.5 shadow-lg font-medium">
                    <MapPin className="w-3.5 h-3.5 text-[#7dd3fc]" />
                    {mem.location}
                  </div>
                )}
              </div>
            </div>

            {/* Texto en columna derecha */}
            <div className="md:col-span-6 flex flex-col justify-center space-y-4">
              <div className="flex items-center gap-3">
                <span className="text-4xl sm:text-5xl font-serif text-[#7dd3fc] font-bold drop-shadow-[0_2px_10px_rgba(56,189,248,0.6)]">
                  {mem.number}
                </span>
                <div className="h-[2.5px] w-16 bg-gradient-to-r from-[#7dd3fc] to-transparent" />
                {mem.date && (
                  <span className="text-xs uppercase tracking-wider text-[#0c2b54] bg-[#7dd3fc] font-bold flex items-center gap-1.5 px-3 py-1 rounded-full border border-white shadow-sm">
                    <Calendar className="w-3.5 h-3.5 text-[#0c2b54]" />
                    {mem.date}
                  </span>
                )}
              </div>

              <h3 className="text-2xl sm:text-3xl font-serif text-[#ffffff] leading-snug drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)] font-medium">
                {mem.title}
              </h3>

              <p className="text-base text-[#e0f2fe] font-light leading-relaxed">
                {mem.caption}
              </p>

              {mem.quote && (
                <blockquote className="pl-4 border-l-4 border-[#7dd3fc] text-sm italic font-serif text-[#bae6fd] bg-[#0c2b54]/60 py-2.5 rounded-r-lg">
                  &ldquo;{mem.quote}&rdquo;
                </blockquote>
              )}
            </div>
          </div>
        );
      })}
    </section>
  );
};
