import type { Metadata } from "next";
import { Inter, Orbitron } from "next/font/google";
import Starfield from "@/components/Starfield";
import { SoundProvider } from "@/lib/sound-context";
import "./globals.css";

const display = Orbitron({
  subsets: ["latin"],
  weight: ["500", "700", "900"],
  variable: "--font-display",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "A Galactic Trivia Challenge",
  description:
    "Test your Star Wars knowledge across the Skywalker saga and beyond.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="relative min-h-screen bg-space-black font-sans text-slate-200 antialiased">
        <Starfield />
        <SoundProvider>
          <div className="relative z-10">{children}</div>
        </SoundProvider>
      </body>
    </html>
  );
}
