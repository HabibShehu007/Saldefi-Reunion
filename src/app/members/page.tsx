"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, X, Award, Users } from "lucide-react";

interface Member {
  id: number;
  name: string;
  role: string;
  image: string; // Will dynamically accept 1.png, 2.jpg, etc.
  bio: string;
  socials: {
    whatsapp: string;
    instagram: string;
    snapchat: string;
    twitter: string;
  };
}

export default function AllMembersPage() {
  const [activeMember, setActiveMember] = useState<Member | null>(null);

  // Structural Template Array structured from 1 to 10 for painless mapping later.
  // When you are ready, just swap the extensions and names right here!
  const allMembers: Member[] = Array.from({ length: 10 }, (_, index) => {
    const id = index + 1;
    return {
      id,
      name: `Union Member ${id}`,
      role:
        id === 1
          ? "Executive Chairman"
          : id === 2
            ? "Technical Director"
            : "Committee Member",
      image: `/members_pics/${id}.jpg`, // Just update the extension (.png, .jpeg, .jpg) based on your folder!
      bio: "This is a placeholder narrative profile biography. Once you settle down, you can completely customize this block with the real profile statement detailing their amazing contributions to the union network.",
      socials: {
        whatsapp: "https://wa.me/2348000000000",
        instagram: "https://instagram.com",
        snapchat: "https://snapchat.com",
        twitter: "https://twitter.com",
      },
    };
  });

  return (
    <main className="min-h-screen bg-[#0a192f] text-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-12 lg:px-24">
        {/* BACK NAVIGATION & TITLE HEADER */}
        <div className="space-y-6 mb-16">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-400 hover:text-amber-400 transition-colors duration-200 group w-fit"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            <span>Back to Home</span>
          </Link>

          <div className="space-y-3 max-w-3xl border-b border-slate-800/60 pb-8">
            <div className="flex items-center gap-2 text-amber-400 font-bold text-xs uppercase tracking-wider">
              <Users className="h-4 w-4" />
              <span>Union Roll Call</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-black tracking-tight">
              Our Full{" "}
              <span className="text-amber-400">Community Register</span>
            </h1>
            <p className="text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">
              Browse through the absolute complete list of members driving
              success, building structures, and keeping our community robustly
              interconnected.
            </p>
          </div>
        </div>

        {/* ULTRA-RESPONSIVE FULL GRID SYSTEM */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {allMembers.map((member) => (
            <div
              key={member.id}
              className="bg-[#0d223f] border border-slate-800/80 rounded-2xl overflow-hidden shadow-lg flex flex-col justify-between group hover:border-slate-700 transition-all duration-300 transform hover:-translate-y-1"
            >
              {/* Image Frame */}
              <div className="relative h-44 sm:h-60 md:h-64 w-full bg-slate-900">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  sizes="(max-w-640px) 50vw, (max-w-1024px) 33vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-102"
                />
                <div className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-md px-2.5 py-1 rounded-lg border border-slate-800 text-[10px] text-slate-400 font-bold">
                  #{String(member.id).padStart(2, "0")}
                </div>
              </div>

              {/* Data Space */}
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

      {/* PREMIUM DETAILED PROFILE MODAL */}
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
              <div className="relative h-56 md:h-full min-h-[260px] md:col-span-5 bg-slate-900">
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
    </main>
  );
}
