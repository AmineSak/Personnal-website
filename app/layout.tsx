import type { Metadata } from "next";
import { Instrument_Serif } from "next/font/google";
import { DM_Mono } from "next/font/google";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-serif",
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Amine Sakouhi — AI/ML Engineer",
  description:
    "AI/ML Engineer building multimodal models, RAG systems, and real-world AI applications. Mines de Nancy & Master IA, Université de Lorraine.",
  keywords: [
    "AI Engineer",
    "ML Engineer",
    "Deep Learning",
    "Multimodal AI",
    "RAG",
    "Amine Sakouhi",
  ],
  authors: [{ name: "Amine Sakouhi" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${instrumentSerif.variable} ${dmMono.variable} bg-dark text-white antialiased`}
      >
        <svg
          className="pointer-events-none fixed inset-0 z-[9999] h-full w-full animate-grain"
          aria-hidden="true"
        >
          <filter id="grain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.65"
              numOctaves="3"
              stitchTiles="stitch"
            />
          </filter>
          <rect width="100%" height="100%" filter="url(#grain)" />
        </svg>

        {children}
      </body>
    </html>
  );
}
