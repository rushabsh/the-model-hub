"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { Fingerprint } from "lucide-react";

export default function About() {
  const [root, setRoot] = useState(null);

  useEffect(() => {
    if (!root) return;

    const ctx = gsap.context(() => {
      /* -------- ENTRY ANIMATIONS -------- */
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(".about-small-text", {
        y: 20,
        opacity: 0,
        duration: 0.8,
      })
        .from(
          ".about-title",
          {
            y: 80,
            opacity: 0,
            duration: 1,
            stagger: 0.1,
          },
          "-=0.3"
        )
        .from(
          ".about-line",
          {
            scaleX: 0,
            transformOrigin: "left center",
            duration: 0.6,
          },
          "-=0.8"
        )
        .from(
          ".about-images > div",
          {
            y: 60,
            opacity: 0,
            duration: 1,
            stagger: 0.2,
          },
          "-=0.6"
        )
        .from(
          ".about-caption",
          {
            y: 20,
            opacity: 0,
            duration: 0.6,
          },
          "-=0.3"
        );

      /* -------- BADGE ROTATE IN PLACE -------- */
      gsap.to(".rotate-badge", {
        rotation: 360,
        duration: 12,
        ease: "none",
        repeat: -1,
        transformOrigin: "50% 50%",
      });
    }, root);

    return () => ctx.revert();
  }, [root]);

  return (
    <section
      ref={setRoot}
      id="about"
      className="min-h-screen bg-[#fff] text-[#000] px-6 py-12 md:py-24 lg:px-24 flex items-center overflow-hidden"
    >
      <div className="max-w-[1600px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-4">

        {/* LEFT */}
        <div className="lg:col-span-4 flex flex-col pt-0 lg:pt-10">
          <p className="about-small-text text-[14px] max-w-[290px] opacity-70 leading-relaxed">
            Our family’s dedication to this noble material reflects a deep
            respect for its history and potential.
          </p>
        </div>

        {/* RIGHT */}
        <div className="lg:col-span-8 relative">

          {/* 🔁 ROTATING BADGE */}
          {/* Mobile: Top Right | Desktop: Exactly your previous coordinates */}
          <div
            className="rotate-badge absolute 
            top-0 right-0 translate-x-0 translate-y-0
            lg:left-[-45%] lg:top-[80%] lg:-translate-x-1/2 lg:-translate-y-1/2 
            z-20 flex
            items-center justify-center
            w-24 h-24 md:w-36 md:h-36
            bg-[#000] rounded-full
            shadow-[0_0_40px_rgba(246,254,255,0.3)]"
          >
            <svg viewBox="0 0 100 100" className="w-full h-full p-2">
              <path
                id="circlePath"
                d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                fill="transparent"
              />
              <text className="text-[11px] uppercase font-bold tracking-widest fill-[#fff]">
                <textPath href="#circlePath">
                  • The Model Hub • The Model Hub • The Model Hub • The Model Hub
                </textPath>
              </text>
            </svg>

            <div className="absolute inset-0 flex items-center justify-center text-[#fff]">
              <Fingerprint size={32} />
            </div>
          </div>

          {/* TITLES */}
          {/* Mobile: Static/Relative | Desktop: Exactly your absolute positioning */}
          <div className="relative mt-12 mb-8 lg:mb-0 lg:mt-0 lg:absolute lg:left-[-28%] lg:bottom-[8%] z-10 pointer-events-none">
            <h2 className="about-title text-[14vw] md:text-[12vw] lg:text-[11rem] font-medium leading-[0.8] tracking-tighter">
              ABOUT
            </h2>
            <div className="flex items-center gap-4 lg:gap-6 mt-2">
              <span className="about-line h-[1px] w-12 lg:w-24 bg-black opacity-30" />
              <h2 className="about-title text-transparent text-[14vw] md:text-[12vw] lg:text-[11rem] font-medium leading-[0.8] tracking-tighter " style={{ WebkitTextStroke: '1px #010101' }}>
                CAST
              </h2>
            </div>
          </div>

          {/* IMAGES */}
          {/* Mobile: 1 Column or 2 | Tablet/Desktop: Your 3 Column Grid */}
          <div className="about-images grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 h-auto lg:h-[75vh] items-start">
            <div className="relative aspect-[3/4] lg:h-[48%] lg:aspect-auto overflow-hidden">
              <Image fill src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600&q=60" alt="" className="object-cover" />
            </div>
            <div className="relative aspect-[3/4] lg:h-[92%] lg:aspect-auto overflow-hidden">
              <Image fill src="https://images.unsplash.com/photo-1488161628813-04466f872be2?q=80&w=764" alt="" className="object-cover" />
            </div>
            <div className="flex flex-col justify-between h-full col-span-2 lg:col-span-1">
              <div className="relative aspect-video lg:h-[78%] lg:aspect-auto overflow-hidden">
                <Image fill src="https://images.unsplash.com/photo-1526510747491-58f928ec870f?q=80&w=687" alt="" className="object-cover" />
              </div>
              <p className="about-caption text-[14px] opacity-60 max-w-[290px] pt-6 lg:pt-8">
                For four generations, we’ve been crafting the legacy of material,
                transforming raw matter into timeless form.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}