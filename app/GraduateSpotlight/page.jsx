"use client";

import React, { useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Autoplay } from "swiper/modules";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Swiper styles
import "swiper/css";
import "swiper/css/effect-coverflow";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const ProjectShowcase = () => {
  const sectionRef = useRef(null);

  const projects = [
    {
      id: 1,
      title: "High Editorial",
      category: "Vogue / Harper's",
      image: "./img11.jpg",
    },
    {
      id: 2,
      title: "Runway Elite",
      category: "FW 2026 / Paris",
      image: "./img13.jpg",
    },
    {
      id: 3,
      title: "Global Face",
      category: "Commercial Campaign",
      image: "./img12.jpg",
    },
    {
      id: 4,
      title: "New Faces",
      category: "Scouting Portfolio",
      image: "./img15.jpg",
    },
    {
      id: 5,
      title: "Beauty Series",
      category: "Cosmetics & Glamour",
      image: "./img16.jpg",
    },
    {
      id: 6,
      title: "Avant-Garde",
      category: "Art & Motion",
      image: "/img17.jpg",
    },
  ];

  const steps = [
    {
      number: "01",
      label: "Talent Discovery",
      desc: "Digital & Field Scouting",
    },
    {
      number: "02",
      label: "Image Casting",
      desc: "Portfolio & Style Curation",
    },
    {
      number: "03",
      label: "Global Placement",
      desc: "Top Tier Agency Partners",
    },
    { number: "04", label: "Brand Presence", desc: "Campaign Strategy & PR" },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".reveal-text", {
        y: 60,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".ps-header",
          start: "top 85%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen py-24 overflow-hidden flex flex-col justify-center bg-black"
    >
      {/* MONOCHROME ACCENT LIGHTING */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white opacity-[0.03] blur-[150px] rounded-full pointer-events-none" />

      {/* HEADER SECTION */}
      <div className="ps-header container mx-auto px-6 relative z-10 mb-16 border-l-4 border-[#F6FEFF] ml-4 md:ml-20 pl-8">
        <h2 className="text-5xl md:text-8xl font-black text-[#F6FEFF] uppercase tracking-tighter leading-none mb-4 reveal-text">
          Our <br />
          <span
            className="text-transparent"
            style={{ WebkitTextStroke: "1px #F6FEFF" }}
          >
            Expertise.
          </span>
        </h2>
      </div>

      {/* CAROUSEL SECTION */}
      <div className="w-full relative py-10 group">
        <Swiper
          effect="coverflow"
          grabCursor
          centeredSlides
          slidesPerView="auto"
          loop
          speed={6000}
          autoplay={{ delay: 0, disableOnInteraction: false }}
          coverflowEffect={{
            rotate: 0,
            stretch: 0,
            depth: 100,
            modifier: 2.5,
            slideShadows: false,
          }}
          modules={[EffectCoverflow, Autoplay]}
          className="w-full !overflow-visible"
        >
          {projects.map((project, index) => (
            <SwiperSlide
              key={index}
              className="!w-[300px] md:!w-[450px] !h-[400px] md:!h-[550px]"
            >
              <div className="w-full h-full bg-[#103639]/20 border border-white/10 rounded-sm overflow-hidden relative group">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-all duration-1000"
                />
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#000] via-transparent to-transparent opacity-90" />

                {/* Text Content */}
                <div className="absolute bottom-10 left-10">
                  <p className="text-[#F6FEFF] text-[10px] tracking-[0.4em] uppercase font-bold mb-2 opacity-50">
                    {project.category}
                  </p>
                  <h3 className="text-[#F6FEFF] text-2xl md:text-3xl font-black uppercase italic tracking-tight">
                    {project.title}
                  </h3>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* FOOTER STEPS / CONTACT PREVIEW */}
      <div className="container mx-auto px-6 mt-20 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 max-w-6xl mx-auto border-t border-white/10 pt-12">
          {steps.map((step, index) => (
            <div key={index} className="flex flex-col space-y-2">
              <span className="text-[#F6FEFF] font-mono text-sm opacity-40">
                [{step.number}]
              </span>
              <h4 className="text-[#F6FEFF] font-bold text-lg uppercase">
                {step.label}
              </h4>
              <p className="text-gray-600 text-[12px] uppercase tracking-widest">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .swiper-wrapper {
          transition-timing-function: linear !important;
        }
      `}</style>

      <div className="flex justify-center ">
        <div className="relative w-[20%]">
          <button className="mt-[100px] w-full py-5 bg-white/90 text-black text-[12px] font-bold uppercase tracking-[0.4em] flex items-center justify-center gap-3 hover:tracking-[0.55em] transition-all duration-700">
            <Link href={"/Projects"}>Our Gallery</Link>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProjectShowcase;
