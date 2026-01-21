"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import gsap from "gsap";
import Link from "next/link";

export default function DesignManagerHero() {
  const heroRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const handleScroll = (id) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  useEffect(() => {
    if (!heroRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(".hero-bg", { scale: 1.15, opacity: 0, duration: 1.4 })
        .from(
          ".hero-nav > *",
          { y: -30, opacity: 0, duration: 0.6, stagger: 0.15 },
          "-=1"
        )
        .from(
          ".hero-top-left > *",
          { y: 40, opacity: 0, duration: 0.8, stagger: 0.15 },
          "-=0.6"
        )
        .from(".hero-top-right", { y: 30, opacity: 0, duration: 0.6 }, "-=0.6")
        .from(
          ".hero-stats > div",
          { y: 30, opacity: 0, duration: 0.6, stagger: 0.15 },
          "-=0.4"
        )
        .from(
          ".hero-bottom-title",
          { y: 60, opacity: 0, duration: 1 },
          "-=0.6"
        );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={heroRef}
      className="relative w-full min-h-screen overflow-hidden bg-black font-sans selection:bg-orange-500 selection:text-white flex flex-col"
    >
      {/* BACKGROUND */}
      <div className="hero-bg absolute inset-0 z-0">
        <img
          src="HeroSection3.jpg"
          alt="Hero Background"
          className="w-full h-full object-cover object-center scale-105"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_rgba(0,0,0,0.35)_40%,_rgba(0,0,0,0.85)_100%)]" />
        <div className="absolute bottom-0 left-0 right-0 h-2/3 bg-gradient-to-t from-black via-black/30 to-transparent opacity-90" />
      </div>

      {/* NAVBAR */}
      <nav className="hero-nav relative z-50 flex items-center justify-between px-4 sm:px-6 md:px-12 py-5 w-full max-w-8xl mx-auto">
        {/* LOGO */}
        <div className="cursor-pointer flex items-center">
          <img
            src="/Logo1-removebg.png"
            alt="the-model-hub"
            className="
      h-20          /* mobile */
      sm:h-20       /* small tablets */
      md:h-22      /* tablets */
      lg:h-22      /* laptops */
      xl:h-25      /* desktops */
      w-auto
      object-contain
      brightness-0 invert
      transition-all duration-300
    "
          />
        </div>

        {/* DESKTOP MENU */}
        <div className="hidden lg:flex items-center gap-10 text-sm font-medium text-gray-200">
          <div className="hidden lg:flex items-center gap-10 text-sm font-medium text-gray-200">
            <Link href="/" className="hover:text-white">
              Home
            </Link>

            <Link href="#about" className="hover:text-white">
              About
            </Link>

            {/* ✅ Projects Page */}
            <Link href="/Projects" className="hover:text-white">
              Projects
            </Link>

            <Link href="#contact" className="hover:text-white">
              Contact
            </Link>
          </div>
        </div>

        {/* RIGHT ACTIONS */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => handleScroll("#contact")}
            className="
            hidden sm:flex
            lg:hidden xl:flex
            items-center gap-2
            bg-white/10 backdrop-blur-md border border-white/20
            text-white px-4 py-2 rounded-full
            text-xs md:text-sm font-bold
            hover:bg-white hover:text-black transition-all
            "
          >
            Get in Touch
            <ArrowUpRight size={14} />
          </button>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden text-white p-2"
            aria-label="Toggle Menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* MOBILE MENU PANEL */}
      <div
        className={`fixed inset-0 z-40 bg-black/95 backdrop-blur-md
        transition-transform duration-500 ease-out
        ${menuOpen ? "translate-y-0" : "-translate-y-full"}`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-10 text-2xl font-bold text-white">
          <button
            onClick={() => handleScroll("/")}
            className="hover:text-orange-400"
          >
            Home
          </button>
          <button
            onClick={() => handleScroll("#about")}
            className="hover:text-orange-400"
          >
            About
          </button>
          <button
            onClick={() => handleScroll("/Projects")}
            className="hover:text-orange-400"
          >
            Projects
          </button>
          <button
            onClick={() => handleScroll("#contact")}
            className="mt-6 flex items-center gap-2 border border-white px-6 py-3 rounded-full text-sm hover:bg-white hover:text-black transition-all"
          >
            Get in Touch
            <ArrowUpRight size={14} />
          </button>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <main className="relative z-10 flex flex-col justify-between flex-grow px-4 sm:px-6 md:px-12 pb-10 pt-6 max-w-8xl mx-auto w-full">
        {/* TOP */}
        <div className="flex flex-col md:flex-row justify-between items-start gap-6">
          <div className="hero-top-left">
            <p className="text-orange-400 font-bold mb-1 tracking-widest text-xs md:text-sm uppercase">
              // THE MODEL HUB
            </p>
            <h1 className="text-[20vw] sm:text-[16vw] md:text-[10vw] lg:text-[9rem] font-black leading-[0.85] tracking-tighter text-white">
              Form
            </h1>
          </div>

          <div className="hero-top-right max-w-full sm:max-w-[280px] md:max-w-xs md:text-right md:pt-6">
            <h3 className="text-lg md:text-xl font-bold text-white mb-2">
              Faces of Tomorrow.
            </h3>
            <p className="text-xs md:text-sm text-gray-300 leading-relaxed opacity-80">
              Turning creative vision into commercial connection through
              strategic modeling.
            </p>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="flex flex-col md:flex-row justify-between items-end gap-10 mt-10 md:mt-0">
          <div className="hero-stats flex flex-wrap md:grid md:grid-cols-2 gap-x-8 gap-y-4">
            <div>
              <span className="block text-orange-500 font-bold text-[10px] md:text-xs">
                #01
              </span>
              <span className="text-xs md:text-base font-medium text-gray-200">
                Casting Call
              </span>
            </div>
            <div>
              <span className="block text-orange-500 font-bold text-[10px] md:text-xs">
                #02
              </span>
              <span className="text-xs md:text-base font-medium text-gray-200">
                Art Direction
              </span>
            </div>
          </div>

          <h1 className="hero-bottom-title text-[20vw] sm:text-[16vw] md:text-[10vw] lg:text-[9rem] font-black leading-[0.85] tracking-tighter text-transparent text-right" style={{ WebkitTextStroke: '1px #F6FEFF' }}>
            Aesthetic
          </h1>
        </div>
      </main>
    </div>
  );
}
