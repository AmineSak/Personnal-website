"use client";

import { motion } from "framer-motion";
import AnimatedLine from "./AnimatedLine";
import TimelineCard, { type TimelineEntry } from "./TimelineCard";

const experiences: TimelineEntry[] = [
  {
    role: "Stagiaire R&D IA — Imagerie Médicale",
    company: "Astek",
    location: "Boulogne-Billancourt, France",
    period: "Mars 2026 – Septembre 2026",
    tag: "🔬 Recherche",
    description:
      "Développement d'un modèle multimodal pour la prédiction de survie de patients atteints d'un cancer du cerveau. Prétraitement avancé d'images IRM et de données cliniques. Rédaction de documents techniques pour consultants.",
    tech: ["PyTorch", "Multimodal AI", "MRI Processing", "Python"],
  },
  {
    role: "Stagiaire Chercheur — Multimodal Learning for Health",
    company: "Laboratoire LORIA",
    location: "Nancy, France",
    period: "Juin 2025 – Août 2025",
    tag: "📄 Publication",
    description:
      "Contribution à un système IA pour prédire la gravité de la maladie de Crohn à partir de textes cliniques, d'images et de données patient. Comparaison de techniques de fusion multimodale (early, late, hybrid). Article en préparation pour IEEE Big Data.",
    tech: ["Deep Learning", "Fusion Multimodale", "Python", "IEEE Big Data"],
  },
  {
    role: "Ingénieur ML — RAG Application",
    company: "LIST × Mines Nancy",
    location: "Télétravail",
    period: "Octobre 2024 – Juin 2025",
    tag: "⚙️ Ingénierie",
    description:
      "Développement et déploiement d'une application RAG à grande échelle pour fournir des analyses alimentées par IA aux chercheurs. Pipelines d'extraction de données Python améliorant l'efficacité de traitement de 40%.",
    tech: ["LangChain", "RAG", "GCP", "FastAPI", "Python"],
  },
  {
    role: "Ingénieur Logiciel — Annuaire Alumni Full-Stack",
    company: "Mines Nancy",
    location: "Nancy, France",
    period: "Mai 2025 – Septembre 2025",
    tag: "💻 Dev",
    description:
      "Conception d'une plateforme full-stack de mise en relation des anciens élèves. Authentification sécurisée, intégration de paiements, gestion des rôles avec Java Spring. Tests JUnit complets pour fiabilité production.",
    tech: ["Java Spring", "JUnit", "Full-Stack", "Docker", "Git"],
  },
];

export default function Timeline() {
  return (
    <section className="relative px-6 py-32">
      <div className="mx-auto max-w-5xl">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-20 text-center font-serif text-5xl tracking-tight text-white lg:text-6xl"
        >
          Experience
        </motion.h2>

        <div className="relative">
          <AnimatedLine />

          <div className="space-y-16 lg:space-y-24">
            {experiences.map((entry, i) => (
              <div key={i} className="relative">
                <div className="absolute left-4 top-8 z-10 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-accent bg-dark lg:left-1/2" />

                <div
                  className={`pl-12 lg:w-[calc(50%-2.5rem)] lg:pl-0 ${
                    i % 2 !== 0 ? "lg:ml-auto" : ""
                  }`}
                >
                  <TimelineCard entry={entry} index={i} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
