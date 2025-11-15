'use client';

import { useState, useEffect, useRef } from 'react';
import { 
  FaUserPlus, 
  FaLayerGroup, 
  FaVoteYea, 
  FaTrophy 
} from 'react-icons/fa';

export default function HowItWorks() {
  const [isMobile, setIsMobile] = useState(false);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const iconRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [visibleCards, setVisibleCards] = useState<Set<number>>(new Set());
  const lineRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Update connector line positions on mobile
  useEffect(() => {
    if (!isMobile) return;

    const updateLinePositions = () => {
      lineRefs.current.forEach((line, index) => {
        if (!line || !iconRefs.current[index] || !cardRefs.current[index]) return;

        const icon = iconRefs.current[index];
        const card = cardRefs.current[index];
        
        if (!icon || !card) return;

        const iconRect = icon.getBoundingClientRect();
        const cardRect = card.getBoundingClientRect();
        const containerRect = line.parentElement?.getBoundingClientRect();

        if (!containerRect) return;

        // Calculate positions relative to container
        const iconCenterY = iconRect.top + iconRect.height / 2 - containerRect.top;
        const cardLeft = cardRect.left - containerRect.left;
        const iconRight = iconRect.right - containerRect.left;

        // Position line from icon right to card left
        line.style.top = `${iconCenterY}px`;
        line.style.left = `${iconRight}px`;
        line.style.width = `${cardLeft - iconRight}px`;
      });
    };

    // Wait for DOM to be ready
    const timeoutId = window.setTimeout(() => {
      updateLinePositions();
    }, 300);

    window.addEventListener('resize', updateLinePositions);
    window.addEventListener('scroll', updateLinePositions);

    return () => {
      if (timeoutId !== null) {
        window.clearTimeout(timeoutId);
      }
      window.removeEventListener('resize', updateLinePositions);
      window.removeEventListener('scroll', updateLinePositions);
    };
  }, [isMobile]);

  // Intersection Observer for animations
  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    let timeoutId: number | null = null;

    timeoutId = window.setTimeout(() => {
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
                observer.unobserve(card);
              }
            });
          },
          {
            threshold: 0.2,
            rootMargin: '0px 0px -50px 0px',
          }
        );

        observer.observe(card);
        observers.push(observer);
      });
    }, 200);

    return () => {
      if (timeoutId !== null) {
        window.clearTimeout(timeoutId);
      }
      observers.forEach((observer) => observer.disconnect());
    };
  }, []);

  const steps = [
    {
      number: '01',
      icon: FaUserPlus,
      title: 'Nominations',
      description: 'Open to all. Anyone can nominate a deserving contributor from the community.',
    },
    {
      number: '02',
      icon: FaLayerGroup,
      title: 'Categories',
      description: 'Recognizing excellence across builders, creators, developers, community leaders, and more.',
    },
    {
      number: '03',
      icon: FaVoteYea,
      title: 'Voting',
      description: 'A transparent, community-driven process with verifiable on-chain results.',
    },
    {
      number: '04',
      icon: FaTrophy,
      title: 'Awards Ceremony',
      description: 'Winners receive physical trophies, exclusive NFT awards, and on-chain proof of victory.',
    },
  ];

  return (
    <section className="relative w-full py-16 md:py-24 lg:py-32 overflow-hidden bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 md:mb-6">
            How It Works
          </h2>
          <p className="text-white/90 text-base sm:text-lg md:text-xl lg:text-2xl max-w-4xl mx-auto leading-relaxed">
            A clear and transparent process to honor the best in the ecosystem.
          </p>
        </div>

        {/* Progress Bar with Cards */}
        <div className={isMobile ? 'flex flex-row gap-6 relative' : 'flex flex-col'}>
          {/* Progress Bar */}
          <div className={isMobile ? 'flex-shrink-0 relative w-20' : 'relative mb-8 w-full'}>
            {/* Connecting Line (Vertical on mobile, horizontal on desktop) */}
            <div 
              className={isMobile 
                ? 'absolute left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2 bg-[#D4AF37]/30' 
                : 'absolute left-0 right-0 top-1/2 h-0.5 -translate-y-1/2 bg-[#D4AF37]/30'
              }
            />

            {/* Icons Container */}
            <div 
              className={isMobile 
                ? 'flex flex-col justify-between h-full min-h-[400px] py-2' 
                : 'flex flex-row justify-between items-center'
              }
              id="icons-container"
            >
              {steps.map((step, index) => {
                const IconComponent = step.icon;
                return (
                    <div
                      key={index}
                      ref={(el) => {
                        iconRefs.current[index] = el;
                      }}
                      className={isMobile 
                        ? 'relative flex items-center justify-center mb-12 last:mb-0' 
                        : 'relative flex items-center justify-center'
                      }
                      id={`icon-${index}`}
                    >
                      {/* Icon Circle */}
                      <div 
                        className="relative z-10 w-12 h-12 md:w-16 md:h-16 rounded-full bg-[#D4AF37]/20 border-2 border-[#D4AF37] flex items-center justify-center transition-all duration-300 hover:scale-110"
                      style={{
                        animation: visibleCards.has(index) 
                          ? 'fadeInUp 0.6s ease-out forwards' 
                          : undefined,
                        animationDelay: `${index * 0.1}s`,
                        opacity: visibleCards.has(index) ? 1 : 0,
                      }}
                    >
                      <IconComponent className="text-[#D4AF37] text-xl md:text-2xl" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Horizontal connecting lines from icons to cards (mobile only) */}
          {isMobile && steps.map((step, index) => (
            <div
              key={`line-${index}`}
              ref={(el) => {
                lineRefs.current[index] = el;
              }}
              className="absolute hidden md:hidden mobile-connector-line"
              data-icon-index={index}
              style={{
                height: '0.5px',
                background: '#D4AF37',
                opacity: 0.3,
                zIndex: 5,
              }}
            />
          ))}

          {/* Cards Container */}
          <div className={isMobile 
            ? 'flex-1 grid grid-cols-1 gap-4 relative' 
            : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8'
          }>
            {steps.map((step, index) => {
              const IconComponent = step.icon;
              return (
                <div
                  key={index}
                  ref={(el) => {
                    cardRefs.current[index] = el;
                  }}
                  className="group relative rounded-lg p-6 md:p-8 backdrop-blur-md border border-[#D4AF37]/20 transition-all duration-300 hover:border-[#D4AF37]/40 hover:shadow-lg hover:shadow-[#D4AF37]/20 card-slide-up"
                  style={{
                    background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.02) 100%)',
                    animation: visibleCards.has(index) 
                      ? 'fadeInUp 0.6s ease-out forwards' 
                      : undefined,
                    animationDelay: `${index * 0.15}s`,
                    opacity: visibleCards.has(index) ? 1 : 0,
                  }}
                  id={`card-${index}`}
                >
                  {/* Step Number */}
                  <div className="absolute top-4 right-4 md:top-6 md:right-6">
                    <span className="text-white/20 text-4xl md:text-5xl lg:text-6xl font-bold">
                      {step.number}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="relative z-10">
                    {/* Title */}
                    <h3 className="text-xl md:text-2xl font-bold text-white mb-3 md:mb-4">
                      {step.title}
                    </h3>

                    {/* Description */}
                    <p className="text-white/80 text-sm md:text-base lg:text-lg leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .card-slide-up:hover {
          transform: translateY(-4px);
        }

        /* Mobile connector lines */
        @media (max-width: 767px) {
          .mobile-connector-line {
            display: block !important;
          }
        }
      `}</style>
    </section>
  );
}

