import type { Metadata } from "next";
import "./globals.css";
import ConditionalHeader from "@/components/home_components/ConditionalHeader";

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
        {/* This component safely checks the URL path and hides itself on /events and /members */}
        <ConditionalHeader />
        {children}
      </body>
    </html>
  );
}
