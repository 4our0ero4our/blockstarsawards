'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

export default function HowItAllBegan() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        setMousePosition({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        });
      }
    };

    const section = sectionRef.current;
    if (section) {
      section.addEventListener('mousemove', handleMouseMove);
      return () => section.removeEventListener('mousemove', handleMouseMove);
    }
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="relative w-full min-h-screen py-16 md:py-24 lg:py-15 overflow-hidden"
      style={{
        background: `
          radial-gradient(circle 500px at 75% bottom, 
            rgba(212, 175, 55, 0.95) 0%, 
            rgba(212, 175, 55, 0.9) 8%, 
            rgba(184, 134, 11, 0.75) 16%, 
            rgba(139, 90, 43, 0.55) 28%, 
            rgba(101, 67, 33, 0.35) 42%, 
            transparent 60%
          ),
          radial-gradient(ellipse 900px 1600px at 75% bottom, 
            rgba(139, 90, 43, 0.3) 0%, 
            rgba(101, 67, 33, 0.25) 25%, 
            rgba(50, 35, 20, 0.2) 50%, 
            transparent 75%
          ),
          radial-gradient(ellipse 400px 2400px at 75% 50%, 
            rgba(212, 175, 55, 0.6) 0%, 
            rgba(212, 175, 55, 0.55) 5%, 
            rgba(184, 134, 11, 0.5) 12%, 
            rgba(184, 134, 11, 0.45) 18%, 
            rgba(139, 90, 43, 0.38) 28%, 
            rgba(139, 90, 43, 0.3) 40%, 
            rgba(101, 67, 33, 0.22) 55%, 
            rgba(50, 35, 20, 0.15) 75%, 
            transparent 100%
          ),
          radial-gradient(ellipse 320px 2000px at 75% 35%, 
            rgba(212, 175, 55, 0.55) 0%, 
            rgba(212, 175, 55, 0.5) 8%, 
            rgba(184, 134, 11, 0.45) 16%, 
            rgba(139, 90, 43, 0.35) 30%, 
            rgba(139, 90, 43, 0.28) 45%, 
            rgba(101, 67, 33, 0.2) 65%, 
            transparent 85%
          ),
          radial-gradient(ellipse 220px 1600px at 75% 20%, 
            rgba(212, 175, 55, 0.5) 0%, 
            rgba(212, 175, 55, 0.45) 10%, 
            rgba(184, 134, 11, 0.4) 20%, 
            rgba(139, 90, 43, 0.3) 35%, 
            rgba(101, 67, 33, 0.2) 55%, 
            rgba(50, 35, 20, 0.12) 80%, 
            transparent 100%
          ),
          radial-gradient(ellipse 140px 1200px at 75% top, 
            rgba(212, 175, 55, 0.45) 0%, 
            rgba(212, 175, 55, 0.4) 12%, 
            rgba(184, 134, 11, 0.35) 25%, 
            rgba(139, 90, 43, 0.25) 45%, 
            rgba(101, 67, 33, 0.15) 70%, 
            transparent 100%
          ),
          radial-gradient(ellipse 1600px 1200px at 75% 50%, 
            rgba(139, 90, 43, 0.15) 0%, 
            rgba(101, 67, 33, 0.12) 30%, 
            rgba(50, 35, 20, 0.1) 60%, 
            transparent 85%
          ),
          linear-gradient(135deg, 
            rgba(10, 20, 15, 0.95) 0%, 
            rgba(5, 15, 10, 0.98) 50%, 
            #000000 100%
          )
        `,
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Section - Text Content */}
          <div className="relative z-10">
            {/* Golden illumination background - emanating from middle of paragraph */}
            <div 
              className="absolute inset-0 -z-10 rounded-lg pointer-events-none"
              style={{
                background: `
                  radial-gradient(ellipse 600px 800px at center 60%, 
                    rgba(212, 175, 55, 0.25) 0%, 
                    rgba(212, 175, 55, 0.2) 10%, 
                    rgba(184, 134, 11, 0.15) 20%, 
                    rgba(139, 90, 43, 0.12) 35%, 
                    rgba(101, 67, 33, 0.08) 50%, 
                    rgba(50, 35, 20, 0.05) 70%, 
                    transparent 100%
                  )
                `,
              }}
            />
            
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4">
              How It All Began
            </h2>
            <div className="w-20 h-1 bg-[#D4AF37] mb-8"></div>
            
            <div className="space-y-6 text-white/90 text-base sm:text-lg md:text-xl leading-relaxed relative z-10">
              <p>
                In the rapidly evolving world of Web3, we noticed something important was missing: 
                recognition for the real builders, the authentic creators who are pushing the boundaries 
                of what's possible in blockchain technology.
              </p>
              <p>
                The Blockstars Awards was born from a simple yet powerful idea: to celebrate those who 
                build with integrity, innovate with purpose, and contribute meaningfully to the Web3 ecosystem. 
                Our mission is to build a community that values excellence, fosters collaboration, and 
                recognizes the true pioneers shaping the future of decentralized technology.
              </p>
            </div>
          </div>

          {/* Right Section - Image with Spotlight Effect */}
          <div className="relative lg:h-[600px] xl:h-[700px] flex items-center justify-center">
            {/* Spotlight overlay effect */}
            <div 
              className="absolute inset-0 pointer-events-none"
              style={{
                background: `
                  radial-gradient(ellipse 600px 800px at center, 
                    rgba(212, 175, 55, 0.2) 0%, 
                    rgba(184, 134, 11, 0.15) 20%, 
                    rgba(139, 90, 43, 0.1) 40%, 
                    transparent 70%
                  )
                `,
              }}
            />
            
            {/* Image Container */}
            <div className="relative z-10 w-full h-full flex items-center justify-center">
              <Image
                src="/images/How_It_All_Began_Image.png"
                alt="How It All Began"
                width={800}
                height={600}
                className="w-full h-auto max-h-full object-contain"
                priority
              />
            </div>

            {/* Geometric Network Overlay - Decorative golden lines */}
            <div className="absolute inset-0 pointer-events-none z-20 opacity-30">
              <svg className="w-full h-full" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid meet">
                {/* Network lines */}
                <defs>
                  <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="rgba(212, 175, 55, 0.6)" />
                    <stop offset="100%" stopColor="rgba(184, 134, 11, 0.3)" />
                  </linearGradient>
                </defs>
                
                {/* Connection lines */}
                <line x1="100" y1="80" x2="200" y2="150" stroke="url(#goldGradient)" strokeWidth="1.5" />
                <line x1="200" y1="150" x2="350" y2="120" stroke="url(#goldGradient)" strokeWidth="1.5" />
                <line x1="350" y1="120" x2="500" y2="200" stroke="url(#goldGradient)" strokeWidth="1.5" />
                <line x1="500" y1="200" x2="650" y2="180" stroke="url(#goldGradient)" strokeWidth="1.5" />
                <line x1="150" y1="300" x2="300" y2="280" stroke="url(#goldGradient)" strokeWidth="1.5" />
                <line x1="300" y1="280" x2="450" y2="350" stroke="url(#goldGradient)" strokeWidth="1.5" />
                <line x1="450" y1="350" x2="600" y2="400" stroke="url(#goldGradient)" strokeWidth="1.5" />
                <line x1="200" y1="450" x2="400" y2="480" stroke="url(#goldGradient)" strokeWidth="1.5" />
                <line x1="400" y1="480" x2="550" y2="520" stroke="url(#goldGradient)" strokeWidth="1.5" />
                
                {/* Nodes/Spheres */}
                <circle cx="100" cy="80" r="4" fill="#D4AF37" opacity="0.8" />
                <circle cx="200" cy="150" r="4" fill="#D4AF37" opacity="0.8" />
                <circle cx="350" cy="120" r="5" fill="#D4AF37" opacity="0.9" />
                <circle cx="500" cy="200" r="4" fill="#D4AF37" opacity="0.8" />
                <circle cx="650" cy="180" r="4" fill="#D4AF37" opacity="0.8" />
                <circle cx="150" cy="300" r="4" fill="#D4AF37" opacity="0.8" />
                <circle cx="300" cy="280" r="5" fill="#D4AF37" opacity="0.9" />
                <circle cx="450" cy="350" r="4" fill="#D4AF37" opacity="0.8" />
                <circle cx="600" cy="400" r="4" fill="#D4AF37" opacity="0.8" />
                <circle cx="200" cy="450" r="4" fill="#D4AF37" opacity="0.8" />
                <circle cx="400" cy="480" r="5" fill="#D4AF37" opacity="0.9" />
                <circle cx="550" cy="520" r="4" fill="#D4AF37" opacity="0.8" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

