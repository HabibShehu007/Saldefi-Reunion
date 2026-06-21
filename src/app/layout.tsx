import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/home_components/Header";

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
        <Header />
        {children}
      </body>
    </html>
  );
}
