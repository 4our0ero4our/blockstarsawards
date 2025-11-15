'use client';

import { useState, useEffect, useRef } from 'react';
import { FaMedal, FaLightbulb, FaUsers, FaScroll } from 'react-icons/fa';

interface CardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  isAnyCardHovered: boolean;
  isMobile: boolean;
  startAngle: number;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  index: number;
  cardRef: (el: HTMLDivElement | null) => void;
  isVisible: boolean;
}

const Card = ({ icon, title, description, isAnyCardHovered, isMobile, startAngle, onMouseEnter, onMouseLeave, index, cardRef, isVisible }: CardProps) => {
  return (
    <div 
      ref={cardRef}
      className={`group relative rounded-lg card-lift ${isMobile ? `mobile-card ${isVisible ? 'animate-in' : 'animate-out'}` : ''}`}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      {/* Desktop: Spinning border animation */}
      {!isMobile && (
        <div 
          className={`absolute inset-0 rounded-lg pointer-events-none trace-border-spin ${isAnyCardHovered ? 'paused' : ''}`}
          style={{
            background: 'conic-gradient(from 0deg, transparent 0deg, rgba(212, 175, 55, 0) 45deg, rgba(212, 175, 55, 0.9) 90deg, rgba(212, 175, 55, 0.9) 135deg, rgba(212, 175, 55, 0) 180deg, transparent 360deg)',
            borderRadius: '0.5rem',
            padding: '2px',
          }}
        >
          <div className="w-full h-full bg-black rounded-lg"></div>
        </div>
      )}

      {/* Glass morphism card */}
      <div 
        className="relative h-full rounded-lg p-6 md:p-8 backdrop-blur-md border border-[#D4AF37]/20 card-content transition-all duration-300"
        style={{
          background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.02) 100%)',
        }}
      >
        {/* Content */}
        <div className="relative z-10">
          {/* Icon */}
          <div className="text-[#D4AF37] mb-4 flex items-center justify-center md:justify-start">
            <div className="text-4xl md:text-5xl lg:text-6xl">
              {icon}
            </div>
          </div>

          {/* Title */}
          <h3 className="text-xl md:text-2xl font-bold text-white mb-3 md:mb-4 text-center md:text-left">
            {title}
          </h3>

          {/* Description */}
          <p className="text-white/80 text-sm md:text-base lg:text-lg leading-relaxed text-center md:text-left">
            {description}
          </p>
        </div>
      </div>

      {/* CSS for tracing border animation and card lift effect */}
      <style jsx>{`
        .card-lift {
          transform: translateY(0) scale(1);
          transition: transform 0.3s ease-out;
          box-shadow: 0 12px 40px rgba(0, 0, 0, 0.5), 0 0 20px rgba(212, 175, 55, 0.15);
        }
        
        .card-lift:hover {
          transform: translateY(-12px) scale(1.02);
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.6), 0 0 40px rgba(212, 175, 55, 0.3);
        }
        
        .card-content {
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
        }
        
        .card-lift:hover .card-content {
          box-shadow: 0 12px 48px rgba(0, 0, 0, 0.5), 0 0 30px rgba(212, 175, 55, 0.2);
        }
        
        /* Desktop: Spinning border animation */
        .trace-border-spin {
          animation: spinBorder 3s linear infinite;
        }
        
        .trace-border-spin.paused {
          animation-play-state: paused;
        }
        
        @keyframes spinBorder {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
        
        /* Mobile: Slide-in animations from bottom */
        @media (max-width: 767px) {
          .mobile-card.animate-out {
            transform: translateY(100%);
            opacity: 0;
            pointer-events: none;
          }
          
          .mobile-card.animate-in {
            animation: slideInFromBottom 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          }
          
          @keyframes slideInFromBottom {
            from {
              transform: translateY(100%);
              opacity: 0;
            }
            to {
              transform: translateY(0);
              opacity: 1;
            }
          }
        }
        
      `}</style>
    </div>
  );
};

