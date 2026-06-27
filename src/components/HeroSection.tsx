"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, Variants } from "framer-motion";

export default function HeroSection() {
  // Explicitly typing variants handles the TypeScript ease error perfectly
  const fadeInUp: Variants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  return (
    <section className="relative min-h-screen w-full flex items-center overflow-hidden bg-[#001428] text-white">
      {/* Background Image: using hero.jpg for the group shot */}
      <div className="absolute inset-0 z-0 h-full w-full">
        <Image
          src="/hero2.jpg"
          alt="International Katsina Schools Students"
          fill
          priority
          className="object-cover object-center md:object-[right_center]"
        />
      </div>

      {/* Dark Navy Gradient Overlay matching the logo color */}
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#001428] via-[#001428]/85 md:via-[#001428]/70 to-transparent" />

      {/* Main Content */}
      <div className="relative z-20 mx-auto max-w-7xl w-full px-6 py-32 sm:px-12 lg:px-24">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="max-w-xl lg:max-w-2xl text-left"
        >
          {/* Everyday English Badge */}
          <motion.span
            variants={fadeInUp}
            className="inline-flex items-center rounded-full bg-amber-500/10 px-4 py-1.5 text-xs sm:text-sm font-medium text-amber-400 ring-1 ring-inset ring-amber-500/30 mb-6 backdrop-blur-md"
          >
            SALDEFI Alumni Reunion
          </motion.span>

          {/* Simple, clear everyday title */}
          <motion.h1
            variants={fadeInUp}
            className="text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl text-white"
          >
            Welcome To Saldefi, <br />
            <span className="text-[#d4af37]">PaceSetters United!</span>
          </motion.h1>

          {/* Clean, no-nonsense description */}
          <motion.p
            variants={fadeInUp}
            className="mt-6 text-base sm:text-lg leading-8 text-slate-200"
          >
            It has been a long time, but we are still one big family. Let's
            catch up, celebrate how far we've come, and look out for one
            another.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            variants={fadeInUp}
            className="mt-10 flex flex-col sm:flex-row items-center gap-4"
          >
            <Link
              href="#aims"
              className="w-full sm:w-auto text-center rounded-xl bg-amber-500 px-6 py-3.5 text-sm font-bold text-[#001428] shadow-lg hover:bg-amber-400 transition-all duration-200 active:scale-95"
            >
              See Our Goals
            </Link>

            <Link
              href="#contacts"
              className="w-full sm:w-auto text-center rounded-xl bg-white/10 px-6 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-white/20 backdrop-blur-md transition-all duration-200 border border-white/20 active:scale-95"
            >
              Get In Touch
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
