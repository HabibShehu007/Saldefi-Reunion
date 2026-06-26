import type { Metadata } from "next";
import "./globals.css";
import ConditionalHeader from "@/components/ConditionalHeader";

export const metadata: Metadata = {
  title: "SALDEFI Reunion",
  description: "One Family. One Spirit. One Mission.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased bg-slate-950 text-white">
        {/* Pass children inside so the header, footer, and page content render in the correct order */}
        <ConditionalHeader>{children}</ConditionalHeader>
      </body>
    </html>
  );
}
