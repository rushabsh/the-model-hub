import React from "react";

const FooterMassive = () => {
  return (
    <footer className="relative bg-black text-white w-full overflow-hidden pt-16 sm:pt-24 pb-0 border-t border-white/10 font-sans">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-20 relative z-10">
        {/* --- TOP SECTION: Logo, Links --- */}
        <div className="flex flex-col lg:flex-row justify-between items-start gap-16 lg:gap-0 mb-20">
          {/* 1. LOGO & COPYRIGHT (Top Left) */}
          <div className="max-w-lg">
            {/* Logo */}
            <div className="cursor-pointer flex items-center">
              <img
                src="/Logo1-removebg.png"
                alt="the-model-hub"
                className="
      h-20          /* mobile */
      sm:h-20       /* small tablets */
      md:h-22      /* tablets */
      lg:h-22      /* laptops */
      xl:h-28      /* desktops */
      w-auto
      object-contain
      brightness-0 invert
      transition-all duration-300
    "
              />
            </div>

            <p className="text-gray-500 text-[16px] leading-relaxed">
              The Model Hub is Pune’s premier modeling academy and management
              agency. We refine raw talent into industry-ready professionals
              through expert training, portfolio building, and strategic casting
              opportunities.
            </p>
            <br />
            <p className="text-gray-500 text-[15px] leading-relaxed">
              © 2025 The Model Hub. <br /> All rights reserved.
            </p>
          </div>

          {/* 2. LINKS GRID (Top Right) */}
          <div className="grid grid-cols-2 gap-x-16 gap-y-10 sm:gap-x-24">
            {/* Column 1 */}
            <div>
              <h4 className="text-[12px] font-bold text-gray-500 uppercase tracking-widest mb-6">
                Company
              </h4>
              <ul className="space-y-3 text-sm text-gray-300">
                <li>
                  <a
                    href="#about"
                    className="hover:text-white transition-colors"
                  >
                    About
                  </a>
                </li>
                <li>
                  <a
                    href="#mentors"
                    className="hover:text-white transition-colors"
                  >
                    Mentors
                  </a>
                </li>
                <li>
                  <a
                    href="/Projects"
                    className="hover:text-white transition-colors"
                  >
                    Projects
                  </a>
                </li>
                <li>
                  <a
                    href="#contact"
                    className="hover:text-white transition-colors"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 2 */}
            <div>
              <h4 className="text-[12px] font-bold text-gray-500 uppercase tracking-widest mb-6">
                Learn
              </h4>
              <ul className="space-y-3 text-sm text-gray-300">
                <li className="hover:text-white transition-colors">Posing</li>
                <li className="hover:text-white transition-colors">Brand</li>
                <li className="hover:text-white transition-colors">Runway</li>
                <li className="hover:text-white transition-colors">Casting</li>
              </ul>
            </div>
          </div>
        </div>

        {/* --- MIDDLE SECTION: Contact & Socials --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 md:gap-24 mb-12">
          {/* Contact */}
          <div>
            <h4 className="text-[12px] font-bold text-gray-500 uppercase tracking-widest mb-4">
              Contact
            </h4>
            <a
              href="mailto:themodelhub072@gmail.com"
              className="text-xl sm:text-2xl md:text-3xl text-white font-light hover:text-gray-300 transition-colors"
            >
              themodelhub072@gmail.com
            </a>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-[12px] font-bold text-gray-500 uppercase tracking-widest mb-4">
              Social
            </h4>
            <div className="flex flex-wrap gap-2 text-xl sm:text-2xl md:text-3xl font-light text-gray-400">
              <a
                href="https://www.instagram.com/the__model_hub"
                className="text-white hover:text-gray-300 transition-colors"
              >
                Instagram
              </a>
              <span className="opacity-30">/</span>
              <a
                href="#"
                className="text-white hover:text-gray-300 transition-colors"
              >
                Youtube
              </a>
              <span className="opacity-30">/</span>
              <a
                href="https://wa.me/919637370336"
                className="text-white hover:text-gray-300 transition-colors"
              >
                Whatsapp
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* --- BOTTOM SECTION: THE GIANT TEXT --- */}
      <div className="w-full overflow-hidden leading-none select-none pointer-events-none">
        <h1
          className="
            text-[13vw] 
            font-thin 
            text-center 
            text-transparent 
            tracking-tighter 
            uppercase
            bg-clip-text bg-gradient-to-b from-white/30 to-transparent
          "
          style={{
            fontFamily: "'Helvetica Neue', sans-serif",
            transform: "translateY(15%)",
          }}
        >
          THE MODEL HUB
        </h1>
      </div>
    </footer>
  );
};

export default FooterMassive;
