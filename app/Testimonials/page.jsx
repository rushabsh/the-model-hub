"use client";

import React, { useMemo } from "react";
import Image from "next/image";
import { Star, Quote } from "lucide-react";

const TestimonialsSection = () => {
  const testimonials = useMemo(
    () => [
      {
        id: 1,
        name: "Rohan Kapoor",
        role: "Fashion Photographer, Mumbai",
        quote:
          "She is extremely comfortable in front of the camera and understands angles and expressions very well. Every shoot with her has been smooth and productive.",
        rating: 5,
      },
      {
        id: 2,
        name: "Ananya Sharma",
        role: "Creative Director, Pune",
        quote:
          "Her professionalism and adaptability stood out immediately. She translated our concept beautifully and elevated the overall campaign.",
        rating: 5,
      },
      {
        id: 3,
        name: "Kunal Malhotra",
        role: "Casting Director, Pune",
        quote:
          "Versatile, confident, and reliable. From editorial shoots to commercial projects, she delivers consistent results every time.",
        rating: 5,
      },
      {
        id: 4,
        name: "Neha Kapoor",
        role: "Brand Manager, Pune",
        quote:
          "She brought authenticity and elegance to our brand visuals. Her understanding of styling and expression made a huge difference.",
        rating: 5,
      },
      {
        id: 5,
        name: "Arjun Mehta",
        role: "Runway Coach & Stylist, Delhi",
        quote:
          "Excellent posture, graceful walk, and strong stage presence. She carries designer outfits with confidence and poise.",
        rating: 5,
      },
      {
        id: 6,
        name: "Shreya Banerjee",
        role: "Editorial Stylist, Kolkata",
        quote:
          "Working with her is always seamless. She takes direction well and adds her own creative touch to every look.",
        rating: 5,
      },
    ],
    []
  );

  const infiniteTestimonials = [
    ...testimonials,
    ...testimonials,
    ...testimonials,
  ];

  return (
    <section className="relative py-24 bg-white overflow-hidden">
      {/* Soft Ambient Gradient */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[260px]  blur-[120px] rounded-full" />

      <div className="relative z-10 max-w-[100vw] mx-auto">
        {/* Header */}
        <div className="text-center mb-16 px-6">
          <h2 className="text-5xl sm:text-6xl font-black uppercase tracking-tighter mb-4 text-black">
            Trusted by Visionaries
          </h2>

          <p className="text-gray-500 max-w-xl mx-auto">
            Real stories from brands we’ve helped grow and scale.
          </p>
        </div>

        {/* Infinite Scroll */}
        <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div className="flex gap-6 w-max animate-scroll hover:[animation-play-state:paused] py-4">
            {infiniteTestimonials.map((item, index) => (
              <div
                key={`${item.id}-${index}`}
                className="w-[350px] md:w-[420px] p-8 rounded-3xl bg-white border border-gray-200 transition-all duration-500 relative group shadow-sm hover:shadow-lg"
              >
                {/* Hover Highlight */}
                <div className="absolute inset-0 to-transparent opacity-0 group-hover:opacity-100 transition rounded-3xl" />

                <Quote
                  size={40}
                  className="absolute top-8 right-8 text-gray-300 group-hover:text-black transition"
                  aria-hidden
                />

                <div className="relative z-10 flex flex-col h-full justify-between min-h-[260px]">
                  <div>
                    <div className="flex gap-1 mb-6">
                      {[...Array(item.rating)].map((_, i) => (
                        <Star
                          key={i}
                          size={14}
                          className="text-amber-400 fill-amber-400"
                          aria-hidden
                        />
                      ))}
                    </div>

                    <p className="text-gray-700 text-lg leading-relaxed">
                      “{item.quote}”
                    </p>
                  </div>

                  <div className="flex items-center gap-4 pt-6 border-t border-gray-200">
                    <div>
                      <h4 className="text-gray-900 font-semibold text-sm">
                        {item.name}
                      </h4>
                      <p className="text-gray-500 text-xs uppercase tracking-wide">
                        {item.role}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Animation */}
      <style jsx>{`
        @keyframes scroll {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-33.33%);
          }
        }
        .animate-scroll {
          animation: scroll 40s linear infinite;
        }
      `}</style>
    </section>
  );
};

export default TestimonialsSection;
