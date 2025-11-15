'use client';

import { FaTrophy, FaXTwitter, FaDiscord, FaYoutube } from 'react-icons/fa6';
import { FaInstagram } from 'react-icons/fa';
import { useEffect, useRef } from 'react';

export default function Footer() {
  const particlesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!particlesRef.current) return;

    // Create animated particles
    const particleCount = 40;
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
    <footer 
      className="relative w-full py-12 md:py-16 lg:py-20 overflow-hidden border-t border-[#D4AF37]/10"
      style={{
        background: `
          radial-gradient(circle at 20% 50%, rgba(212, 175, 55, 0.12) 0%, transparent 50%),
          radial-gradient(circle at 80% 80%, rgba(184, 134, 11, 0.12) 0%, transparent 50%),
          radial-gradient(circle at 40% 20%, rgba(139, 90, 43, 0.08) 0%, transparent 50%),
          linear-gradient(135deg, rgba(212, 175, 55, 0.04) 0%, rgba(101, 67, 33, 0.04) 100%),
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
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div 
          className="relative rounded-2xl md:rounded-3xl p-8 md:p-12 lg:p-16 backdrop-blur-md border border-white/10"
          style={{
            background: 'linear-gradient(135deg, rgba(10, 10, 10, 0.8) 0%, rgba(5, 5, 5, 0.9) 100%)',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.5), inset 0 0 1px rgba(212, 175, 55, 0.1)',
          }}
        >
          <div className="relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 md:gap-12 mb-8 md:mb-12">
          {/* Branding Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <FaTrophy className="text-[#D4AF37] text-2xl md:text-3xl" />
              <span className="text-[#D4AF37] text-xl md:text-2xl font-semibold">
                Blockstars Awards
              </span>
            </div>
            <p className="text-white/70 text-sm md:text-base leading-relaxed max-w-md">
              A sleek and modern platform designed to recognize and celebrate the real builders pushing Web3 forward, 
              honoring those who create with integrity and innovate with purpose in the decentralized ecosystem.
            </p>
          </div>

          {/* Pages Section */}
          <div>
            <h3 className="text-white font-semibold text-sm md:text-base mb-4 uppercase tracking-wider">
              Pages
            </h3>
            <ul className="space-y-3">
              <li>
                <a 
                  href="#how-it-works" 
                  className="text-white/70 hover:text-[#D4AF37] text-sm md:text-base transition-colors duration-200"
                >
                  How It Works
                </a>
              </li>
              <li>
                <a 
                  href="#mission" 
                  className="text-white/70 hover:text-[#D4AF37] text-sm md:text-base transition-colors duration-200"
                >
                  Mission
                </a>
              </li>
              <li>
                <a 
                  href="#vision" 
                  className="text-white/70 hover:text-[#D4AF37] text-sm md:text-base transition-colors duration-200"
                >
                  Vision
                </a>
              </li>
              <li>
                <a 
                  href="#nominate" 
                  className="text-white/70 hover:text-[#D4AF37] text-sm md:text-base transition-colors duration-200"
                >
                  Nominate
                </a>
              </li>
              <li>
                <a 
                  href="#categories" 
                  className="text-white/70 hover:text-[#D4AF37] text-sm md:text-base transition-colors duration-200"
                >
                  Categories
                </a>
              </li>
            </ul>
          </div>

          {/* Resources Section */}
          <div>
            <h3 className="text-white font-semibold text-sm md:text-base mb-4 uppercase tracking-wider">
              Resources
            </h3>
            <ul className="space-y-3">
              <li>
                <a 
                  href="#faq" 
                  className="text-white/70 hover:text-[#D4AF37] text-sm md:text-base transition-colors duration-200"
                >
                  FAQ
                </a>
              </li>
              <li>
                <a 
                  href="#guidelines" 
                  className="text-white/70 hover:text-[#D4AF37] text-sm md:text-base transition-colors duration-200"
                >
                  Guidelines
                </a>
              </li>
              <li>
                <a 
                  href="#terms" 
                  className="text-white/70 hover:text-[#D4AF37] text-sm md:text-base transition-colors duration-200"
                >
                  Terms
                </a>
              </li>
              <li>
                <a 
                  href="#privacy" 
                  className="text-white/70 hover:text-[#D4AF37] text-sm md:text-base transition-colors duration-200"
                >
                  Privacy
                </a>
              </li>
            </ul>
          </div>

          {/* Social Media Section */}
          <div>
            <h3 className="text-white font-semibold text-sm md:text-base mb-4 uppercase tracking-wider">
              Social Media
            </h3>
            <ul className="space-y-3">
              <li>
                <a 
                  href="#" 
                  className="text-white/70 hover:text-[#D4AF37] text-sm md:text-base transition-colors duration-200 flex items-center gap-2"
                >
                  <FaXTwitter className="text-base" />
                  X (Twitter)
                </a>
              </li>
              <li>
                <a 
                  href="#" 
                  className="text-white/70 hover:text-[#D4AF37] text-sm md:text-base transition-colors duration-200 flex items-center gap-2"
                >
                  <FaInstagram className="text-base" />
                  Instagram
                </a>
              </li>
              <li>
                <a 
                  href="#" 
                  className="text-white/70 hover:text-[#D4AF37] text-sm md:text-base transition-colors duration-200 flex items-center gap-2"
                >
                  <FaDiscord className="text-base" />
                  Discord
                </a>
              </li>
              <li>
                <a 
                  href="#" 
                  className="text-white/70 hover:text-[#D4AF37] text-sm md:text-base transition-colors duration-200 flex items-center gap-2"
                >
                  <FaYoutube className="text-base" />
                  Youtube
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright Section */}
        <div className="pt-8 border-t border-white/10">
          <p className="text-white/50 text-xs md:text-sm text-center md:text-left">
            © {new Date().getFullYear()} Blockstars Awards. All rights reserved.
          </p>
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
    </footer>
  );
}

