"use client";

import { useCallback, useEffect, useState } from "react";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaInstagram,
  FaYoutube,
  FaWhatsapp,
} from "react-icons/fa";

const ContactForm = () => {
  const [status, setStatus] = useState(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [showPopup, setShowPopup] = useState(false);

  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const section = document.getElementById("contact");
      if (
        section &&
        section.getBoundingClientRect().top < window.innerHeight - 150
      ) {
        setIsVisible(true);
      }
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();

      if (!name || !email) {
        setStatus({ type: "error", message: "Name & Email are required." });
        return;
      }

      setStatus({ type: "processing", message: "Submitting application..." });

      try {
        const res = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            phone: phone.trim(),
            message: message.trim(),
          }),
        });

        const data = await res.json();

        if (data.success) {
          setStatus({
            type: "success",
            message: "Application submitted successfully!",
          });
          setName("");
          setEmail("");
          setMessage("");
          setShowPopup(true);
        } else {
          setStatus({
            type: "error",
            message: "Failed to submit. Try again.",
          });
        }
      } catch {
        setStatus({
          type: "error",
          message: "Server error. Please try again.",
        });
      }

      setTimeout(() => setStatus(null), 4000);
    },
    [name, email, message]
  );

  const statusColor =
    status?.type === "success"
      ? "text-green-400"
      : status?.type === "error"
      ? "text-red-400"
      : "text-gray-400";

  return (
    <section
      id="contact"
      className="relative py-20 sm:py-28 bg-gradient-to-br from-black via-zinc-900 to-black text-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Heading */}
        <h2
          className={`text-center uppercase text-4xl sm:text-5xl md:text-6xl font-extrabold mb-14 sm:mb-20 bg-white  bg-clip-text text-transparent transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          Contact The Model Hub
        </h2>

        <div
          className={`grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-10 md:p-16 shadow-2xl transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {/* LEFT INFO */}
          <div className="space-y-6 sm:space-y-8">
            <h3 className="text-2xl sm:text-3xl font-semibold">
              Begin Your Modeling Journey
            </h3>

            <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
              Share your details and our admissions team will guide you through
              courses, auditions, and career opportunities.
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-4 bg-white/5 p-4 rounded-xl text-sm sm:text-base">
                <FaPhoneAlt className="text-lg sm:text-xl" />
                <span>9637370336 / 7020332214</span>
              </div>

              <div className="flex items-center gap-4 bg-white/5 p-4 rounded-xl text-sm sm:text-base break-all">
                <FaEnvelope className="text-lg sm:text-xl" />
                <span>themodelhub072@gmail.com</span>
              </div>
            </div>

            {/* ✅ SOCIAL ICONS WITH DIFFERENT LINKS */}
            <div className="flex flex-wrap gap-4 pt-4">
              <a
                href="https://www.instagram.com/the__model_hub"
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 flex items-center justify-center rounded-full bg-white/10 hover:bg-white hover:text-black transition"
              >
                <FaInstagram />
              </a>

              <a
                href="https://www.youtube.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 flex items-center justify-center rounded-full bg-white/10 hover:bg-white hover:text-black transition"
              >
                <FaYoutube />
              </a>

              <a
                href="https://wa.me/919637370336"
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 flex items-center justify-center rounded-full bg-white/10 hover:bg-white hover:text-black transition"
              >
                <FaWhatsapp />
              </a>
            </div>

            <p className="text-xs sm:text-sm text-gray-400">
              Response within 24 working hours.
            </p>
          </div>

          {/* FORM */}
          <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-7">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full Name"
              required
              className="w-full bg-transparent border border-white/20 rounded-xl p-3 sm:p-4 text-sm sm:text-base text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white/40"
            />

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email Address"
              required
              className="w-full bg-transparent border border-white/20 rounded-xl p-3 sm:p-4 text-sm sm:text-base text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white/40"
            />
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Phone Number"
              required
              className="w-full bg-transparent border border-white/20 rounded-xl p-3 sm:p-4 text-sm sm:text-base text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white/40"
            />

            <textarea
              rows="5"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Your Interest / Questions"
              required
              className="w-full bg-transparent border border-white/20 rounded-xl p-3 sm:p-4 text-sm sm:text-base text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white/40"
            />

            <button
              disabled={status?.type === "processing"}
              className="w-full py-3 sm:py-4 rounded-xl bg-white text-black font-semibold tracking-wide hover:bg-gray-200 transition disabled:opacity-60"
            >
              {status?.type === "processing"
                ? "Submitting..."
                : "Submit Application"}
            </button>

            {status && (
              <p
                className={`text-center text-xs sm:text-sm font-medium ${statusColor}`}
              >
                {status.message}
              </p>
            )}
          </form>
        </div>
        {/* ✅ SUCCESS POPUP */}
        {showPopup && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">
            <div className="relative w-full max-w-md rounded-2xl bg-white px-8 py-10 text-center shadow-[0_20px_40px_rgba(0,0,0,0.15)] animate-[fadeUp_0.4s_ease]">
              {/* Close icon */}
              <button
                onClick={() => setShowPopup(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition"
                aria-label="Close"
              >
                ✕
              </button>

              {/* Icon */}
              {/* Email success illustration */}
              <div className="relative mx-auto mb-6 flex h-24 w-24 items-center justify-center">
                {/* Left decorative lines */}
                <div className="absolute left-[-38px] top-1/2 -translate-y-1/2 space-y-2">
                  <span className="block h-1 w-6 rounded-full bg-blue-200" />
                  <span className="block h-1 w-4 rounded-full bg-blue-300" />
                  <span className="block h-1 w-6 rounded-full bg-blue-200" />
                </div>

                {/* Right decorative lines */}
                <div className="absolute right-[-38px] top-1/2 -translate-y-1/2 space-y-2">
                  <span className="block h-1 w-6 rounded-full bg-blue-200" />
                  <span className="block h-1 w-4 rounded-full bg-blue-300" />
                  <span className="block h-1 w-6 rounded-full bg-blue-200" />
                </div>

                {/* Main circle */}
                <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-blue-50 shadow-sm">
                  {/* Envelope icon */}
                  <svg
                    className="h-10 w-10 text-blue-400"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path d="M3 8l9 6 9-6" />
                    <rect x="3" y="6" width="18" height="12" rx="2" />
                  </svg>
                </div>
              </div>

              {/* Heading */}
              <h3 className="text-3xl font-bold text-gray-900 mb-2">
                Thank You
              </h3>

              {/* Message */}
              <p className="text-gray-600 text-sm leading-relaxed mb-8">
                You have successfully submitted your information.
                <br />
                Our team at will reach out to you
                within <strong>24 hours</strong>.
              </p>

              {/* Button */}
              <button
                onClick={() => setShowPopup(false)}
                className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-medium text-white hover:bg-blue-700 transition"
              >
                Back to homepage
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ContactForm;
