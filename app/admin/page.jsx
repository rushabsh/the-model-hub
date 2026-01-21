"use client";

import React, { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import {
  Check,
  HelpCircle,
  Image as ImageIcon,
  Upload,
  Link as LinkIcon,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function AdminGallery() {
  const [form, setForm] = useState({
    title: "",
    imageUrl: "",
  });

  const [isWidgetLoading, setIsWidgetLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isValidImage, setIsValidImage] = useState(false);
  const [error, setError] = useState("");

  const isBlockedUrl = (url) => {
    try {
      const parsed = new URL(url);
      return parsed.pathname.startsWith("/_next/image");
    } catch {
      return true; // invalid URL
    }
  };

  // ===============================
  // CLOUDINARY UPLOAD
  // ===============================
  const openUploadWidget = () => {
    setIsWidgetLoading(true);

    if (!window.cloudinary) {
      setIsWidgetLoading(false);
      toast.error("Cloudinary not loaded");
      return;
    }

    window.cloudinary.openUploadWidget(
      {
        cloudName: "dcppfss4b",
        uploadPreset: "gallery_unsigned",
        multiple: true,
        maxFiles: 20,
        folder: "gallery",
        clientAllowedFormats: ["jpg", "jpeg", "png", "webp", "avif"],
        maxFileSize: 5 * 1024 * 1024,
      },
      async (error, result) => {
        if (result?.event === "displayed") {
          setIsWidgetLoading(false);
        }

        if (result?.event === "close" || result?.event === "abort") {
          setIsWidgetLoading(false);
          return;
        }

        if (error) {
          setIsWidgetLoading(false);
          toast.error("Upload failed");
          return;
        }

        if (result?.event === "success") {
          try {
            await axios.post("/api/gallery", {
              title: result.info.original_filename,
              imageUrl: result.info.secure_url,
            });

            toast.success("Image uploaded");
          } catch {
            toast.error("Failed to save image");
          }
        }

        if (result?.event === "queues-end") {
          toast.success("All uploads completed");
        }
      }
    );
  };

  const handleUrlChange = (e) => {
    const value = e.target.value.trim();

    setForm((prev) => ({ ...prev, imageUrl: value }));
    setIsValidImage(false);
    setError("");

    if (!value) return;

    // ❌ BLOCK _next/image URLs
    if (isBlockedUrl(value)) {
      setError("Invalid URL");
      toast.error("Invali image URLs are not allowed");
      setForm((prev) => ({ ...prev, imageUrl: "" }));
      return;
    }

    if (!value.startsWith("http")) {
      setError("Invalid URL format");
      toast.error("URL must start with http or https");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title || !form.imageUrl || !isValidImage) {
      toast.error("Please provide valid image & title");
      return;
    }

    setIsSubmitting(true);
    try {
      await axios.post("/api/gallery", form);
      toast.success("Published to gallery");
      console.log("form", form);

      setForm({ title: "", imageUrl: "" });
      setIsValidImage(false);
    } catch {
      toast.error("Publish failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  const router = useRouter();

  const logout = () => {
    localStorage.removeItem("isLoggedIn");
    toast.success("Logged out");
    router.push("/login");
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* BACKGROUND */}
      <div
        className="absolute inset-0 bg-cover bg-center scale-105"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d?q=80&w=1920)",
        }}
      />
      <div className="absolute inset-0 bg-black/50" />

      {/* LOADER */}
      {isWidgetLoading && (
        <div className="fixed inset-0 z-[9999] bg-black/80 backdrop-blur flex items-center justify-center">
          <div className="flex flex-col items-center gap-4">
            <div className="w-10 h-10 border-2 border-white/20 border-t-white rounded-full animate-spin" />
            <p className="text-white text-[11px] uppercase tracking-widest">
              Loading uploader…
            </p>
          </div>
        </div>
      )}

      {/* CONTENT */}
      <div className="relative z-10 min-h-screen flex items-center justify-center p-6">
        <div
          className="bg-black/80 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl w-full max-w-md md:max-w-3xl lg:max-w-4xl
 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2
 overflow-hidden"
        >
          {/* PREVIEW (TOP ON MOBILE ONLY) */}
          <div className="order-1 lg:order-2 bg-white/5 flex items-center justify-center p-8 mb-6 lg:mb-0">
            <div className="w-full aspect-square rounded-2xl border border-white/10 overflow-hidden relative">
              {form.imageUrl ? (
                <img
                  src={form.imageUrl}
                  alt="Preview"
                  className="w-full h-full object-cover"
                  onLoad={() => setIsValidImage(true)}
                  onError={() => {
                    setIsValidImage(false);
                    toast.error("Image preview failed");
                  }}
                />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                  <ImageIcon className="w-16 h-16 opacity-10" />
                  <p className="text-[10px] uppercase tracking-widest">
                    Awaiting Image
                  </p>
                </div>
              )}
            </div>

            {isValidImage && (
              <div className="mt-4 flex items-center gap-2 text-green-400 text-[10px] uppercase tracking-widest">
                <Check className="w-3 h-3" /> Image Ready
              </div>
            )}
          </div>

          {/* FORM */}
          <div className="order-2 lg:order-1 p-8 lg:p-12 space-y-8 border-r border-white/5">
            <header>
              <img
                src="/Logo1-removebg.png"
                alt="logo"
                className="h-20 brightness-0 invert"
              />
              <h1 className="text-3xl font-light text-white">
                New <span className="font-serif italic">Gallery Entry</span>
              </h1>
            </header>

            <form onSubmit={handleSubmit} className="space-y-6">
              <button
                type="button"
                onClick={openUploadWidget}
                className="w-full flex items-center justify-center gap-3 py-4 bg-white/10 text-white text-xs font-bold rounded-xl hover:bg-white/20 uppercase tracking-widest"
              >
                <Upload className="w-4 h-4" />
                Upload via Gallery
              </button>

              <div className="flex items-center gap-3">
                <div className="h-px flex-1 bg-white/10" />
                <span className="text-[9px] text-white/40 uppercase tracking-widest">
                  OR
                </span>
                <div className="h-px flex-1 bg-white/10" />
              </div>

              <div className="relative">
                <LinkIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <input
                  value={form.imageUrl}
                  onChange={handleUrlChange}
                  placeholder="Paste url..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-4 text-sm text-white outline-none"
                />
              </div>

              <input
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="Entry title"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-sm text-white outline-none"
                required
              />

              <button
                type="submit"
                disabled={!isValidImage || isSubmitting}
                className="w-full py-4 bg-white text-black text-xs font-bold rounded-xl uppercase tracking-widest disabled:opacity-50"
              >
                {isSubmitting ? "Publishing..." : "Publish to Gallery"}
              </button>

              <Link
                href="/"
                className="w-full py-4 border border-white/20 text-white text-xs font-bold rounded-xl flex items-center justify-center uppercase tracking-widest hover:bg-white hover:text-black transition"
              >
                ← Back to Home
              </Link>

              <button
                onClick={logout}
                className="w-full py-4 bg-white text-black text-xs font-bold rounded-xl uppercase tracking-widest disabled:opacity-50"
              >
                Logout
              </button>
              <Link
                href="/#contact"
                className="flex justify-center gap-2 text-[10px] text-gray-500 uppercase tracking-widest"
              >
                <HelpCircle className="w-3 h-3" />
                Technical Support
              </Link>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
