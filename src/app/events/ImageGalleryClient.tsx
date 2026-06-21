"use client";

import { useState } from "react";
import Image from "next/image";
import { X, Download, Maximize2 } from "lucide-react";

interface GalleryProps {
  initialImages: string[];
}

export default function ImageGalleryClient({ initialImages }: GalleryProps) {
  const [activeImage, setActiveImage] = useState<string | null>(null);

  // Simple handler to trigger a clean file download
  const handleDownload = async (imgUrl: string) => {
    try {
      const response = await fetch(imgUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      // Extracts filename from URL structure cleanly
      link.download = imgUrl.split("/").pop() || "reunion-photo";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Failed to download image:", error);
    }
  };

  return (
    <>
      {/* 2-COLUMN MOBILE, 4-COLUMN DESKTOP RESPONSIVE GRID */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
        {initialImages.map((src, index) => (
          <div
            key={index}
            className="group relative h-48 sm:h-64 rounded-xl overflow-hidden border border-slate-800/80 bg-[#0d223f] shadow-md transition-all duration-300"
          >
            <Image
              src={src}
              alt={`Gallery Image ${index + 1}`}
              fill
              sizes="(max-w-640px) 50vw, (max-w-1024px) 33vw, 25vw"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />

            {/* HOVER HOOD COVER */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a192f]/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3 sm:p-4">
              <button
                onClick={() => setActiveImage(src)}
                className="w-full text-xs sm:text-sm font-bold bg-amber-400 text-[#0a192f] py-2 px-3 rounded-lg flex items-center justify-center gap-1.5 shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 hover:bg-amber-300"
              >
                <Maximize2 className="h-3.5 w-3.5" />
                <span>View Full Size</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* LIGHTBOX FULL-SIZE MODAL */}
      {activeImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm animate-fade-in">
          {/* Close Backdrop Click trigger */}
          <div
            className="absolute inset-0 cursor-zoom-out"
            onClick={() => setActiveImage(null)}
          />

          <div className="relative max-w-5xl w-full max-h-[85vh] flex flex-col items-center z-10">
            {/* TOP ACTION BAR PANEL */}
            <div className="absolute -top-12 right-0 flex items-center gap-3">
              <button
                onClick={() => handleDownload(activeImage)}
                className="p-2.5 rounded-xl bg-slate-800/80 hover:bg-amber-400 text-white hover:text-[#0a192f] border border-slate-700/50 transition-all shadow-md flex items-center gap-2 font-bold text-xs uppercase"
                title="Download this Image"
              >
                <Download className="h-4 w-4" />
                <span className="hidden sm:inline">Download</span>
              </button>

              <button
                onClick={() => setActiveImage(null)}
                className="p-2.5 rounded-xl bg-slate-800/80 hover:bg-rose-500 text-white border border-slate-700/50 transition-all shadow-md"
                title="Close overlay"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* PREVIEW CONTAINER */}
            <div className="relative w-full h-[75vh] rounded-2xl overflow-hidden border border-slate-800 bg-[#0d223f]/20">
              <Image
                src={activeImage}
                alt="Expanded full size view"
                fill
                priority
                className="object-contain"
                sizes="100vw"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
