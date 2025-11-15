'use client';

import { GiTrophyCup } from 'react-icons/gi';
import { useState } from 'react';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-[#0A0A0A] w-full border-b border-transparent fixed top-0 left-0 right-0 z-50" style={{ height: '4rem' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
        <div className="flex items-center justify-between h-full">
          {/* Logo Section */}
          <div className="flex items-center gap-2 sm:gap-3">
            <GiTrophyCup className="text-[#D4AF37] text-2xl sm:text-3xl flex-shrink-0" />
            <span className="text-[#D4AF37] text-lg sm:text-xl md:text-2xl font-semibold whitespace-nowrap">
              Blockstars Awards
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-4 lg:gap-6 xl:gap-8">
            <a
              href="#how-it-works"
              className="text-gray-300 hover:text-white uppercase text-xs lg:text-sm xl:text-base tracking-wide transition-colors whitespace-nowrap"
            >
              HOW IT WORKS
            </a>
            <a
              href="#mission"
              className="text-gray-300 hover:text-white uppercase text-xs lg:text-sm xl:text-base tracking-wide transition-colors whitespace-nowrap"
            >
              MISSION
            </a>
            <a
              href="#vision"
              className="text-gray-300 hover:text-white uppercase text-xs lg:text-sm xl:text-base tracking-wide transition-colors whitespace-nowrap"
            >
              VISION
            </a>
            <a
              href="#nominate"
              className="text-gray-300 hover:text-white uppercase text-xs lg:text-sm xl:text-base tracking-wide transition-colors whitespace-nowrap"
            >
              NOMINATE
            </a>
            <button className="bg-[#D4AF37] text-black hover:bg-[#C4A027] px-4 lg:px-5 xl:px-6 py-2 lg:py-2.5 rounded-md font-medium text-xs lg:text-sm xl:text-base transition-colors whitespace-nowrap ml-2 cursor-pointer">
              Nominate a Blockstar
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-gray-300 hover:text-white focus:outline-none cursor-pointer"
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isMenuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu - Full Width */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 w-full py-4 border-t border-gray-800 bg-[#0A0A0A]/70 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-4">
              <a
                href="#how-it-works"
                className="text-gray-300 hover:text-white uppercase text-sm tracking-wide transition-colors py-2 hover:bg-gray-800/50 rounded-md px-4"
                onClick={() => setIsMenuOpen(false)}
              >
                HOW IT WORKS
              </a>
              <a
                href="#mission"
                className="text-gray-300 hover:text-white uppercase text-sm tracking-wide transition-colors py-2 hover:bg-gray-800/50 rounded-md px-4"
                onClick={() => setIsMenuOpen(false)}
              >
                MISSION
              </a>
              <a
                href="#vision"
                className="text-gray-300 hover:text-white uppercase text-sm tracking-wide transition-colors py-2 hover:bg-gray-800/50 rounded-md px-4"
                onClick={() => setIsMenuOpen(false)}
              >
                VISION
              </a>
              {/* <a
                href="#nominate"
                className="text-gray-300 hover:text-white uppercase text-sm tracking-wide transition-colors py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                NOMINATE
              </a> */}
              <button className="bg-[#D4AF37] text-black hover:bg-[#C4A027] px-6 py-3 rounded-md font-medium text-sm transition-colors w-full mt-2 cursor-pointer">
                Nominate a Blockstar
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

