import fs from "fs";
import path from "path";
import ImageGalleryClient from "./ImageGalleryClient";

// This runs strictly on the server side
export default async function EventsSubPage() {
  let images: string[] = [];

  try {
    // Locate the absolute path to your public/events folder
    const eventsDir = path.join(process.cwd(), "public", "events");

    // Read all files inside the directory
    const filenames = fs.readdirSync(eventsDir);

    // Filter out only common image formats (case-insensitive)
    images = filenames
      .filter((file) => {
        const ext = path.extname(file).toLowerCase();
        return [".jpg", ".jpeg", ".png", ".webp", ".avif"].includes(ext);
      })
      .map((file) => `/events/${file}`); // Map to the web URL path
  } catch (error) {
    console.error("Error reading events directory:", error);
  }

  return (
    <main className="min-h-screen bg-[#0a192f] text-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-12 lg:px-24">
        {/* Header Block */}
        <div className="mb-12 border-b border-slate-850 pb-8">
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
          /* Pass the raw generated array over to the client component handler */
          <ImageGalleryClient initialImages={images} />
        )}
      </div>
    </main>
  );
}
