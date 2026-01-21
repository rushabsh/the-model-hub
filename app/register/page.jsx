"use client";

import { useState } from "react";
import { Mail, Lock, Eye, EyeOff, ArrowRight } from "lucide-react";
import toast from "react-hot-toast";
import Link from "next/link";
import axios from "axios";

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();

    if (!email || !password || !confirmPassword) {
      toast.error("All fields are required");
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    try {
      const res = await axios.post("/api/auth/register", { email, password });
      console.log("data", email, password);
      toast.success("User registered successfully");
      setEmail("");
      setPassword("");
      setConfirmPassword("");
    } catch (error) {
      toast.error("Failed to register user");
      console.log("Error", error);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* BACKGROUND */}
      <div
        className="absolute inset-0 bg-cover bg-center scale-105"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1920)",
        }}
      />
      <div className="absolute inset-0 bg-black/70" />

      {/* LIGHT EFFECT */}
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-white/10 blur-[200px] rounded-full" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-white/10 blur-[180px] rounded-full" />

      {/* CARD */}
      <div className="relative z-10 min-h-screen flex items-center justify-center">
        <div className="w-full max-w-[460px] px-8 py-14 rounded-xl border border-white/20 bg-white/10 backdrop-blur-2xl shadow-[0_40px_120px_rgba(0,0,0,0.8)]">
          {/* BRAND */}
          <div className="text-center mb-12">
            <h1 className="text-white text-3xl font-extralight tracking-[0.35em] uppercase">
              The Model Hub
            </h1>
            <p className="mt-3 text-[10px] text-white/50 uppercase tracking-[0.6em]">
              Create Secure Access
            </p>
          </div>

          {/* FORM */}
          <form onSubmit={handleRegister} className="space-y-7">
            {/* EMAIL */}
            <div className="relative">
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-transparent border-b border-white/30 py-3 px-2 pr-8 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-white transition"
              />
              <Mail className="absolute right-2 top-3 w-4 h-4 text-white/40" />
            </div>

            {/* PASSWORD */}
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-transparent border-b border-white/30 py-3 px-2 pr-14 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-white transition"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-2 top-3 text-white/50 hover:text-white"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>

            {/* CONFIRM PASSWORD */}
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full bg-transparent border-b border-white/30 py-3 px-2 pr-8 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-white transition"
              />
              <Lock className="absolute right-2 top-3 w-4 h-4 text-white/40" />
            </div>

            {/* SUBMIT */}
            <button
              type="submit"
              className="mt-6 w-full py-5 bg-white/90 text-black text-[11px] font-bold uppercase tracking-[0.4em] flex items-center justify-center gap-3 hover:tracking-[0.55em] transition-all duration-700"
            >
              Create Access
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* FOOTER */}
          <p className="text-[10px] text-white mt-10 uppercase tracking-[0.4em] text-center">
            <Link href={"/login"} className="mt-20 text-center">
              Admin Login
            </Link>
          </p>
        </div>
      </div>

      {/* VERSION */}
      <div className="hidden sm:block absolute bottom-6 w-full text-center text-[9px] text-white/20 tracking-[0.8em]">
        THE MODEL HUB
      </div>
    </div>
  );
}
