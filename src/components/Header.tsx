"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { Search, ChevronDown, Calendar, ArrowRight } from "lucide-react";

interface SearchSuggestion {
  title: string;
  targetId: string;
  type: string;
}

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState<SearchSuggestion[]>([]);
  const autocompleteRef = useRef<HTMLDivElement>(null);

  // Search autocomplete database updated for absolute section matching
  const searchableItems: SearchSuggestion[] = [
    { title: "Our Vision & Core Aims", targetId: "aims", type: "Section" },
    {
      title: "Members Profiles & Directory",
      targetId: "members",
      type: "Section",
    },
    {
      title: "Contact Information & Support",
      targetId: "contact",
      type: "Section",
    },
    {
      title: "Eid Kabir 2026 Reunion",
      targetId: "events",
      type: "Timeline",
    },
    {
      title: "2027 Up Next / Stay Tuned Roadmap",
      targetId: "events",
      type: "Timeline",
    },
  ];

  // Change background when scrolling down
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Filter input for instant autocompletion
  useEffect(() => {
    if (searchQuery.trim().length > 0) {
      const filtered = searchableItems.filter((item) =>
        item.title.toLowerCase().includes(searchQuery.toLowerCase()),
      );
      setSuggestions(filtered);
    } else {
      setSuggestions([]);
    }
  }, [searchQuery]);

  // Close suggestions box if clicking outside the component wrapper
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        autocompleteRef.current &&
        !autocompleteRef.current.contains(e.target as Node)
      ) {
        setSuggestions([]);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Reliable, clean section jumps bypassing Next.js edge router quirks
  const scrollToSection = (id: string) => {
    setIsMenuOpen(false);
    setSuggestions([]);
    setSearchQuery("");

    if (id === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80; // offset to prevent title content overlaps
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition =
        elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || isMenuOpen
          ? "bg-[#001428]/95 backdrop-blur-md shadow-md py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-12 lg:px-24 flex items-center justify-between gap-4">
        {/* LOGO AND TITLE */}
        <div
          onClick={() => scrollToSection("/")}
          className="flex items-center gap-3 group shrink-0 cursor-pointer"
        >
          <div className="relative h-10 w-10 overflow-hidden rounded-full border border-amber-400/40 bg-slate-900">
            <Image
              src="/saldefilogo.jpg"
              alt="SALDEFI Crest"
              fill
              className="object-cover"
            />
          </div>
          <span className="font-black tracking-wider text-sm sm:text-base text-white group-hover:text-amber-400 transition-colors">
            SALDEFI <span className="text-[#d4af37]">UNITED</span>
          </span>
        </div>

        {/* DESKTOP CONTENT BLOCK - Updated layout to maximize primary nav room */}
        <div className="hidden md:flex items-center flex-1 justify-between pl-8 lg:pl-16">
          {/* Main Desktop Links pushed leftward in space container */}
          <nav className="flex items-center gap-6 lg:gap-8 text-xs lg:text-sm font-semibold text-slate-200 ml-auto mr-8 lg:mr-12">
            <button
              onClick={() => scrollToSection("/")}
              className="relative py-1 group hover:text-amber-400 transition-colors"
            >
              Home
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#d4af37] transition-all duration-300 group-hover:w-full" />
            </button>
            <button
              onClick={() => scrollToSection("aims")}
              className="relative py-1 group hover:text-amber-400 transition-colors"
            >
              Our Vision
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#d4af37] transition-all duration-300 group-hover:w-full" />
            </button>

            {/* EXPANDED EVENTS MEGA DROPDOWN */}
            <div className="relative group py-2">
              <button
                onClick={() => scrollToSection("events")}
                className="flex items-center gap-1 py-1 hover:text-amber-400 text-slate-200 transition-colors focus:outline-none"
              >
                <span>Events</span>
                <ChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180" />
              </button>

              {/* Dropdown Card */}
              <div className="absolute left-1/2 -translate-x-1/2 top-full mt-1 w-80 bg-[#001428] border border-slate-800 Flyout UI rounded-xl shadow-2xl p-4 opacity-0 pointer-events-none scale-95 group-hover:opacity-100 group-hover:pointer-events-auto group-hover:scale-100 transition-all duration-200 origin-top z-50">
                <div className="space-y-4">
                  <div className="border-b border-slate-800/80 pb-2">
                    <div className="flex items-center gap-2 text-amber-400 font-bold text-xs uppercase tracking-wider">
                      <Calendar className="h-3.5 w-3.5" />
                      <span>Union Events</span>
                    </div>
                  </div>

                  {/* 2026 - Eid Kabir Reunion */}
                  <div
                    className="group/item cursor-pointer"
                    onClick={(e) => {
                      e.stopPropagation();
                      scrollToSection("events");
                    }}
                  >
                    <div className="flex items-center justify-between text-white font-bold text-xs mb-1">
                      <span>Eid Kabir Reunion (2026)</span>
                      <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-1.5 py-0.5 rounded font-medium">
                        Done
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 leading-relaxed group-hover/item:text-slate-200 transition-colors mb-2">
                      Our massive homecoming gathering! Catching up, taking
                      memories, and establishing our roots.
                    </p>

                    <div className="grid grid-cols-3 gap-1.5 pt-1 opacity-80 group-hover/item:opacity-100 transition-opacity">
                      <div className="relative h-10 bg-slate-800 rounded overflow-hidden border border-slate-700/50">
                        <Image
                          src="/events/img1.jpeg"
                          alt="Reunion 1"
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="relative h-10 bg-slate-800 rounded overflow-hidden border border-slate-700/50">
                        <Image
                          src="/events/img2.jpeg"
                          alt="Reunion 2"
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="relative h-10 bg-slate-800 rounded overflow-hidden border border-slate-700/50">
                        <div className="absolute inset-0 bg-amber-400/10 flex items-center justify-center text-[9px] font-bold text-amber-400">
                          + More
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 2027 - Up Next / Stay Tuned */}
                  <div
                    className="group/item cursor-pointer pt-3 border-t border-slate-800/50"
                    onClick={(e) => {
                      e.stopPropagation();
                      scrollToSection("events");
                    }}
                  >
                    <div className="flex items-center justify-between text-white font-bold text-xs mb-1">
                      <span>Next Up 2027</span>
                      <span className="flex items-center gap-1 text-[10px] bg-amber-400/10 text-amber-400 px-1.5 py-0.5 rounded font-medium">
                        <span className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse" />
                        Up Next
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 italic leading-relaxed group-hover/item:text-slate-300 transition-colors">
                      Something big is cooking for next year. Stay tuned,
                      PaceSetter!
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={() => scrollToSection("members")}
              className="relative py-1 group hover:text-amber-400 transition-colors"
            >
              Members
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#d4af37] transition-all duration-300 group-hover:w-full" />
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="relative py-1 group hover:text-amber-400 transition-colors"
            >
              Contact
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#d4af37] transition-all duration-300 group-hover:w-full" />
            </button>
          </nav>

          {/* Hard right aligned Search Bar layout */}
          <div ref={autocompleteRef} className="relative w-44 lg:w-56 shrink-0">
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Quick search..."
                className="w-full bg-slate-900/80 border border-slate-700/80 rounded-lg pl-3 pr-8 py-1.5 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-amber-400 transition-colors"
              />
              <span className="absolute right-2.5 top-2 text-slate-400">
                <Search className="h-3.5 w-3.5" />
              </span>
            </div>

            {/* Suggestions Overlay Container */}
            {suggestions.length > 0 && (
              <div className="absolute right-0 top-full mt-2 w-64 lg:w-72 bg-[#001428] border border-slate-800 rounded-xl shadow-2xl overflow-hidden z-50">
                <div className="p-2 flex flex-col max-h-60 overflow-y-auto">
                  {suggestions.map((item, index) => (
                    <button
                      key={index}
                      onClick={() => scrollToSection(item.targetId)}
                      className="w-full text-left p-2 hover:bg-slate-800/60 rounded-lg transition-colors flex items-center justify-between group"
                    >
                      <div>
                        <p className="text-xs font-semibold text-slate-200 group-hover:text-amber-400 transition-colors">
                          {item.title}
                        </p>
                        <span className="text-[9px] text-slate-500 uppercase tracking-wider">
                          {item.type}
                        </span>
                      </div>
                      <ArrowRight className="h-3 w-3 text-slate-500 group-hover:text-amber-400 group-hover:translate-x-0.5 transition-all" />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* MOBILE MENU INTERACTION ICON */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            type="button"
            className="text-slate-200 hover:text-amber-400 focus:outline-none p-2"
            aria-label="Toggle Menu"
          >
            {isMenuOpen ? (
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* MOBILE DROPDOWN LINKS & SEARCH BAR */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isMenuOpen
            ? "max-h-[420px] border-t border-slate-800 mt-3 opacity-100"
            : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-6 py-4 bg-[#001428] space-y-4 flex flex-col">
          {/* Mobile Search Input */}
          <div className="relative w-full">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search sections or timelines..."
              className="w-full bg-slate-900/80 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-amber-400 transition-colors"
            />
            <span className="absolute right-3 top-2.5 text-slate-400">
              <Search className="h-4 w-4" />
            </span>

            {/* Mobile Suggestions */}
            {suggestions.length > 0 && (
              <div className="mt-1 w-full bg-slate-900 border border-slate-800 rounded-lg overflow-hidden max-h-40 overflow-y-auto">
                {suggestions.map((item, index) => (
                  <div
                    key={index}
                    onClick={() => scrollToSection(item.targetId)}
                    className="p-2 border-b border-slate-800/60 text-xs text-slate-300 active:bg-slate-800 flex justify-between items-center cursor-pointer"
                  >
                    <span>{item.title}</span>
                    <span className="text-[9px] text-amber-400 bg-amber-400/10 px-1 rounded">
                      {item.type}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Mobile Nav Links pointing to correct IDs */}
          <button
            onClick={() => scrollToSection("/")}
            className="text-left text-sm font-medium text-slate-200 hover:text-amber-400 py-1 transition-colors"
          >
            Home
          </button>
          <button
            onClick={() => scrollToSection("aims")}
            className="text-left text-sm font-medium text-slate-200 hover:text-amber-400 py-1 transition-colors"
          >
            Our Vision
          </button>
          <button
            onClick={() => scrollToSection("events")}
            className="text-left text-sm font-medium text-slate-200 hover:text-amber-400 py-1 transition-colors"
          >
            Events
          </button>
          <button
            onClick={() => scrollToSection("members")}
            className="text-left text-sm font-medium text-slate-200 hover:text-amber-400 py-1 transition-colors"
          >
            Members
          </button>
          <button
            onClick={() => scrollToSection("contact")}
            className="text-left text-sm font-medium text-slate-200 hover:text-amber-400 py-1 transition-colors"
          >
            Contact
          </button>
        </div>
      </div>
    </header>
  );
}
