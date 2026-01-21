"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const GlassColonnade = () => {
  const sectionRef = useRef(null);

  const services = [
    { id: "01", title: "Runway", desc: "Walk" },
    { id: "02", title: "Posing", desc: "Editorial" },
    { id: "03", title: "Brand", desc: "Identity" },
    { id: "04", title: "Casting", desc: "Global" },
  ];

  useEffect(() => {
    if (!sectionRef.current) return;

    gsap.from(
      sectionRef.current.querySelectorAll(".glass-item"),
      {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          toggleActions: "play none none none",
        },
        y: 40,
        duration: 0.9,
        stagger: 0.15,
        ease: "power3.out",
      }
    );
  }, []);

  return (
    <div
      ref={sectionRef}
      className="relative w-full py-24 lg:py-32 overflow-hidden border-y border-white/20"
    >
      {/* --- 1. VIVID FIXED BACKGROUND --- */}
      <div
        className="absolute inset-0 w-full h-full z-0"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=2550&auto=format&fit=crop')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      />

      {/* --- 2. THE GLASS COLONNADE --- */}
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 h-[300px]">
          {services.map((item, index) => (
            <div
              key={index}
              className="
                glass-item
                group relative 
                h-full w-full 
                bg-white/20 backdrop-blur-md 
                border border-white/30 
                flex flex-col justify-between 
                p-6 sm:p-8
                transition-all duration-500 ease-out
                hover:bg-white/80 hover:scale-y-105 hover:shadow-2xl
                cursor-default
              "
            >
              {/* Top Number */}
              <div className="text-white group-hover:text-black font-mono text-xs tracking-widest transition-colors duration-300">
                /{item.id}
              </div>

              {/* Center Vertical Line */}
              <div className="w-[1px] h-12 bg-white/50 group-hover:bg-black/20 mx-auto transition-colors duration-300" />

              {/* Bottom Text */}
              <div className="text-center">
                <h3 className="text-2xl sm:text-3xl font-black text-white group-hover:text-black uppercase tracking-tighter mb-1 transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="text-white/80 group-hover:text-black/60 font-serif italic text-sm transition-colors duration-300">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default GlassColonnade;
