"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ArrowUpRight } from "lucide-react";
import axios from "axios";

export default function ConsistentGridArchives() {
  const [items, setItems] = useState([]);
 
  const fetchData = async () => {
    try {
      const res = await axios.get("/api/gallery");
      console.log("Data",res.data)

      const formatted = res.data.map(
      ({ _id, imageUrl, title }) => ({
        id: _id,
        src: imageUrl,
        title,
        category: "Gallery",
      })
    );

      setItems(formatted);
    } catch (err) {
      console.error("Failed to fetch gallery:", err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    if (!items.length) return;

    gsap.fromTo(
      ".grid-item",
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power2.out",
      }
    );
  }, [items]);

  return (
    <main className="bg-black text-white min-h-screen pt-24 pb-16 px-4 md:px-10">
      {/* HEADER */}
      <div className="max-w-[1600px] mx-auto mb-16">
        <div className="flex justify-between items-end border-b border-white/10 pb-10">
          <h1 className="text-5xl md:text-8xl font-serif italic">
            Archives
          </h1>
          <p className="text-[10px] text-white uppercase tracking-[0.5em] opacity-40 font-bold">
            The Model Hub Portfolio
          </p>
        </div>
      </div>

      {/* GRID */}
      <div className="max-w-[1600px] mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {items.length === 0 && (
          <p className="col-span-full text-center text-white/40 text-sm">
            No gallery items found.
          </p>
        )}

        {items.map((item) => (
          <div
            key={item.id}
            className="relative aspect-[4/5] overflow-hidden bg-[#111] grid-item"
          >
            <Image
              src={item.src}
              alt={item.title}
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              className="object-cover transition-transform duration-1000 hover:scale-110"
            />

            {/* OVERLAY */}
            <div className="absolute inset-0 bg-black/30 flex items-end p-4">
              <div className="w-full flex justify-between items-end">
                <div>
                  <span className="text-[9px] uppercase tracking-[0.3em] opacity-60">
                    {item.category}
                  </span>
                  {/* <h3 className="text-sm font-serif">{item.title}</h3> */}
                </div>
                <ArrowUpRight size={16} className="opacity-60" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
