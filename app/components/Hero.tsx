 'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

// Floating particles component with mouse tracking
const FloatingParticle = ({ 
  id, 
  mouseX, 
  mouseY, 
  mouseActive,
  rowIndex,
  positionInRow,
  containerWidth, 
  containerHeight 
}: { 
  id: number; 
  mouseX: number; 
  mouseY: number;
  mouseActive: boolean;
  rowIndex: number;
  positionInRow: number;
  containerWidth: number;
  containerHeight: number;
}) => {
  const particleRef = useRef<HTMLDivElement>(null);
  const positionRef = useRef({ x: Math.random() * 100, y: Math.random() * 100 });
  const velocityRef = useRef({ x: 0, y: 0 });
  const mousePosRef = useRef({ x: mouseX, y: mouseY });
  
  // Row-based positioning: rows further back are further from mouse
  const rowDistance = rowIndex * 12 + 8; // Each row is 12px further back, starting at 8px (better spacing)
  
  // Spacing within row: distribute particles evenly around the circle
  const particlesPerRow = 10; // Particles per row for even distribution
  const angleInRow = (positionInRow / particlesPerRow) * Math.PI * 2;
  const baseAngle = useRef(angleInRow + (Math.random() - 0.5) * 0.2); // Base angle with slight variation
  const offsetDistance = useRef(rowDistance + (Math.random() - 0.5) * 2); // Distance based on row + small variation
  const speed = useRef(0.015 + Math.random() * 0.01); // Slower, more sluggish

  // Independent movement when mouse is idle
  const wanderTargetRef = useRef({ x: Math.random() * 100, y: Math.random() * 100 });
  const wanderAngleRef = useRef(Math.random() * Math.PI * 2);
  const wanderSpeedRef = useRef(0.5 + Math.random() * 0.5); // Different speed for each particle
  const lastWanderUpdateRef = useRef(0);

  useEffect(() => {
    if (!particleRef.current || containerWidth === 0 || containerHeight === 0) return;

    let animationFrame: number;
    let lastTime = performance.now();

    const animate = (currentTime: number) => {
      const delta = Math.min((currentTime - lastTime) / 1000, 0.1); // Cap delta time
      lastTime = currentTime;

      if (mouseActive) {
        // Update mouse position ref smoothly (slower for sluggishness, even slower for back rows)
        // Back rows follow slower to create the row effect (they lag behind)
        const followSpeed = 0.05 / (1 + rowIndex * 0.4); // Back rows follow progressively slower
        mousePosRef.current.x += (mouseX - mousePosRef.current.x) * followSpeed;
        mousePosRef.current.y += (mouseY - mousePosRef.current.y) * followSpeed;

        // Calculate target position based on row formation
        // Particles in a row are arranged in a circle around the mouse
        const offsetX = Math.cos(baseAngle.current) * offsetDistance.current;
        const offsetY = Math.sin(baseAngle.current) * offsetDistance.current;
        
        const targetX = (mousePosRef.current.x / containerWidth) * 100 + (offsetX / containerWidth) * 100;
        const targetY = (mousePosRef.current.y / containerHeight) * 100 + (offsetY / containerHeight) * 100;

        // Smooth easing towards target (organic motion)
        const dx = targetX - positionRef.current.x;
        const dy = targetY - positionRef.current.y;
        
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        // Apply smooth acceleration/deceleration with distance-based speed (sluggish)
        // Back rows move slower to maintain row formation
        const rowSpeedMultiplier = 1 / (1 + rowIndex * 0.2); // Back rows are slower
        const attractionStrength = Math.min(distance * 0.01, 0.08) * rowSpeedMultiplier; // Reduced for sluggishness
        velocityRef.current.x += dx * attractionStrength * delta * 60;
        velocityRef.current.y += dy * attractionStrength * delta * 60;
      } else {
        // Independent movement when mouse is idle
        // Update wander target every 2-4 seconds
        if (currentTime - lastWanderUpdateRef.current > (2000 + Math.random() * 2000)) {
          // Random new direction
          wanderAngleRef.current = Math.random() * Math.PI * 2;
          // Move in that direction
          const newX = positionRef.current.x + Math.cos(wanderAngleRef.current) * (10 + Math.random() * 20);
          const newY = positionRef.current.y + Math.sin(wanderAngleRef.current) * (10 + Math.random() * 20);
          wanderTargetRef.current = {
            x: Math.max(0, Math.min(100, newX)),
            y: Math.max(0, Math.min(100, newY)),
          };
          lastWanderUpdateRef.current = currentTime;
        }

        // Move towards wander target
        const dx = wanderTargetRef.current.x - positionRef.current.x;
        const dy = wanderTargetRef.current.y - positionRef.current.y;
        
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance > 1) {
          // Apply gentle movement towards wander target
          velocityRef.current.x += dx * 0.005 * wanderSpeedRef.current * delta * 60;
          velocityRef.current.y += dy * 0.005 * wanderSpeedRef.current * delta * 60;
        } else {
          // Add some random small velocity for organic motion
          velocityRef.current.x += (Math.random() - 0.5) * 0.1;
          velocityRef.current.y += (Math.random() - 0.5) * 0.1;
        }
      }
      
      // Add damping for smooth, organic motion (more sluggish)
      velocityRef.current.x *= 0.92;
      velocityRef.current.y *= 0.92;

      // Update position
      positionRef.current.x += velocityRef.current.x * delta * 60;
      positionRef.current.y += velocityRef.current.y * delta * 60;

      // Keep particles within bounds
      positionRef.current.x = Math.max(0, Math.min(100, positionRef.current.x));
      positionRef.current.y = Math.max(0, Math.min(100, positionRef.current.y));

      // Apply to DOM
      if (particleRef.current) {
        particleRef.current.style.left = `${positionRef.current.x}%`;
        particleRef.current.style.top = `${positionRef.current.y}%`;
      }

      animationFrame = requestAnimationFrame(animate);
    };

    animationFrame = requestAnimationFrame(animate);

    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, [mouseX, mouseY, mouseActive, containerWidth, containerHeight]);

  return (
    <div
      ref={particleRef}
      className="absolute bg-[#D4AF37] rounded-full opacity-50 z-10 pointer-events-none"
      style={{
        width: '2px',
        height: '2px',
        left: `${positionRef.current.x}%`,
        top: `${positionRef.current.y}%`,
        transition: 'none', // Disable CSS transitions for smooth animation
        boxShadow: '0 0 3px rgba(212,175,55,0.8)',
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
  const [mouseActive, setMouseActive] = useState(false);
  const [containerSize, setContainerSize] = useState({ width: 0, height: 0 });
  const heroRef = useRef<HTMLDivElement>(null);
  const mouseTimeoutRef = useRef<number | null>(null);

  // Track mouse position relative to container
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (heroRef.current) {
        const rect = heroRef.current.getBoundingClientRect();
        setMousePosition({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        });
        setMouseActive(true);
        
        // Clear existing timeout
        if (mouseTimeoutRef.current !== null) {
          window.clearTimeout(mouseTimeoutRef.current);
        }
        
        // Set mouse inactive after 500ms of no movement
        mouseTimeoutRef.current = window.setTimeout(() => {
          setMouseActive(false);
        }, 500);
      }
    };

    // Initialize mouse position to center when mouse leaves
    const handleMouseLeave = () => {
      if (heroRef.current) {
        const rect = heroRef.current.getBoundingClientRect();
        setMousePosition({
          x: rect.width / 2,
          y: rect.height / 2,
        });
        setMouseActive(false);
        
        if (mouseTimeoutRef.current !== null) {
          window.clearTimeout(mouseTimeoutRef.current);
        }
      }
    };

    // Update container size on resize
    const updateContainerSize = () => {
      if (heroRef.current) {
        const rect = heroRef.current.getBoundingClientRect();
        setContainerSize({ width: rect.width, height: rect.height });
      }
    };

    const hero = heroRef.current;
    if (hero) {
      updateContainerSize(); // Initial size
      
      // Set initial mouse position to center immediately
      const rect = hero.getBoundingClientRect();
      setMousePosition({
        x: rect.width / 2,
        y: rect.height / 2,
      });
      
      hero.addEventListener('mousemove', handleMouseMove);
      hero.addEventListener('mouseleave', handleMouseLeave);
      window.addEventListener('resize', updateContainerSize);
      
      return () => {
        hero.removeEventListener('mousemove', handleMouseMove);
        hero.removeEventListener('mouseleave', handleMouseLeave);
        window.removeEventListener('resize', updateContainerSize);
        if (mouseTimeoutRef.current !== null) {
          window.clearTimeout(mouseTimeoutRef.current);
        }
      };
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

  const particleCount = isMobile ? 80 : 150;
  const particlesPerRow = 10; // Particles per row for even distribution
  const particles = Array.from({ length: particleCount }, (_, i) => {
    const rowIndex = Math.floor(i / particlesPerRow);
    const positionInRow = i % particlesPerRow;
    return {
      id: i,
      rowIndex,
      positionInRow,
    };
  });

  return (
    <section 
      ref={heroRef}
      className="relative w-full overflow-hidden"
      style={{ 
        height: 'calc(100vh - 4rem)', 
        minHeight: 'calc(100vh - 4rem)', 
        marginTop: '4rem',
        background: `
          radial-gradient(circle 400px at center bottom, 
            rgba(212, 175, 55, 0.95) 0%, 
            rgba(212, 175, 55, 0.9) 8%, 
            rgba(184, 134, 11, 0.75) 16%, 
            rgba(139, 90, 43, 0.55) 28%, 
            rgba(101, 67, 33, 0.35) 42%, 
            transparent 60%
          ),
          radial-gradient(ellipse 800px 1400px at center bottom, 
            rgba(139, 90, 43, 0.3) 0%, 
            rgba(101, 67, 33, 0.25) 25%, 
            rgba(50, 35, 20, 0.2) 50%, 
            transparent 75%
          ),
          radial-gradient(ellipse 350px 2200px at center 50%, 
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
          radial-gradient(ellipse 280px 1800px at center 35%, 
            rgba(212, 175, 55, 0.55) 0%, 
            rgba(212, 175, 55, 0.5) 8%, 
            rgba(184, 134, 11, 0.45) 16%, 
            rgba(139, 90, 43, 0.35) 30%, 
            rgba(139, 90, 43, 0.28) 45%, 
            rgba(101, 67, 33, 0.2) 65%, 
            transparent 85%
          ),
          radial-gradient(ellipse 200px 1400px at center 20%, 
            rgba(212, 175, 55, 0.5) 0%, 
            rgba(212, 175, 55, 0.45) 10%, 
            rgba(184, 134, 11, 0.4) 20%, 
            rgba(139, 90, 43, 0.3) 35%, 
            rgba(101, 67, 33, 0.2) 55%, 
            rgba(50, 35, 20, 0.12) 80%, 
            transparent 100%
          ),
          radial-gradient(ellipse 120px 1000px at center top, 
            rgba(212, 175, 55, 0.45) 0%, 
            rgba(212, 175, 55, 0.4) 12%, 
            rgba(184, 134, 11, 0.35) 25%, 
            rgba(139, 90, 43, 0.25) 45%, 
            rgba(101, 67, 33, 0.15) 70%, 
            transparent 100%
          ),
          radial-gradient(ellipse 1400px 1000px at center 50%, 
            rgba(139, 90, 43, 0.15) 0%, 
            rgba(101, 67, 33, 0.12) 30%, 
            rgba(50, 35, 20, 0.1) 60%, 
            transparent 85%
          ),
          #000000
        `,
      }}
    >
      {/* Animated background elements */}
      <SpotlightGlow />
      
      {/* Floating particles - following mouse cursor in rows */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        {containerSize.width > 0 && containerSize.height > 0 && particles.map((particle) => (
          <FloatingParticle
            key={particle.id}
            id={particle.id}
            mouseX={mousePosition.x || containerSize.width / 2}
            mouseY={mousePosition.y || containerSize.height / 2}
            mouseActive={mouseActive}
            rowIndex={particle.rowIndex}
            positionInRow={particle.positionInRow}
            containerWidth={containerSize.width}
            containerHeight={containerSize.height}
          />
        ))}
      </div>

      {/* Geometric shapes - subtle background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Square 1 - Top Left */}
        <div 
          className="absolute top-20 left-10 w-32 h-32 md:w-48 md:h-48 border border-[#D4AF37] opacity-10 rotate-45"
          style={{
            animation: 'float 6s ease-in-out infinite',
            transform: `translate(${mousePosition.x * 0.1}px, ${mousePosition.y * 0.1}px)`,
          }}
        />
        
        {/* Circle 1 - Bottom Right */}
        <div 
          className="absolute bottom-20 right-10 w-24 h-24 md:w-40 md:h-40 border border-[#D4AF37] opacity-10 rotate-12 rounded-full"
          style={{
            animation: 'float 8s ease-in-out infinite reverse',
            transform: `translate(${mousePosition.x * -0.1}px, ${mousePosition.y * -0.1}px)`,
          }}
        />
        
        {/* Square 2 - Middle Right */}
        <div 
          className="absolute top-1/2 right-20 w-16 h-16 md:w-24 md:h-24 border border-[#D4AF37] opacity-10 rotate-45"
          style={{
            animation: 'float 7s ease-in-out infinite',
            transform: `translate(${mousePosition.x * 0.15}px, ${mousePosition.y * 0.15}px)`,
          }}
        />
        
        {/* Triangle 1 - Top Right */}
        <div 
          className="absolute top-32 right-32 w-0 h-0 border-l-[20px] md:border-l-[30px] border-l-transparent border-r-[20px] md:border-r-[30px] border-r-transparent border-b-[35px] md:border-b-[52px] border-b-[#D4AF37] opacity-10"
          style={{
            animation: 'float 9s ease-in-out infinite',
            transform: `translate(${mousePosition.x * -0.12}px, ${mousePosition.y * 0.12}px) rotate(30deg)`,
          }}
        />
        
        {/* Hexagon - Bottom Left */}
        <div 
          className="absolute bottom-32 left-20 w-20 h-20 md:w-32 md:h-32 border border-[#D4AF37] opacity-10"
          style={{
            clipPath: 'polygon(30% 0%, 70% 0%, 100% 50%, 70% 100%, 30% 100%, 0% 50%)',
            animation: 'float 10s ease-in-out infinite reverse',
            transform: `translate(${mousePosition.x * 0.08}px, ${mousePosition.y * -0.08}px) rotate(15deg)`,
          }}
        />
        
        {/* Circle 2 - Top Center */}
        <div 
          className="absolute top-40 left-1/2 -translate-x-1/2 w-20 h-20 md:w-28 md:h-28 border border-[#D4AF37] opacity-10 rounded-full"
          style={{
            animation: 'float 7.5s ease-in-out infinite',
            transform: `translate(${mousePosition.x * -0.05}px, ${mousePosition.y * 0.05}px)`,
          }}
        />
        
        {/* Square 3 - Bottom Center */}
        <div 
          className="absolute bottom-40 left-1/2 -translate-x-1/2 w-14 h-14 md:w-20 md:h-20 border border-[#D4AF37] opacity-10 rotate-12"
          style={{
            animation: 'float 8.5s ease-in-out infinite reverse',
            transform: `translate(${mousePosition.x * 0.12}px, ${mousePosition.y * -0.12}px)`,
          }}
        />
        
        {/* Triangle 2 - Left Middle */}
        <div 
          className="absolute top-1/2 left-16 -translate-y-1/2 w-0 h-0 border-l-[15px] md:border-l-[25px] border-l-transparent border-r-[15px] md:border-r-[25px] border-r-transparent border-b-[26px] md:border-b-[43px] border-b-[#D4AF37] opacity-10"
          style={{
            animation: 'float 9.5s ease-in-out infinite',
            transform: `translate(${mousePosition.x * 0.18}px, ${mousePosition.y * -0.18}px) rotate(60deg)`,
          }}
        />
        
        {/* Diamond - Right Middle */}
        <div 
          className="absolute top-1/3 right-32 w-16 h-16 md:w-24 md:h-24 border border-[#D4AF37] opacity-10 rotate-45"
          style={{
            animation: 'float 6.5s ease-in-out infinite reverse',
            transform: `translate(${mousePosition.x * -0.14}px, ${mousePosition.y * 0.14}px)`,
          }}
        />
        
        {/* Circle 3 - Left Bottom */}
        <div 
          className="absolute bottom-32 left-1/4 w-18 h-18 md:w-26 md:h-26 border border-[#D4AF37] opacity-10 rounded-full"
          style={{
            animation: 'float 11s ease-in-out infinite',
            transform: `translate(${mousePosition.x * 0.06}px, ${mousePosition.y * 0.06}px)`,
          }}
        />
      </div>

      {/* Trophy Image - Background Layer */}
      <div 
        className="absolute inset-0 flex items-center justify-center"
        style={{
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
