 'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

// Floating particles component
const FloatingParticle = ({ delay, duration, startX, startY }: { delay: number; duration: number; startX: number; startY: number }) => {
  return (
    <div
      className="absolute w-1 h-1 bg-[#D4AF37] rounded-full opacity-40"
      style={{
        left: `${startX}%`,
        top: `${startY}%`,
        animation: `float ${duration}s ease-in-out infinite`,
        animationDelay: `${delay}s`,
      }}
    />
  );
};

// Spotlight glow effect
const SpotlightGlow = () => {
  return (
    <div 
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] md:w-[1200px] md:h-[1200px] opacity-20 blur-3xl pointer-events-none"
      style={{
        background: 'radial-gradient(circle, rgba(212,175,55,0.6) 0%, rgba(212,175,55,0.2) 40%, transparent 70%)',
        animation: 'pulse 4s ease-in-out infinite',
      }}
    />
  );
};

export default function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (heroRef.current) {
        const rect = heroRef.current.getBoundingClientRect();
        setMousePosition({
          x: ((e.clientX - rect.left) / rect.width - 0.5) * 20,
          y: ((e.clientY - rect.top) / rect.height - 0.5) * 20,
        });
      }
    };

    const hero = heroRef.current;
    if (hero) {
      hero.addEventListener('mousemove', handleMouseMove);
      return () => hero.removeEventListener('mousemove', handleMouseMove);
    }
  }, []);

  // Generate particles (fewer on mobile for performance)
  const [isMobile, setIsMobile] = useState(false);
  
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const particleCount = isMobile ? 12 : 20;
  const particles = Array.from({ length: particleCount }, (_, i) => ({
    id: i,
    delay: Math.random() * 5,
    duration: 3 + Math.random() * 4,
    startX: Math.random() * 100,
    startY: Math.random() * 100,
  }));

  return (
    <section 
      ref={heroRef}
      className="relative w-full bg-[#0A0A0A] overflow-hidden"
      style={{ height: 'calc(100vh - 4rem)', minHeight: 'calc(100vh - 4rem)', marginTop: '4rem' }}
    >
      {/* Animated background elements */}
      <SpotlightGlow />
      
      {/* Floating particles */}
      {particles.map((particle) => (
        <FloatingParticle
          key={particle.id}
          delay={particle.delay}
          duration={particle.duration}
          startX={particle.startX}
          startY={particle.startY}
        />
      ))}

      {/* Geometric shapes - subtle background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div 
          className="absolute top-20 left-10 w-32 h-32 md:w-48 md:h-48 border border-[#D4AF37] opacity-10 rotate-45"
          style={{
            animation: 'float 6s ease-in-out infinite',
            transform: `translate(${mousePosition.x * 0.1}px, ${mousePosition.y * 0.1}px)`,
          }}
        />
        <div 
          className="absolute bottom-20 right-10 w-24 h-24 md:w-40 md:h-40 border border-[#D4AF37] opacity-10 rotate-12 rounded-full"
          style={{
            animation: 'float 8s ease-in-out infinite reverse',
            transform: `translate(${mousePosition.x * -0.1}px, ${mousePosition.y * -0.1}px)`,
          }}
        />
        <div 
          className="absolute top-1/2 right-20 w-16 h-16 md:w-24 md:h-24 border border-[#D4AF37] opacity-10 rotate-45"
          style={{
            animation: 'float 7s ease-in-out infinite',
            transform: `translate(${mousePosition.x * 0.15}px, ${mousePosition.y * 0.15}px)`,
          }}
        />
      </div>

      {/* Trophy Image - Background Layer */}
      <div 
        className="absolute inset-0 flex items-center justify-center"
        style={{
          transform: `translate(${mousePosition.x * 0.3}px, ${mousePosition.y * 0.3}px)`,
          transition: 'transform 0.1s ease-out',
          animation: 'fadeInScale 1.5s ease-out',
        }}
      >
        <div className="relative w-full h-full max-w-5xl md:max-w-6xl lg:max-w-7xl xl:max-w-8xl flex items-end justify-center">
          {/* Glow behind trophy */}
          <div 
            className="absolute inset-0 bg-[#D4AF37] opacity-20 blur-3xl -z-10"
            style={{
              animation: 'glow 3s ease-in-out infinite alternate',
            }}
          />
          <Image
            src="/images/Award_illuminated_design_1-removebg-preview.png"
            alt="Golden Trophy Award"
            width={1200}
            height={1000}
            className="w-full h-auto max-h-[95vh] object-contain object-bottom drop-shadow-2xl"
            priority
            style={{
              filter: 'drop-shadow(0 0 40px rgba(212,175,55,0.4))',
            }}
          />
        </div>
      </div>

      {/* Text Content - Overlay Layer */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center z-20 px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div 
          className="space-y-3 sm:space-y-4 md:space-y-6 max-w-4xl"
          style={{
            animation: 'fadeInUp 1s ease-out 0.3s both',
          }}
        >
          {/* Main Title */}
          <h1 className="text-5xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl font-bold text-white leading-tight tracking-tight">
            The Web3 Awards
            <br />
            <span className="block mt-1 sm:mt-2">for Real Builders</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-lg md:text-xl lg:text-2xl xl:text-3xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            Recognizing authentic creators, leaders, and innovators pushing blockchain forward
          </p>

          {/* CTA Buttons */}
          <div 
            className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 md:gap-6 pt-4 sm:pt-6 md:pt-8"
            style={{
              animation: 'fadeInUp 1s ease-out 0.6s both',
            }}
          >
            <button className="bg-[#D4AF37] text-black hover:bg-[#C4A027] px-6 sm:px-8 md:px-10 lg:px-12 py-2.5 sm:py-3 md:py-4 lg:py-5 rounded-md font-bold text-xs sm:text-sm md:text-base lg:text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-[0_0_30px_rgba(212,175,55,0.5)] w-full sm:w-auto min-w-[180px] sm:min-w-[200px] cursor-pointer">
              Nominate a Blockstar
            </button>
            <button className="bg-transparent border-2 border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black px-6 sm:px-8 md:px-10 lg:px-12 py-2.5 sm:py-3 md:py-4 lg:py-5 rounded-md font-bold text-xs sm:text-sm md:text-base lg:text-lg transition-all duration-300 transform hover:scale-105 w-full sm:w-auto min-w-[180px] sm:min-w-[200px] cursor-pointer">
              View Categories
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
