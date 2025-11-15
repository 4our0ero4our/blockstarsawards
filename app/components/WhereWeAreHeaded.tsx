'use client';

import Image from 'next/image';

export default function WhereWeAreHeaded() {
  return (
    <section 
      className="relative w-full min-h-screen py-16 md:py-24 lg:py-32 overflow-hidden bg-black"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Section - Text Content */}
          <div className="relative z-10 order-2 lg:order-1">
            {/* Golden illumination background */}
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
              Where We're Headed
            </h2>
            <div className="w-20 h-1 bg-[#D4AF37] mb-8"></div>
            
            <div className="space-y-6 text-white/90 text-base sm:text-lg md:text-xl leading-relaxed relative z-10">
              <p>
                Our vision is to expand Blockstars into a globally recognized, multi-chain institution for merit. 
                We're starting here, but our ambition is to build bridges across ecosystems: from Ethereum to Solana, 
                Polkadot to Cosmos, and beyond. Creating a universal standard for recognizing builders, regardless of 
                their chain of choice.
              </p>
            </div>

            {/* Quote Box */}
            <div 
              className="mt-8 p-6 md:p-8 rounded-lg border border-[#D4AF37] relative z-10"
              style={{
                background: 'rgba(10, 10, 10, 0.8)',
              }}
            >
              <p className="text-white/90 italic text-lg sm:text-xl md:text-2xl leading-relaxed font-normal">
                "This isn't just an award, it's a mirror reflecting the true builders of Web3."
              </p>
            </div>
          </div>

          {/* Right Section - Image */}
          <div className="relative lg:h-[600px] xl:h-[700px] flex items-center justify-center order-1 lg:order-2">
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
                src="/images/Golden_Global_Map__2_-removebg-preview (1).png"
                alt="Golden Global Map"
                width={800}
                height={600}
                className="w-full h-auto max-h-full object-contain"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

