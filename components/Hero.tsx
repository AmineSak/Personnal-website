"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const ease = [0.22, 1, 0.36, 1] as const;

const socials = [
  {
    label: "Email",
    href: "mailto:sakouhiamine04@gmail.com",
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect width="20" height="16" x="2" y="4" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/aminesakouhi",
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    label: "GitHub",
    href: "https://github.com/AmineSak",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.167 6.839 9.49.5.092.683-.217.683-.483 0-.237-.009-.868-.014-1.704-2.782.605-3.369-1.343-3.369-1.343-.455-1.157-1.11-1.465-1.11-1.465-.907-.62.069-.608.069-.608 1.003.07 1.531 1.031 1.531 1.031.892 1.528 2.341 1.087 2.91.832.092-.647.35-1.087.636-1.338-2.22-.253-4.555-1.11-4.555-4.945 0-1.092.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.27 2.75 1.026a9.564 9.564 0 0 1 5 0c1.91-1.296 2.75-1.026 2.75-1.026.544 1.377.201 2.394.099 2.647.64.7 1.029 1.591 1.029 2.683 0 3.845-2.337 4.687-4.566 4.936.36.31.681.919.681 1.852 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482C19.137 20.164 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
      </svg>
    ),
  },
];

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 py-20">
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute left-[10%] top-[20%] h-[40vw] w-[40vw] animate-mesh-1 rounded-full will-change-transform"
          style={{
            background:
              "radial-gradient(circle, rgba(94,234,212,0.07) 0%, transparent 70%)",
            filter: "blur(80px)",
          }}
        />
        <div
          className="absolute bottom-[10%] right-[15%] h-[30vw] w-[30vw] animate-mesh-2 rounded-full will-change-transform"
          style={{
            background:
              "radial-gradient(circle, rgba(94,234,212,0.05) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        <div
          className="absolute left-[50%] top-[60%] h-[25vw] w-[25vw] animate-mesh-3 rounded-full will-change-transform"
          style={{
            background:
              "radial-gradient(circle, rgba(94,234,212,0.04) 0%, transparent 70%)",
            filter: "blur(70px)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="flex flex-col gap-6">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease }}
            className="font-serif text-[clamp(3.5rem,8vw,7rem)] leading-[0.92] tracking-tight text-white will-change-transform"
            style={{ transform: "translateZ(0)" }}
          >
            Amine
            <br />
            Sakouhi
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease }}
            className="max-w-lg text-[15px] leading-relaxed text-neutral-400"
          >
            I build AI systems that work in the real world such as multimodal models
            for medical imaging, RAG pipelines for researchers, and everything
            in between. Currently finishing my engineering degree at Mines de
            Nancy and a Master&apos;s in Applied AI, I&apos;m looking for my
            first full-time role in AI/Data starting October 2026.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease }}
            className="mt-2 flex gap-3"
          >
            {socials.map(({ label, href, icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-neutral-500 transition-all duration-300 hover:border-accent/50 hover:text-accent hover:shadow-[0_0_16px_rgba(94,234,212,0.15)]"
              >
                {icon}
              </a>
            ))}
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5, ease }}
            className="mt-1 font-mono text-xs text-neutral-600"
          >
            AI/ML Engineer · Mines de Nancy · Paris, France
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease }}
          className="flex justify-center will-change-transform lg:justify-end"
          style={{ transform: "translateZ(0)" }}
        >
          <div className="relative aspect-[3/4] w-64 rotate-[1.5deg] overflow-hidden rounded-2xl sm:w-72 lg:w-80">
            <Image
              src="/amine.jpg"
              alt="Amine Sakouhi"
              fill
              className="object-cover"
              priority
              sizes="(max-width: 640px) 256px, (max-width: 1024px) 288px, 320px"
            />
            <svg
              className="absolute inset-0 h-full w-full opacity-50 mix-blend-overlay"
              aria-hidden="true"
            >
              <filter id="photo-grain">
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency="0.8"
                  numOctaves="4"
                  stitchTiles="stitch"
                />
              </filter>
              <rect width="100%" height="100%" filter="url(#photo-grain)" />
            </svg>
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(10,10,10,0.5)_100%)]" />
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-dark/60 to-transparent" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
