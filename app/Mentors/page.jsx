"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const MENTORS = [
  {
    id: "rohit",
    name: "Rohit Shelke",
    role: "Runway & Posing Expert",
    description:
      "Focusing on the biomechanics of the walk, posture correction, and commanding the stage with silent authority.",
    image_url: "mentor1.jpg",
    url: "https://www.instagram.com/rohit_shelke08?igsh=em12bnh0Mm5kbDR2",
    theme: "light",
  },
  {
    id: "ajinkya",
    name: "Ajinkya Alhat",
    role: "Career & Etiquette Mentor",
    description:
      "Bridging the gap between raw talent and industry professionalism through networking strategies and casting etiquette.",
    image_url: "./mentor.jpg",
    url: "https://www.instagram.com/ajinkyaakaaj?igsh=MTdneGQ1bnRlcXRvNQ%3D%3D&utm_source=qr",
    theme: "dark",
  },
  {
    id: "mrunal",
    name: "Mrunal Surve",
    role: "Posing & Editorial Mentor",
    description:
      "Teaching the subtle art of micro-expressions and fluid movement for high-fashion editorial photography.",
    image_url: "./mentor3.jpg",
    url: "#",
    theme: "light",
  },
];

const MentorsStickyStack = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray(".mentor-card").forEach((card) => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            start: "top 70%",
            toggleActions: "play none none none",
          },
          defaults: { ease: "power3.out" },
        });

        tl.from(card.querySelector(".mentor-index"), {
          opacity: 0,
          duration: 0.6,
        })
          .from(
            card.querySelectorAll(".mentor-text > *"),
            {
              y: 40,
              opacity: 0,
              duration: 0.8,
              stagger: 0.15,
            },
            "-=0.3"
          )
          .from(
            card.querySelector(".mentor-image"),
            {
              scale: 1.1,
              opacity: 0,
              duration: 1,
            },
            "-=0.6"
          )
          .from(
            card.querySelector(".mentor-button"),
            {
              y: 20,
              opacity: 0,
              duration: 0.5,
            },
            "-=0.4"
          );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="mentors" className="relative bg-white">
      {/* HEADER */}
      <div className=" ps-header py-16 md:py-20 px-6 text-center max-w-4xl mx-auto">
        <h2 className="text-5xl sm:text-6xl font-black uppercase tracking-tighter mb-4 text-black">
          Our Mentors
        </h2>
        <p className="text-gray-400 max-w-3xl mx-auto text-sm md:text-base pt-2">
          Skip the guesswork. Get one-on-one guidance from industry veterans who
          specialize in portfolio building, runway movement, and brand
          positioning. We don't just find talent; we refine it.
        </p>
      </div>

      <div className="w-full">
        {MENTORS.map((mentor, index) => (
          <div
            key={mentor.id}
            className="
              mentor-card
              md:sticky md:top-0 md:h-screen
              h-auto
              flex flex-col md:flex-row
              overflow-visible md:overflow-hidden
              border-t border-gray-200
            "
            style={{
              backgroundColor: mentor.theme === "light" ? "#ffffff" : "#000000",
              color: mentor.theme === "light" ? "#000000" : "#ffffff",
              zIndex: index + 10,
            }}
          >
            {/* LEFT TEXT */}
            <div className="w-full md:w-1/2 p-6 sm:p-8 md:p-12 lg:p-20 flex flex-col justify-center relative mentor-text">
              <span
                className={`mentor-index absolute top-4 left-4 lg:top-10 lg:left-10
                text-[6rem] sm:text-[8rem] md:text-[10rem] lg:text-[12rem]
                leading-none font-black opacity-5 select-none
                ${mentor.theme === "light" ? "text-black" : "text-white"}`}
              >
                0{index + 1}
              </span>

              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-4 md:mb-6">
                  <span
                    className={`h-[2px] w-12 ${
                      mentor.theme === "light" ? "bg-black" : "bg-white"
                    }`}
                  />
                  <span className="text-xs font-bold tracking-[0.3em] uppercase opacity-70">
                    {mentor.role}
                  </span>
                </div>

                <h3 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black uppercase leading-[0.9] mb-6 md:mb-8 tracking-tight">
                  {mentor.name.split(" ").map((word, i) => (
                    <span key={i} className="block">
                      {word}
                    </span>
                  ))}
                </h3>

                <p className="text-base sm:text-lg lg:text-xl font-light opacity-80 leading-relaxed max-w-md">
                  {mentor.description}
                </p>

                <div className="mt-10 md:mt-12 mentor-button">
                  <a href={mentor.url}
                    className={`group flex items-center gap-3 text-sm font-bold tracking-widest uppercase pb-2 border-b-2 transition-all duration-300
                    ${
                      mentor.theme === "light"
                        ? "border-black hover:text-gray-600 hover:border-gray-600"
                        : "border-white hover:text-gray-300 hover:border-gray-300"
                    }`}
                  >
                    View Full Profile
                    <span className="transition-transform duration-300 group-hover:translate-x-2">
                      →
                    </span>
                  </a>
                </div>
              </div>
            </div>

            {/* RIGHT IMAGE */}
            <div className="w-full md:w-1/2 h-auto md:h-full relative overflow-hidden mentor-image">
              <img
                src={mentor.image_url}
                alt={mentor.name}
                className="w-full h-full object-cover"
              />

              {/* Noise overlay */}
              <div className="absolute inset-0 opacity-[0.08] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

              {/* Mobile blend gradient */}
              <div
                className={`md:hidden absolute inset-0 bg-gradient-to-t
                ${mentor.theme === "light" ? "from-white" : "from-black"}
                to-transparent opacity-20`}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default MentorsStickyStack;
