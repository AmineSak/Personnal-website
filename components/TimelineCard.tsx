"use client";

import { motion } from "framer-motion";

export interface TimelineEntry {
  role: string;
  company: string;
  location: string;
  period: string;
  tag: string;
  description: string;
  tech: string[];
}

export default function TimelineCard({
  entry,
}: {
  entry: TimelineEntry;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.04] p-6 backdrop-blur-[12px] transition-all duration-300 will-change-transform hover:border-accent/40 hover:shadow-[0_0_30px_rgba(94,234,212,0.12)]"
      style={{ transform: "translateZ(0)" }}
    >
      <span className="absolute right-4 top-4 rounded-full border border-accent/20 bg-accent/[0.08] px-2.5 py-1 font-mono text-[11px] text-accent">
        {entry.tag}
      </span>

      <time className="font-mono text-sm text-neutral-500">
        {entry.period}
      </time>

      <h3 className="mt-2 pr-24 text-lg font-medium leading-snug text-white">
        {entry.role}
      </h3>

      <p className="mt-1 text-sm text-neutral-500">
        {entry.company} · {entry.location}
      </p>

      <p className="mt-4 text-sm leading-relaxed text-neutral-400">
        {entry.description}
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        {entry.tech.map((t) => (
          <span
            key={t}
            className="rounded-full border border-accent/20 px-2.5 py-0.5 font-mono text-[11px] text-accent/70 transition-colors duration-200 group-hover:border-accent/30 group-hover:text-accent/90"
          >
            {t}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
