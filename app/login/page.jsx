"use client";

import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import { User, ArrowRight, Eye, EyeOff } from "lucide-react";
import toast from "react-hot-toast";
import Link from "next/link";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      toast.error("Please enter email and password");
      return;
    }

    try {
      setLoading(true);
      setError("");
      await axios.post("/api/auth/login", { email, password });
      localStorage.setItem("isLoggedIn", "true");
      console.log("Data", email, password);
      toast.success("Login successful");
      router.push("/admin");
    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed");
      setError("Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* BACKGROUND IMAGE */}
      <div
        className="absolute inset-0 bg-cover bg-center scale-105"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1920)",
        }}
      />

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/70" />

      {/* AMBIENT LIGHT */}
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-white/10 blur-[200px] rounded-full" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-white/10 blur-[180px] rounded-full" />

      {/* LOGIN CARD */}
      <div className="relative z-10 min-h-screen flex items-center justify-center">
        <div className="w-full max-w-[460px] px-8 py-14 rounded-xl border border-white/20 bg-white/10 backdrop-blur-2xl shadow-[0_40px_120px_rgba(0,0,0,0.8)]">
          {/* Brand */}
          <div className="text-center mb-12">
            <h1 className="text-white text-3xl font-extralight tracking-[0.35em] uppercase">
              The Model Hub
            </h1>
            <p className="mt-3 text-[10px] text-white/50 uppercase tracking-[0.6em]">
              Private Access Portal
            </p>
          </div>

          {/* FORM */}
          <form onSubmit={handleLogin} className="space-y-8">
            <div className="relative">
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-transparent border-b border-white/30 py-3 px-2 pr-8 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-white transition"
              />
              <User className="absolute right-2 top-3 w-4 h-4 text-white/40" />
            </div>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-transparent border-b border-white/30 py-3 px-2 pr-14 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-white transition"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-2 top-3 text-white/50 hover:text-white transition"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>

            {/* ERROR */}
            {error && (
              <p className="text-center text-[10px] uppercase tracking-widest text-red-400">
                {error}
              </p>
            )}

            {/* SUBMIT BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className="mt-6 w-full py-5 bg-white/90 text-black text-[11px] font-bold uppercase tracking-[0.4em] flex items-center justify-center gap-3 hover:tracking-[0.55em] transition-all duration-700 disabled:opacity-50"
            >
              {loading ? (
                <span className="animate-pulse">Authorizing…</span>
              ) : (
                <>
                  Enter System
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Footer */}
          <p className="text-[10px] text-white mt-10 uppercase tracking-[0.4em] text-center">
            <Link href={"/register"} className="mt-20 text-center">
              Register User
            </Link>
          </p>
        </div>
      </div>

      {/* Version */}
      <div className="hidden sm:block absolute bottom-6 w-full text-center text-[9px] text-white/20 tracking-[0.8em]">
        THE MODEL HUB
      </div>

      {/* Autofill Fix */}
      <style jsx global>{`
        input:-webkit-autofill,
        input:-webkit-autofill:hover,
        input:-webkit-autofill:focus {
          -webkit-text-fill-color: white;
          -webkit-box-shadow: 0 0 0px 1000px rgba(0, 0, 0, 0.6) inset;
        }
      `}</style>
    </div>
  );
}
