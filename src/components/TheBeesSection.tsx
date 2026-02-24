"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";

const LIFECYCLE = [
  {
    stage: "The Egg",
    days: "Days 1–3",
    emoji: "🥚",
    color: "bg-amber-100 border-amber-300",
    dot: "bg-amber-400",
    desc: "The queen lays a single fertilized egg at the base of each wax cell. Approximately 2,000 eggs per day during peak season.",
  },
  {
    stage: "The Larva",
    days: "Days 4–9",
    emoji: "🐛",
    color: "bg-yellow-100 border-yellow-300",
    dot: "bg-yellow-500",
    desc: "Worker bees feed larvae royal jelly then pollen and honey. In 6 days, a larva grows 1,500× its original size.",
  },
  {
    stage: "The Pupa",
    days: "Days 10–21",
    emoji: "🫘",
    color: "bg-orange-100 border-orange-300",
    dot: "bg-orange-500",
    desc: "The cell is capped with wax as the larva transforms. Wings, legs, compound eyes, and all adult structures form during this stage.",
  },
  {
    stage: "Adult Bee",
    days: "Day 21+",
    emoji: "🐝",
    color: "bg-amber-200 border-amber-400",
    dot: "bg-amber-600",
    desc: "The adult bee chews through the wax cap. Workers live 6 weeks in summer, drones until mating, and queens up to 5 years.",
  },
];

const ROLES = [
  {
    role: "Queen",
    emoji: "👑",
    fact: "One per hive. Lays 2,000 eggs per day and lives up to 5 years.",
    bg: "bg-purple-50 border-purple-200",
  },
  {
    role: "Workers",
    emoji: "⚙️",
    fact: "95% of the hive. All female. Clean, guard, nurse, forage, and make honey.",
    bg: "bg-amber-50 border-amber-200",
  },
  {
    role: "Drones",
    emoji: "📡",
    fact: "Male bees. Sole purpose is mating with a new queen. Ejected before winter.",
    bg: "bg-blue-50 border-blue-200",
  },
];

export default function TheBeesSection() {
  const headerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(headerRef, { once: true, margin: "-100px" });

  return (
    <section id="the-bees" className="py-24 bg-amber-950 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto mb-20"
        >
          <p className="text-amber-500 text-sm font-bold tracking-[0.3em] uppercase mb-3">
            Bee Education
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-amber-50 mb-4">
            Meet the
            <em className="text-amber-400 block not-italic">Masterminds</em>
          </h2>
          <p className="text-amber-300/65 text-lg leading-relaxed">
            A colony of 60,000 bees functions as a superorganism — a marvel of
            collective intelligence, architecture, and cooperation.
          </p>
        </motion.div>

        {/* Lifecycle Timeline */}
        <div className="mb-20">
          <motion.h3
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-display text-2xl font-bold text-amber-300 text-center mb-12"
          >
            The Bee Lifecycle
          </motion.h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {LIFECYCLE.map((l, i) => (
              <motion.div
                key={l.stage}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                className="relative"
              >
                {/* Connector line */}
                {i < LIFECYCLE.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-[calc(100%_-_8px)] w-8 h-0.5 bg-amber-700 z-10" />
                )}

                <motion.div
                  whileHover={{ scale: 1.04, y: -4 }}
                  className={`border-2 rounded-2xl p-6 h-full ${l.color}`}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-3 h-3 rounded-full ${l.dot}`} />
                    <span className="text-amber-700 text-xs font-bold tracking-wider uppercase">
                      {l.days}
                    </span>
                  </div>
                  <div className="text-5xl mb-4">{l.emoji}</div>
                  <h4 className="font-display text-xl font-bold text-amber-950 mb-2">
                    {l.stage}
                  </h4>
                  <p className="text-amber-800/70 text-sm leading-relaxed">{l.desc}</p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Image + Roles */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-[400px] rounded-3xl overflow-hidden"
          >
            <Image
              src="https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=900&q=80"
              alt="Close-up of honeybees on comb"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-amber-950/30 to-transparent" />
            <div className="absolute bottom-6 left-6 bg-amber-500/90 backdrop-blur-sm rounded-2xl px-5 py-4">
              <div className="font-display text-3xl font-bold text-amber-950">60,000</div>
              <div className="text-amber-950/70 text-sm font-semibold">
                Bees in a single hive
              </div>
            </div>
          </motion.div>

          <div className="flex flex-col gap-6">
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-display text-3xl font-bold text-amber-50"
            >
              The Three Roles
            </motion.h3>
            {ROLES.map((r, i) => (
              <motion.div
                key={r.role}
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                whileHover={{ x: 6 }}
                className={`border-2 rounded-2xl p-5 flex items-start gap-5 ${r.bg}`}
              >
                <span className="text-4xl">{r.emoji}</span>
                <div>
                  <h4 className="font-display font-bold text-amber-950 text-lg mb-1">
                    {r.role}
                  </h4>
                  <p className="text-amber-800/70 text-sm leading-relaxed">{r.fact}</p>
                </div>
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5"
            >
              <p className="text-amber-300 text-sm leading-relaxed">
                <span className="font-bold text-amber-400">Fun Fact:</span> A
                single worker bee produces only 1/12 teaspoon of honey in her
                entire lifetime. Every jar you hold represents millions of
                flower visits.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