export default function WhyBlockstarsExists() {
  const [isAnyCardHovered, setIsAnyCardHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [visibleCards, setVisibleCards] = useState<Set<number>>(new Set());
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Intersection Observer for mobile animations
  useEffect(() => {
    if (!isMobile) {
      // On desktop, all cards are visible immediately
      setVisibleCards(new Set([0, 1, 2, 3]));
      return;
    }

    const observers: IntersectionObserver[] = [];
    let timeoutId: number | null = null;

    timeoutId = window.setTimeout(() => {
      const initiallyVisible = new Set<number>();
      
      // First, check which cards are already in viewport
      cardRefs.current.forEach((card, index) => {
        if (!card) return;

        // Get bounding rect before any transforms
        const rect = card.getBoundingClientRect();
        const viewportHeight = window.innerHeight;
        
        // Check if card is in viewport (even if it will be translated off-screen)
        // We check the original position in the layout
        const isInViewport = rect.top < viewportHeight + 200 && rect.bottom > -200;
        
        if (isInViewport && index <= 1) {
          // Show first 2 cards if they're near viewport
          initiallyVisible.add(index);
        }
      });

      // Set initially visible cards
      if (initiallyVisible.size === 0) {
        initiallyVisible.add(0); // At least show first card
      }
      setVisibleCards(initiallyVisible);

      // Set up observers for all cards
      cardRefs.current.forEach((card, index) => {
        if (!card) return;

        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                setVisibleCards((prev) => {
                  const newSet = new Set(prev);
                  newSet.add(index);
                  return newSet;
                });
              }
            });
          },
          {
            threshold: 0.05, // Trigger when 5% of card is visible
            rootMargin: '200px 0px 200px 0px', // Extended margin to detect cards even when translated
          }
        );

        observer.observe(card);
        observers.push(observer);
      });
    }, 300);

    return () => {
      if (timeoutId !== null) {
        window.clearTimeout(timeoutId);
      }
      observers.forEach((observer) => observer.disconnect());
    };
  }, [isMobile]);

  const cards = [
    {
      icon: <FaMedal />,
      title: 'Recognition',
      description: 'Honoring the unsung heroes and their groundbreaking contributions to the ecosystem.',
      startAngle: 0, // Start from top
    },
    {
      icon: <FaLightbulb />,
      title: 'Inspiration',
      description: 'Celebrating success stories to motivate and ignite the next wave of innovators.',
      startAngle: 90, // Start from right
    },
    {
      icon: <FaUsers />,
      title: 'Connection',
      description: 'Fostering a powerful community by bringing together the brightest minds in Web3.',
      startAngle: 180, // Start from bottom
    },
    {
      icon: <FaScroll />,
      title: 'Legacy',
      description: 'Building a lasting record of achievement to document the evolution of the decentralized web.',
      startAngle: 270, // Start from left
    },
  ];

  return (
    <section className="relative w-full py-16 md:py-24 lg:py-32 overflow-hidden bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 md:mb-6">
            Why Blockstars Exists
          </h2>
          <p className="text-white/90 text-base sm:text-lg md:text-xl lg:text-2xl max-w-4xl mx-auto leading-relaxed">
            Our mission is simple: to spotlight and celebrate the real ones – the builders pushing Web3 forward even when no one is watching.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
          {cards.map((card, index) => (
            <Card
              key={index}
              icon={card.icon}
              title={card.title}
              description={card.description}
              isAnyCardHovered={isAnyCardHovered}
              isMobile={isMobile}
              startAngle={card.startAngle}
              onMouseEnter={() => setIsAnyCardHovered(true)}
              onMouseLeave={() => setIsAnyCardHovered(false)}
              index={index}
              cardRef={(el) => {
                cardRefs.current[index] = el;
              }}
              isVisible={visibleCards.has(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

