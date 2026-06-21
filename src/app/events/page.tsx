import fs from "fs";
import path from "path";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ImageGalleryClient from "./ImageGalleryClient";

export default async function EventsSubPage() {
  let images: string[] = [];

  try {
    const eventsDir = path.join(process.cwd(), "public", "events");
    const filenames = fs.readdirSync(eventsDir);

    images = filenames
      .filter((file) => {
        const ext = path.extname(file).toLowerCase();
        return [".jpg", ".jpeg", ".png", ".webp", ".avif"].includes(ext);
      })
      .map((file) => `/events/${file}`);
  } catch (error) {
    console.error("Error reading events directory:", error);
  }

  return (
    // Added pt-28 sm:pt-32 to safely push content down past your global fixed header layout
    <main className="min-h-screen bg-[#0a192f] text-white pt-28 sm:pt-32 pb-16 sm:pb-24 relative z-0">
      <div className="mx-auto max-w-7xl px-4 sm:px-12 lg:px-24">
        {/* INLINE BREADCRUMB NAVIGATION BACKUP */}
        <div className="mb-6">
          <Link
            href="/#events"
            className="inline-flex items-center gap-2 text-xs sm:text-sm text-slate-400 hover:text-amber-400 font-bold transition-colors group"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            <span>Back to Home</span>
          </Link>
        </div>

        {/* Header Block */}
        <div className="mb-12 border-b border-slate-800 pb-8">
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight mb-3">
            Eid Kabir Reunion <span className="text-amber-400">Gallery</span>
          </h1>
          <p className="text-slate-400 text-sm sm:text-base max-w-xl">
            Browse through all the memorable moments from our event. Click any
            photo to view it full screen or download it instantly.
          </p>
        </div>

        {/* Fallback if folder is completely empty */}
        {images.length === 0 ? (
          <div className="text-center py-20 border border-dashed border-slate-800 rounded-2xl bg-[#0d223f]/30">
            <p className="text-slate-400">
              No images found in public/events/ yet.
            </p>
          </div>
        ) : (
          <ImageGalleryClient initialImages={images} />
        )}
      </div>
    </main>
  );
}
