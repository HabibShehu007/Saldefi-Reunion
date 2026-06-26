"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, X, Award } from "lucide-react";

interface Member {
  id: number;
  name: string;
  role: string;
  image: string;
  bio: string;
  socials: {
    whatsapp: string;
    instagram: string;
    snapchat: string;
    twitter: string;
  };
}

export default function MemberSection() {
  const [activeMember, setActiveMember] = useState<Member | null>(null);

  const highlightedMembers: Member[] = [
    {
      id: 1,
      name: "Alhaji Shehu Ahmed",
      role: "Chairman of the Occasion",
      image: "/events/img1.jpeg",
      bio: "A visionary leader dedicated to community growth and development. He steered the 2026 reunion with excellent direction, ensuring all setup goals were met perfectly.",
      socials: {
        whatsapp: "https://wa.me/2348000000000",
        instagram: "https://instagram.com",
        snapchat: "https://snapchat.com",
        twitter: "https://twitter.com",
      },
    },
    {
      id: 2,
      name: "Engr. Habib Shehu",
      role: "Technical Committee Head",
      image: "/members_pics/member2.jpg",
      bio: "Oversees all digital architecture, system applications, and technical frameworks for the union network. Passionate about engineering smooth software solutions.",
      socials: {
        whatsapp: "https://wa.me/2348000000000",
        instagram: "https://instagram.com",
        snapchat: "https://snapchat.com",
        twitter: "https://twitter.com",
      },
    },
    {
      id: 3,
      name: "Khairat Bello",
      role: "Welfare & Organising Secretary",
      image: "/members_pics/member3.jpg",
      bio: "The driving management force behind catering, hospitality, and venue coordination. She ensures every member feels at home during our annual gatherings.",
      socials: {
        whatsapp: "https://wa.me/2348000000000",
        instagram: "https://instagram.com",
        snapchat: "https://snapchat.com",
        twitter: "https://twitter.com",
      },
    },
    {
      id: 4,
      name: "Bello Katsina",
      role: "Finance Director",
      image: "/members_pics/member4.jpg",
      bio: "Manages budget plans, international hosting accounts, and financial bookkeeping. He keeps our financial pipelines transparent, secure, and fully optimized.",
      socials: {
        whatsapp: "https://wa.me/2348000000000",
        instagram: "https://instagram.com",
        snapchat: "https://snapchat.com",
        twitter: "https://twitter.com",
      },
    },
  ];

  return (
    <section
      id="members"
      className="py-20 bg-[#0a192f] text-white overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-12 lg:px-24">
        {/* SECTION HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-2 text-amber-400 font-bold text-xs uppercase tracking-wider">
              <Award className="h-4 w-4" />
              <span>Executive Committee</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
              Meet Our <span className="text-amber-400">Key Members</span>
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              The dedicated team working behind the scenes to direct our union
              affairs, plan successful events, and keep our community connected.
            </p>
          </div>

          {/* VIEW ALL MEMBERS BUTTON */}
          <Link
            href="/members"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-amber-400 hover:text-[#0a192f] border border-amber-400/30 hover:border-amber-400 bg-amber-400/5 hover:bg-amber-400 px-5 py-3 rounded-xl transition-all duration-300 group shrink-0 w-fit"
          >
            <span>View All Members</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* 4-MEMBER RESPONSIVE GRID */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {highlightedMembers.map((member) => (
            <div
              key={member.id}
              className="bg-[#0d223f] border border-slate-800/80 rounded-2xl overflow-hidden shadow-md flex flex-col justify-between group hover:border-slate-700 transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="relative h-44 sm:h-60 md:h-64 w-full bg-slate-900">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  sizes="(max-w-640px) 50vw, (max-w-1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-102"
                />
              </div>

              <div className="p-3 sm:p-5 flex flex-col flex-grow justify-between space-y-3">
                <div className="space-y-1">
                  <h3 className="text-sm sm:text-base font-bold text-slate-100 line-clamp-1">
                    {member.name}
                  </h3>
                  <p className="text-[11px] sm:text-xs font-medium text-amber-400 line-clamp-1">
                    {member.role}
                  </p>
                </div>

                <button
                  onClick={() => setActiveMember(member)}
                  className="w-full text-center text-xs font-bold bg-slate-800 hover:bg-amber-400 text-slate-200 hover:text-[#0a192f] py-2.5 rounded-xl transition-colors duration-200"
                >
                  View Profile
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* DETAILED PROFILE MODAL */}
      <div
        className={`fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm transition-opacity duration-300 ${
          activeMember
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          className="absolute inset-0 cursor-pointer"
          onClick={() => setActiveMember(null)}
        />

        {activeMember && (
          <div
            className={`relative bg-[#0d223f] border border-slate-800 max-w-lg md:max-w-2xl w-full rounded-2xl overflow-hidden shadow-2xl z-10 text-left transition-all duration-300 transform ${
              activeMember
                ? "scale-100 translate-y-0 opacity-100"
                : "scale-95 translate-y-4 opacity-0"
            }`}
          >
            {/* Close Button */}
            <button
              onClick={() => setActiveMember(null)}
              className="absolute top-4 right-4 p-2 rounded-xl bg-slate-900/60 hover:bg-rose-500 text-slate-300 hover:text-white border border-slate-800/60 transition-colors z-30"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Layout Grid Split for Desktop Scaling */}
            <div className="grid grid-cols-1 md:grid-cols-12 w-full">
              {/* Image Split Frame */}
              <div className="relative h-56 md:h-full min-h-[240px] md:col-span-5 bg-slate-900">
                <Image
                  src={activeMember.image}
                  alt={activeMember.name}
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-[#0d223f] via-transparent to-transparent md:hidden" />
              </div>

              {/* Data Space Split Frame */}
              <div className="p-6 md:p-8 md:col-span-7 flex flex-col justify-between space-y-5">
                <div>
                  <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                    {activeMember.name}
                  </h3>
                  <p className="text-xs sm:text-sm font-bold text-amber-400 uppercase tracking-wider mt-1">
                    {activeMember.role}
                  </p>

                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed border-t border-slate-800/80 mt-4 pt-4">
                    {activeMember.bio}
                  </p>
                </div>

                {/* Brand Identity Integrations */}
                <div className="border-t border-slate-800/80 pt-4 space-y-3">
                  <h4 className="text-[10px] uppercase font-bold text-slate-400 tracking-widest">
                    Connect with Member
                  </h4>

                  <div className="flex items-center gap-3.5">
                    {/* WhatsApp Cloud Brand Icon */}
                    <a
                      href={activeMember.socials.whatsapp}
                      target="_blank"
                      rel="noreferrer"
                      className="w-10 h-10 rounded-xl bg-slate-800/60 hover:bg-[#25D366]/10 border border-slate-700/50 hover:border-[#25D366]/40 transition-all duration-200 flex items-center justify-center group/icon"
                      title="WhatsApp"
                    >
                      <img
                        src="https://cdn.simpleicons.org/whatsapp/%2325D366"
                        alt="WhatsApp"
                        className="w-5 h-5 transition-transform duration-200 group-hover/icon:scale-110"
                      />
                    </a>

                    {/* Instagram Cloud Brand Icon */}
                    <a
                      href={activeMember.socials.instagram}
                      target="_blank"
                      rel="noreferrer"
                      className="w-10 h-10 rounded-xl bg-slate-800/60 hover:bg-[#E4405F]/10 border border-slate-700/50 hover:border-[#E4405F]/40 transition-all duration-200 flex items-center justify-center group/icon"
                      title="Instagram"
                    >
                      <img
                        src="https://cdn.simpleicons.org/instagram/%23E4405F"
                        alt="Instagram"
                        className="w-5 h-5 transition-transform duration-200 group-hover/icon:scale-110"
                      />
                    </a>

                    {/* Snapchat Cloud Brand Icon */}
                    <a
                      href={activeMember.socials.snapchat}
                      target="_blank"
                      rel="noreferrer"
                      className="w-10 h-10 rounded-xl bg-slate-800/60 hover:bg-[#FFFC00]/10 border border-slate-700/50 hover:border-[#FFFC00]/40 transition-all duration-200 flex items-center justify-center group/icon"
                      title="Snapchat"
                    >
                      <img
                        src="https://cdn.simpleicons.org/snapchat/%23FFFC00"
                        alt="Snapchat"
                        className="w-5 h-5 transition-transform duration-200 group-hover/icon:scale-110"
                      />
                    </a>

                    {/* X / Twitter Cloud Brand Icon */}
                    <a
                      href={activeMember.socials.twitter}
                      target="_blank"
                      rel="noreferrer"
                      className="w-10 h-10 rounded-xl bg-slate-800/60 hover:bg-[#000000]/10 border border-slate-700/50 hover:border-[#ffffff]/40 transition-all duration-200 flex items-center justify-center group/icon"
                      title="X / Twitter"
                    >
                      <img
                        src="https://cdn.simpleicons.org/x/%23FFFFFF"
                        alt="X"
                        className="w-4 h-4 transition-transform duration-200 group-hover/icon:scale-110"
                      />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
