import { ArrowUpRight, Check } from "lucide-react";
import Link from "next/link";

export default function CoursesSection() {
  const courses = [
    {
      id: "crash",
      name: "8 Sessions Crash Course",
      intro:
        "A fast-paced introduction to modeling for those ready to dive in.",
      price: "₹5,000",
      duration: "1 Month",
      features: [
        "Polaroids Shoot provided",
        "Walk & Posing Fundamentals",
        "Fast-paced learning",
        "Performance based opportunities",
        "1hr session (4 fresh + 4 practice)",
        "Batch: 15 students",
      ],
      isHighlight: false,
    },
    {
      id: "main",
      name: "24 Sessions Main-Course",
      intro:
        "Build a strong foundation for your modeling career with our flagship program.",
      price: "₹15,000",
      duration: "3 Months",
      features: [
        "Polaroids & Test Shoot provided",
        "Comprehensive Industry Topics",
        "Personal Grooming",
        "Mastering Walk & Posing",
        "Exclusive TMH Model Book",
        "1hr session (12 fresh + 12 practice)",
        "Batch: 15 students",
      ],
      isHighlight: true, // This triggers the Orange Gradient
    },
    {
      id: "premium",
      name: "One-on-One Premium",
      intro:
        "Experience personalized training tailored to your unique strengths.",
      price: "₹30,000",
      duration: "3 Months",
      features: [
        "Dedicated Personal Mentorship",
        "In-depth Industry Topics",
        "Tailored Personal Grooming",
        "Advanced Posing Skills",
        "TMH Signature Model Book",
        "1hr session (12 fresh + 12 practice)",
        "Batch: 1 student only",
      ],
      isHighlight: false,
    },
  ];

  return (
    <section
      id="courses"
      className="py-24 bg-[#f5f5f5] text-black font-sans selection:bg-orange-500 selection:text-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-5xl sm:text-6xl font-black uppercase tracking-tighter mb-4 text-black">
            Simple Packages for
            <br />
            Every Stage
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-sm md:text-base pt-2">
            Whether you are just starting out or looking for personal
            mentorship, we have a structured path for your modeling career.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-3 gap-8 items-start">
          {courses.map((course) => (
            <div
              key={course.id}
              className={`
                relative rounded-3xl p-8 flex flex-col h-full transition-transform duration-300 hover:-translate-y-2
                ${
                  course.isHighlight
                    ? "bg-gradient-to-br from-[#222222] to-[#282525] text-white shadow-2xl shadow-orange-900/20 scale-105 md:-mt-4 z-10"
                    : "bg-[#111111] border border-gray-800 text-white"
                }
              `}
            >
              {/* Popular Tag for Highlight Card */}
              {course.isHighlight && (
                <span className="absolute top-6 right-6 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide">
                  Popular
                </span>
              )}

              {/* Card Header */}
              <div className="mb-6">
                <h3
                  className={`text-lg font-medium mb-4 ${
                    course.isHighlight ? "text-white/90" : "text-white"
                  }`}
                >
                  {course.name}
                </h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-5xl font-bold tracking-tighter">
                    {course.price}
                  </span>
                  <span
                    className={`text-sm ${
                      course.isHighlight ? "text-white/80" : "text-gray-500"
                    }`}
                  >
                    / {course.duration}
                  </span>
                </div>
                <p
                  className={`mt-4 text-sm leading-relaxed ${
                    course.isHighlight ? "text-white/90" : "text-gray-400"
                  }`}
                >
                  {course.intro}
                </p>
              </div>

              {/* Features List */}
              <div className="flex-grow space-y-4 mb-10">
                {course.features.map((feature, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div
                      className={`
                      mt-0.5 min-w-[18px] h-[18px] rounded-full flex items-center justify-center
                      ${
                        course.isHighlight
                          ? "bg-white text-orange-600"
                          : "text-orange-500"
                      }
                    `}
                    >
                      <Check size={14} strokeWidth={4} />
                    </div>
                    <span
                      className={`text-sm ${
                        course.isHighlight ? "text-white" : "text-gray-300"
                      }`}
                    >
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              {/* CTA Button */}

              <Link href="#contact" className="flex items-center gap-2">
                <button
                  className={`
                group w-full py-4 px-6 rounded-full flex items-center justify-between font-semibold transition-all
                ${
                  course.isHighlight
                    ? "bg-white text-orange-600 hover:bg-gray-50"
                    : "bg-[#1A1A1A] text-white hover:bg-[#252525] border border-gray-800"
                }
              `}
                >
                  <span>Get in Touch</span>
                  <div
                    className={`
                    w-8 h-8 rounded-full flex items-center justify-center transition-transform group-hover:rotate-45
                    ${course.isHighlight ? "bg-orange-100" : "bg-white/10"}
                    `}
                  >
                    <ArrowUpRight size={18} />
                  </div>
                </button>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
