"use client";
import React, { useState, useEffect, useCallback, useRef } from "react";
import MentorsSection from "../Mentors/page";
import HeroSection from "../HeroSection/page";
import AboutSection from "../About/page";
import NetworkSection from "../Network/page";
import ContactForm from "../Contact/page";
import Footer from "../Footer/page";
import GraduateSpotlight from "../GraduateSpotlight/page";
import TestimonialsSection from "../Testimonials/page";
import CoursesSection from "../Pricing/page";

const CursorFollower = ({ x, y }) => {
  // Styling reflects the CSS from the HTML version
  const style = {
    transform: `translate3d(${x - 7.5}px, ${y - 7.5}px, 0)`,
    position: "fixed",
    top: 0,
    left: 0,
    width: "15px",
    height: "15px",
    backgroundColor: "white",
    borderRadius: "50%",
    pointerEvents: "none",
    zIndex: 9999,
    opacity: 0.8,
    mixBlendMode: "difference",
    transition: "transform 0.1s linear",
  };

  return <div id="cursor-follower" style={style} />;
};

const App = () => {
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });

  const handleMouseMove = useCallback((e) => {
    setCursorPos({ x: e.clientX, y: e.clientY });
  }, []);

  useEffect(() => {
    document.addEventListener("mousemove", handleMouseMove);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
    };
  }, [handleMouseMove]);

  return (
    <>
      <style>
        {`
                    /* Custom CSS for a deep, high-contrast monochromatic look */
                    :root {
                        --primary-color: #0A0A0A;
                        --secondary-color: #171717;
                        --accent-color: #F0F0F0;
                    }
                    body {
                        font-family: 'Inter', sans-serif;
                        background-color: var(--primary-color);
                        color: #ffffff;
                        overflow-x: hidden;
                        scroll-behavior: smooth;
                        cursor: none;
                    }
                    
                    /* Hero Text Animation - Initially use React state for classes */
                    .animated-hero-text {
                        transition: opacity 1.5s ease-out, transform 1.5s ease-out;
                    }

                    /* Model Card Hover Animation */
                    .model-card-link .model-image {
                        transition: transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94), filter 0.6s ease;
                    }
                    .model-card-link:hover .model-image {
                        transform: scale(1.05);
                        filter: brightness(1.3);
                    }

                    /* Model Name Overlay - starts hidden, slides up on hover */
                    .model-name-overlay {
                        position: absolute;
                        inset: 0;
                        background: linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0) 50%);
                        display: flex;
                        align-items: flex-end;
                        justify-content: flex-start;
                        padding: 1.5rem;
                        opacity: 0;
                        transform: translateY(100%);
                        transition: opacity 0.4s ease-out, transform 0.4s ease-out;
                    }
                    .model-card-link:hover .model-name-overlay {
                        opacity: 1;
                        transform: translateY(0%);
                    }

                    /* SCROLL REVEAL STYLES */
                    .scroll-reveal {
                        opacity: 0;
                        transform: translateY(50px);
                        transition: opacity 1.2s cubic-bezier(0.165, 0.84, 0.44, 1), transform 1.2s cubic-bezier(0.165, 0.84, 0.44, 1);
                    }
                    .scroll-reveal.is-visible {
                        opacity: 1;
                        transform: translateY(0);
                    }

                    /* --- Creative Glitch Effect CSS --- */
                    .glitch-text {
                        position: relative;
                        display: inline-block;
                        filter: contrast(200%);
                        animation: glitch-shadow 2s infinite alternate ease-in-out;
                    }
                    @keyframes glitch-shadow {
                        0% { text-shadow: 1px 0px 0px rgba(255, 255, 255, 0.3), -1px 0px 0px rgba(100, 100, 100, 0.3); }
                        50% { text-shadow: -1px 1px 0px rgba(255, 255, 255, 0.3), 1px -1px 0px rgba(100, 100, 100, 0.3); }
                        100% { text-shadow: 0px -1px 0px rgba(255, 255, 255, 0.3), 0px 1px 0px rgba(100, 100, 100, 0.3); }
                    }

                    /* Custom scrollbar for aesthetics */
                    ::-webkit-scrollbar {
                        width: 8px;
                    }
                    ::-webkit-scrollbar-track {
                        background: var(--primary-color);
                    }
                    ::-webkit-scrollbar-thumb {
                        background: #4b5563; 
                        border-radius: 4px;
                    }

                    /* Custom border for a heavy, editorial look */
                    .heavy-border {
                        border-width: 3px;
                        border-color: #fff;
                    }

                    /* Hero overlay for subtle texture */
                    .hero-overlay-texture {
                        background-image: url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAIAAAACCAYAAABytg0sAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8JAAADfElEQVQYlQXBz0tUgAAAUE/lGZmYlZk/ZmZlZh/cTMzMzM/MzMzM/MzMzMw/eJiYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmJmYmBgYGBwU3/PjRk9nC4pQW+lJb/V3jD82D+5o+lWvQJvL55pU9Q==');
                        background-repeat: repeat;
                        opacity: 0.1;
                    }
                    `}
      </style>

      <CursorFollower x={cursorPos.x} y={cursorPos.y} />
      <main>
        <HeroSection cursorX={cursorPos.x} cursorY={cursorPos.y} />
        <AboutSection />
        <GraduateSpotlight />
        <MentorsSection />
        <CoursesSection />
        <NetworkSection />
        <TestimonialsSection />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
};

export default App;
