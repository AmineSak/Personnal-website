"use client";

import { useEffect, useRef, useState } from "react";

export default function AnimatedLine() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const container = containerRef.current?.parentElement;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const vh = window.innerHeight;

      const totalScrollable = rect.height - vh * 0.6;
      const scrolled = vh * 0.8 - rect.top;

      setProgress(Math.max(0, Math.min(1, scrolled / totalScrollable)));
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute bottom-0 left-4 top-0 w-px lg:left-1/2 lg:-translate-x-1/2"
    >
      <div className="absolute inset-0 bg-white/[0.06]" />
      <div
        className="absolute left-0 right-0 top-0 bg-gradient-to-b from-accent via-accent/60 to-accent/10 transition-[height] duration-150 ease-out"
        style={{ height: `${progress * 100}%` }}
      />
    </div>
  );
}
