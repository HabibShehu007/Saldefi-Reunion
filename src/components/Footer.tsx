"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Saldefi Newsletter Sub:", email);
    setEmail("");
  };

  return (
    <footer className="bg-[#071324] text-slate-200 border-t border-slate-800/60 font-sans">
      {/* 1. STAY UPDATED NEWSLETTER BANNER */}
      <div className="bg-[#0d223f] border-b border-slate-800/50 py-6 sm:py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-12 lg:px-24 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-center lg:text-left">
            <div className="h-12 w-12 rounded-full bg-amber-400 flex items-center justify-center text-[#0a192f] shrink-0 shadow-inner hidden sm:flex">
              <Mail className="h-5 w-5" />
            </div>
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-white tracking-tight">
                Stay Updated
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 max-w-md">
                Subscribe to our newsletter for the latest union updates, event
                announcements, and community news.
              </p>
            </div>
          </div>

          <form
            onSubmit={handleSubscribe}
            className="w-full max-w-md flex items-center bg-white rounded-xl overflow-hidden shadow-md p-1"
          >
            <input
              type="email"
              placeholder="Enter your email address"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 text-slate-800 text-sm focus:outline-none bg-transparent placeholder-slate-400"
            />
            <button
              type="submit"
              className="bg-amber-400 hover:bg-amber-500 text-[#0a192f] font-bold text-xs sm:text-sm px-6 py-2.5 rounded-lg transition-colors duration-200 shrink-0 shadow-sm"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* 2. MAIN FOOTER LINKS GRID */}
      <div className="mx-auto max-w-7xl px-4 sm:px-12 lg:px-24 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
          {/* Brand/Identity Segment */}
          <div className="md:col-span-5 space-y-5">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-full bg-amber-400 flex items-center justify-center text-[#0a192f] font-black text-sm border border-amber-300/20 shadow-md">
                SD
              </div>
              <div>
                <span className="block text-lg font-black tracking-wider text-white uppercase leading-none">
                  SALDEFI
                </span>
                <span className="block text-[11px] font-bold text-amber-400 tracking-widest uppercase">
                  Development Union
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-sm">
              Empowering members, fostering collaboration, and building a
              progressive framework for sustainable community growth.
            </p>

            {/* Social Media Links - Enhanced Visibility Layout */}
            <div className="flex items-center gap-3 pt-2">
              {/* Facebook */}
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-blue-600 hover:bg-blue-500 transition-colors flex items-center justify-center shrink-0 shadow-md transform hover:-translate-y-0.5 duration-200"
                title="Facebook"
              >
                <img
                  src="https://cdn.simpleicons.org/facebook/%23FFFFFF"
                  alt="Facebook"
                  className="w-5 h-5 block filter brightness-100 contrast-120"
                />
              </a>

              {/* X / Twitter */}
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-black border border-slate-700/60 hover:bg-slate-900 transition-colors flex items-center justify-center shrink-0 shadow-md transform hover:-translate-y-0.5 duration-200"
                title="X / Twitter"
              >
                <img
                  src="https://cdn.simpleicons.org/x/%23FFFFFF"
                  alt="X"
                  className="w-4 h-4 block filter brightness-100 contrast-120"
                />
              </a>

              {/* WhatsApp Community */}
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-[#25D366] hover:bg-[#22c35e] transition-colors flex items-center justify-center shrink-0 shadow-md transform hover:-translate-y-0.5 duration-200"
                title="WhatsApp Community"
              >
                <img
                  src="https://cdn.simpleicons.org/whatsapp/%23FFFFFF"
                  alt="WhatsApp"
                  className="w-5 h-5 block filter brightness-100 contrast-120"
                />
              </a>

              {/* Instagram */}
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-pink-600 hover:bg-pink-500 transition-colors flex items-center justify-center shrink-0 shadow-md transform hover:-translate-y-0.5 duration-200"
                title="Instagram"
              >
                <img
                  src="https://cdn.simpleicons.org/instagram/%23FFFFFF"
                  alt="Instagram"
                  className="w-5 h-5 block filter brightness-100 contrast-120"
                />
              </a>
            </div>
          </div>

          {/* Column 1: Cleaned Quick Links */}
          <div className="md:col-span-3 space-y-4 md:border-l md:border-slate-800/60 md:pl-6">
            <h4 className="text-xs uppercase font-black text-white tracking-widest">
              Quick Links
            </h4>
            <ul className="space-y-3 text-xs sm:text-sm">
              <li>
                <Link
                  href="/"
                  className="text-slate-400 hover:text-amber-400 transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/#members"
                  className="text-slate-400 hover:text-amber-400 transition-colors"
                >
                  Executives
                </Link>
              </li>
              <li>
                <Link
                  href="/members"
                  className="text-slate-400 hover:text-amber-400 transition-colors"
                >
                  All Members
                </Link>
              </li>
              <li>
                <Link
                  href="/events"
                  className="text-slate-400 hover:text-amber-400 transition-colors"
                >
                  Union Events
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Contact Us Details Block */}
          <div className="md:col-span-4 space-y-4 md:border-l md:border-slate-800/60 md:pl-6">
            <h4 className="text-xs uppercase font-black text-white tracking-widest">
              Contact Us
            </h4>

            <ul className="space-y-3.5 text-xs sm:text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                <span>
                  Saldefi Secretariat Office,
                  <br />
                  Katsina, Katsina State, Nigeria
                </span>
              </li>

              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-amber-400 shrink-0" />
                <a
                  href="tel:+2348000000000"
                  className="hover:text-amber-400 transition-colors"
                >
                  +234 800 000 0000
                </a>
              </li>

              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-amber-400 shrink-0" />
                <a
                  href="mailto:info@saldefi.org"
                  className="hover:text-amber-400 transition-colors"
                >
                  info@saldefi.org
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* 3. BOTTOM UTILITY BAR */}
      <div className="bg-[#050d18] py-4 border-t border-slate-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-12 lg:px-24 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] sm:text-xs text-slate-400/80">
          <p>© 2026 Saldefi Development Union. All Rights Reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/" className="hover:text-amber-400 transition-colors">
              Privacy Policy
            </Link>
            <span className="text-slate-800">|</span>
            <Link href="/" className="hover:text-amber-400 transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
