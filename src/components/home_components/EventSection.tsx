"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, Sparkles } from "lucide-react";

export default function EventSection() {
  const [selectedYear, setSelectedYear] = useState<number>(2026);
  const dateInputRef = useRef<HTMLInputElement>(null);

  // Stored images from your public/events/ folder
  const previewImages = [
    { src: "/events/img3.jpeg", alt: "SALDEFI Reunion Group Photo" },
    { src: "/events/img2.jpeg", alt: "Alumni Networking Highlights" },
    { src: "/events/img1.jpeg", alt: "Reunion Celebration Moments" },
    { src: "/events/img4.jpeg", alt: "Interactive Panel Session" },
  ];

  // Triggers the native HTML5 calendar picker
  const handleCalendarClick = () => {
    if (dateInputRef.current) {
      dateInputRef.current.showPicker();
    }
  };

  // Extracts the year ensuring it remains >= 2026
  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.value) {
      const date = new Date(e.target.value);
      const year = date.getFullYear();
      if (year >= 2026) {
        setSelectedYear(year);
      }
    }
  };

  return (
    <section
      id="events"
      className="py-20 bg-[#0a192f] text-white overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-12 lg:px-24">
        {/* INTERACTIVE YEAR FILTERS */}
        <div className="flex items-center gap-3 mb-8 bg-[#0d223f] p-2 rounded-xl w-fit border border-slate-800/80 shadow-inner">
          <button
            onClick={() => setSelectedYear(2026)}
            className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-lg transition-all ${
              selectedYear === 2026
                ? "bg-amber-400 text-[#0a192f] shadow-md"
                : "text-slate-400 hover:text-white hover:bg-slate-800/40"
            }`}
          >
            2026
          </button>

          <button
            onClick={() => setSelectedYear(2027)}
            className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-lg transition-all ${
              selectedYear === 2027
                ? "bg-amber-400 text-[#0a192f] shadow-md"
                : "text-slate-400 hover:text-white hover:bg-slate-800/40"
            }`}
          >
            2027
          </button>

          {/* CUSTOM CALENDAR PICKER BUTTON */}
          <div className="relative flex items-center">
            <input
              type="date"
              ref={dateInputRef}
              min="2026-01-01"
              onChange={handleDateChange}
              className="absolute pointer-events-none opacity-0 w-0 h-0"
            />
            <button
              onClick={handleCalendarClick}
              className={`p-2 rounded-lg transition-all flex items-center gap-2 text-xs sm:text-sm font-bold ${
                selectedYear > 2027
                  ? "bg-amber-400 text-[#0a192f] shadow-md"
                  : "text-slate-400 hover:text-white hover:bg-slate-800/40"
              }`}
              title="Pick a custom year"
            >
              <Calendar className="h-4 w-4 shrink-0" />
              {selectedYear > 2027 && <span>{selectedYear}</span>}
            </button>
          </div>
        </div>

        {/* SECTION HEADER BLOCK */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-2 text-amber-400 font-bold text-xs uppercase tracking-wider">
              <Sparkles className="h-4 w-4" />
              <span>
                {selectedYear === 2026 ? "Past Events" : "Future Plans"}
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-black tracking-tight transition-all duration-300">
              {selectedYear === 2026 ? (
                <>
                  Eid Kabir Reunion <span className="text-amber-400">2026</span>
                </>
              ) : (
                <>
                  Our Plans for{" "}
                  <span className="text-amber-400">{selectedYear}</span>
                </>
              )}
            </h2>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed min-h-[72px]">
              {selectedYear === 2026
                ? "A wonderful event where friends came together to catch up, reconnect, and discuss our next steps. The great conversations and shared moments helped us plan well for the coming years."
                : `We are currently working hard behind the scenes on our plans for ${selectedYear}. We are setting up new projects, community updates, and great activities for all our members.`}
            </p>
          </div>

          {/* DYNAMIC VIEW ALL BUTTON (Only visible on 2026 active state) */}
          {selectedYear === 2026 && (
            <Link
              href="/events"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-amber-400 hover:text-[#0a192f] border border-amber-400/30 hover:border-amber-400 bg-amber-400/5 hover:bg-amber-400 px-5 py-3 rounded-xl transition-all duration-300 group shrink-0 w-fit"
            >
              <span>View All Photos (10+)</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          )}
        </div>

        {/* MAIN DISPLAY LOGIC GRID (Maintains 2 columns strictly on mobile layout) */}
        {selectedYear === 2026 ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {previewImages.map((img, index) => (
              <div
                key={index}
                className="relative h-44 sm:h-64 md:h-72 rounded-xl sm:rounded-2xl overflow-hidden border border-slate-800 bg-[#0d223f] group shadow-md"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-w-640px) 50vw, (max-w-1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  priority={index < 2}
                />
              </div>
            ))}
          </div>
        ) : (
          /* ROADMAP / UPCOMING EVENT PLACEHOLDER CARD */
          <div className="w-full border-2 border-dashed border-slate-700 bg-[#0d223f]/40 rounded-2xl p-8 sm:p-12 flex flex-col items-center justify-center text-center space-y-4 animate-fade-in shadow-md">
            <div className="h-12 w-12 rounded-full bg-amber-400/10 flex items-center justify-center border border-amber-400/20 text-amber-400">
              <Calendar className="h-6 w-6 animate-pulse" />
            </div>
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-slate-200">
                Something big is coming!
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 max-w-md">
                We are working on the next set of events for {selectedYear}.
                Please check back soon!
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
