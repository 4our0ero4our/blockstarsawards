'use client';

import { FaArrowRight } from 'react-icons/fa';
import { useEffect, useRef } from 'react';

export default function CTA() {
  const particlesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!particlesRef.current) return;

    // Create animated particles
    const particleCount = 50;
    const particles: HTMLDivElement[] = [];

    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div');
      particle.className = 'absolute rounded-full bg-[#D4AF37]';
      particle.style.width = `${Math.random() * 3 + 1}px`;
      particle.style.height = particle.style.width;
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.top = `${Math.random() * 100}%`;
      particle.style.opacity = `${Math.random() * 0.5 + 0.2}`;
      particle.style.animation = `float ${Math.random() * 10 + 10}s infinite ease-in-out`;
      particle.style.animationDelay = `${Math.random() * 5}s`;
      particlesRef.current.appendChild(particle);
      particles.push(particle);
    }

    return () => {
      particles.forEach(particle => particle.remove());
    };
  }, []);

  return (
    <section 
      className="relative w-full py-16 md:py-24 lg:py-32 overflow-hidden"
      style={{
        background: `
          radial-gradient(circle at 20% 50%, rgba(212, 175, 55, 0.15) 0%, transparent 50%),
          radial-gradient(circle at 80% 80%, rgba(184, 134, 11, 0.15) 0%, transparent 50%),
          radial-gradient(circle at 40% 20%, rgba(139, 90, 43, 0.1) 0%, transparent 50%),
          linear-gradient(135deg, rgba(212, 175, 55, 0.05) 0%, rgba(101, 67, 33, 0.05) 100%),
          #000000
        `,
      }}
    >
      {/* Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(rgba(212, 175, 55, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(212, 175, 55, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
        }}
      />

      {/* Particles */}
      <div ref={particlesRef} className="absolute inset-0 pointer-events-none" />

      {/* Glassmorphism Container */}
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div 
          className="relative rounded-2xl md:rounded-3xl p-8 md:p-12 lg:p-16 backdrop-blur-md border border-white/10"
          style={{
            background: 'linear-gradient(135deg, rgba(10, 10, 10, 0.8) 0%, rgba(5, 5, 5, 0.9) 100%)',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.5), inset 0 0 1px rgba(212, 175, 55, 0.1)',
          }}
        >
          <div className="text-center relative z-10">
        {/* Decorative Icon */}
        <div className="flex justify-center mb-6">
          <div className="w-12 h-12 md:w-16 md:h-16 rounded-lg bg-[#D4AF37]/20 border border-[#D4AF37]/30 flex items-center justify-center rotate-45">
            <div className="w-6 h-6 md:w-8 md:h-8 rounded border-2 border-[#D4AF37] -rotate-45"></div>
          </div>
        </div>

        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 md:mb-6">
          Ready to Recognize
          <br />
          Excellence?
        </h2>

        {/* Description */}
        <p className="text-white/90 text-base sm:text-lg md:text-xl lg:text-2xl mb-8 md:mb-12 max-w-2xl mx-auto leading-relaxed">
          Join us in celebrating the real builders pushing Web3 forward. Nominate a deserving contributor or explore our award categories.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center">
          <button className="group relative w-full sm:w-auto px-8 md:px-12 py-4 md:py-5 rounded-lg font-semibold text-base md:text-lg text-white overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-[#D4AF37]/50">
            <span 
              className="absolute inset-0 bg-gradient-to-r from-[#D4AF37] via-[#C4A027] to-[#D4AF37] opacity-90 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                background: 'linear-gradient(135deg, #D4AF37 0%, #C4A027 50%, #D4AF37 100%)',
              }}
            ></span>
            <span className="relative z-10 flex items-center justify-center gap-2">
              Nominate a Blockstar
              <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </button>

          <button className="group relative w-full sm:w-auto px-8 md:px-12 py-4 md:py-5 rounded-lg font-semibold text-base md:text-lg text-white border-2 border-[#D4AF37] bg-transparent hover:bg-[#D4AF37]/10 transition-all duration-300 hover:scale-105">
            <span className="relative z-10 flex items-center justify-center gap-2">
              View Categories
              <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </button>
        </div>
        </div>
      </div>
      </div>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0) translateX(0);
            opacity: 0.2;
          }
          25% {
            transform: translateY(-20px) translateX(10px);
            opacity: 0.4;
          }
          50% {
            transform: translateY(-40px) translateX(-10px);
            opacity: 0.3;
          }
          75% {
            transform: translateY(-20px) translateX(5px);
            opacity: 0.5;
          }
        }
      `}</style>
    </section>
  );
}

