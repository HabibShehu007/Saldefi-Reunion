"use client";

import { useState } from "react";
import { Heart, Users, Zap, TrendingUp, ArrowRight } from "lucide-react";
import { motion, Variant } from "framer-motion";

export default function AimsSection() {
  // Track which card is tapped on mobile to show the text overlay
  const [activeCard, setActiveCard] = useState<number | null>(null);

  // Clean data array with crisp Lucide icons
  const aims = [
    {
      id: 1,
      icon: <Heart className="h-6 w-6 sm:h-7 sm:w-7 text-amber-400" />,
      title: "Pure Love & Unity",
      shortDesc: "No drama, no negative energy—just good vibes.",
      fullDesc:
        "We want to create a safe space where every member feels truly welcomed, deeply valued, and genuinely loved. Our focus is strictly on building positive bonds.",
    },
    {
      id: 2,
      icon: <Users className="h-6 w-6 sm:h-7 sm:w-7 text-amber-400" />,
      title: "Staying Connected",
      shortDesc: "Keeping the fire of our old friendships alive.",
      fullDesc:
        "Life moves fast and we all get busy, but this platform makes sure nobody gets left behind. We make it simple to catch up and keep in touch regularly.",
    },
    {
      id: 3,
      icon: <Zap className="h-6 w-6 sm:h-7 sm:w-7 text-amber-400" />,
      title: "Mutual Support",
      shortDesc: "Being there for each other through thick and thin.",
      fullDesc:
        "We are more than just old classmates; we are family. Whether it's career growth, personal milestones, or challenging times, we stand by one another.",
    },
    {
      id: 4,
      icon: <TrendingUp className="h-6 w-6 sm:h-7 sm:w-7 text-amber-400" />,
      title: "Growing Together",
      shortDesc: "Pooling resources to uplift every member.",
      fullDesc:
        "We want to share knowledge, link up for business opportunities, and share success stories that inspire everyone in the community to level up.",
    },
  ];

  const handleCardClick = (id: number) => {
    setActiveCard(activeCard === id ? null : id);
  };

  // Framer Motion variant setups for clear clean scroll triggers
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" as const },
    },
  };

  return (
    <section
      id="aims"
      className="w-full bg-[#0a192f] py-20 px-4 sm:px-12 lg:px-24 text-white"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <motion.div
          className="max-w-3xl mb-12 sm:mb-16"
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-xs sm:text-sm font-bold tracking-wider text-amber-400 uppercase">
            Our Core Vision
          </span>
          <h2 className="text-2xl sm:text-4xl font-black tracking-tight mt-2 text-white">
            What This Union Stands For
          </h2>
          <p className="mt-3 text-slate-300 text-xs sm:text-base leading-relaxed">
            We built this alumni network on simple, solid principles. Here is
            exactly what we are out to achieve together as PaceSetters.
          </p>
        </motion.div>

        {/* 4 Cards Grid Layout */}
        <motion.div
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {aims.map((aim) => (
            <motion.div
              key={aim.id}
              variants={cardVariants}
              onClick={() => handleCardClick(aim.id)}
              className="relative group h-60 sm:h-64 w-full bg-[#112240] border border-slate-700/50 rounded-xl sm:rounded-2xl p-4 sm:p-6 flex flex-col justify-between overflow-hidden cursor-pointer shadow-lg hover:border-amber-400/40 transition-all duration-300"
            >
              {/* Default Card State */}
              <div className="flex flex-col h-full justify-between transition-opacity duration-300 group-hover:opacity-5 opacity-100">
                <div className="p-2 sm:p-3 bg-[#0a192f] border border-slate-700/60 rounded-lg sm:rounded-xl w-fit shadow-inner">
                  {aim.icon}
                </div>
                <div>
                  <h3 className="text-sm sm:text-lg font-bold text-slate-100 mb-1">
                    {aim.title}
                  </h3>
                  <p className="text-[11px] sm:text-sm text-slate-400 leading-normal sm:leading-relaxed mb-3">
                    {aim.shortDesc}
                  </p>

                  {/* Subtle UX Invitation Cue */}
                  <div className="flex items-center gap-1 text-[10px] sm:text-xs font-semibold text-amber-400/80 group-hover:text-amber-400 transition-colors mt-auto">
                    <span>Tap to read</span>
                    <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </div>

              {/* Hover & Tap Overlay */}
              <div
                className={`absolute inset-0 bg-[#112240] p-4 sm:p-6 flex flex-col justify-center transition-all duration-300 ${
                  activeCard === aim.id
                    ? "opacity-100 translate-y-0 pointer-events-auto"
                    : "opacity-0 translate-y-4 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto"
                }`}
              >
                <h4 className="text-xs sm:text-sm font-bold text-amber-400 mb-1 sm:mb-2 uppercase tracking-wide">
                  {aim.title}
                </h4>
                <p className="text-[11px] sm:text-sm text-slate-200 leading-normal sm:leading-relaxed">
                  {aim.fullDesc}
                </p>
                <span className="text-[9px] font-medium text-slate-400 mt-4 block sm:hidden">
                  Tap anywhere to close
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
