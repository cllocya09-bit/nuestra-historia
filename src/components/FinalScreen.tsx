import React, { useEffect, useRef, useState } from 'react';

interface FinalScreenProps {
  part1: string;
  part2: string;
  part3: string;
  signature: string;
}

export const FinalScreen: React.FC<FinalScreenProps> = ({
  part1,
  part2,
  part3,
  signature
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && step === 0) {
          setStep(1); // Show part 1
          
          const t1 = setTimeout(() => setStep(2), 2200); // Show part 2 after pause
          const t2 = setTimeout(() => setStep(3), 4600); // Show part 3 after another pause
          const t3 = setTimeout(() => setStep(4), 6200); // Show signature

          return () => {
            clearTimeout(t1);
            clearTimeout(t2);
            clearTimeout(t3);
          };
        }
      },
      { threshold: 0.4 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, [step]);

  return (
    <section 
      ref={containerRef}
      id="pantalla-final" 
      className="relative min-h-[90vh] sm:min-h-screen w-full bg-gradient-to-b from-[#0c284f] via-[#103a6e] to-[#0a2347] flex flex-col items-center justify-center text-center px-6 py-20 overflow-hidden select-none border-t-2 border-[#38bdf8]/40"
    >
      {/* Radiant celestial center glow */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,_rgba(125,211,252,0.25)_0%,_transparent_60%)]" />

      <div className="max-w-xl mx-auto flex flex-col items-center space-y-12 z-10">
        {/* Line 1: Gracias por cada momento */}
        <div 
          className={`transition-all duration-1000 transform ${
            step >= 1 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <p className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#ffffff] font-light tracking-wide drop-shadow-[0_4px_20px_rgba(2,132,199,0.6)]">
            {part1}
          </p>
        </div>

        {/* Line 2: Hay algo más que quiero decirte... */}
        <div 
          className={`transition-all duration-1000 delay-300 transform ${
            step >= 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <p className="text-xl sm:text-2xl font-serif text-[#bae6fd] font-light tracking-wider italic">
            {part2}
          </p>
        </div>

        {/* Line 3: Pero esta vez prefiero hacerlo mirándote a los ojos. */}
        <div 
          className={`transition-all duration-1000 delay-300 transform ${
            step >= 3 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div className="w-20 h-[2.5px] bg-gradient-to-r from-transparent via-[#7dd3fc] to-transparent mx-auto my-6" />
          <p className="text-2xl sm:text-3xl md:text-4xl font-serif text-[#ffffff] font-light leading-relaxed max-w-lg">
            {part3}
          </p>
        </div>

        {/* Signature: — Christian */}
        <div 
          className={`pt-8 transition-all duration-1000 delay-500 transform ${
            step >= 4 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <p className="text-lg sm:text-xl font-serif tracking-[0.25em] text-[#0c2b54] font-bold bg-[#7dd3fc] px-8 py-2 rounded-full border-2 border-white shadow-xl">
            {signature}
          </p>
        </div>
      </div>
    </section>
  );
};
