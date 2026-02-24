"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";

const TOURS = [
  {
    name: "Hive Whisperer",
    duration: "2 hours",
    price: "$65/person",
    emoji: "🐝",
    desc: "Don your beekeeper suit and walk among the hives. Learn to spot the queen, understand bee communication, and extract raw honey.",
    highlights: ["Full beekeeper gear", "Queen spotting", "Honey extraction", "Taste 4 varietals"],
  },
  {
    name: "Harvest Ceremony",
    duration: "3.5 hours",
    price: "$110/person",
    emoji: "🍯",
    desc: "Experience the full seasonal harvest from hive inspection to bottling. Take home a personalized jar of what you extracted.",
    highlights: ["Seasonal harvest", "Extraction room tour", "Bottling your own jar", "Farm lunch included"],
  },
  {
    name: "Beekeeper For A Day",
    duration: "Full Day",
    price: "$220/person",
    emoji: "🌻",
    desc: "Shadow our head beekeeper from sunrise inspection to hive management. The most immersive apiary experience we offer.",
    highlights: ["All-day access", "Advanced hive management", "Recipe workshop", "Take home 3 jars"],
  },
];

export default function ExperienceSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [selected, setSelected] = useState(0);
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState("2");

  return (
    <section id="experience" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <p className="text-amber-600 text-sm font-bold tracking-[0.3em] uppercase mb-3">
            Farm Tours
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-amber-950 mb-4">
            The Beekeeping
            <em className="text-amber-500 block not-italic">Experience</em>
          </h2>
          <p className="text-amber-800/65 text-lg leading-relaxed">
            Step into our world. Walk among the hives, meet the bees, and
            discover the magic of the apiary firsthand.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: Farm Image + Stats */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative h-[420px] rounded-3xl overflow-hidden shadow-2xl shadow-amber-200/40">
              <Image
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&q=80"
                alt="Beekeeper inspecting hives"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-amber-950/60 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { v: "Apr–Oct", l: "Season" },
                    { v: "8 AM", l: "Start Time" },
                    { v: "All Ages", l: "Welcome" },
                  ].map((s) => (
                    <div key={s.l} className="text-center bg-white/10 backdrop-blur-sm rounded-xl py-3">
                      <div className="font-display font-bold text-amber-300 text-lg">{s.v}</div>
                      <div className="text-white/70 text-xs">{s.l}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }}
              className="absolute -top-5 -right-5 bg-amber-500 text-amber-950 rounded-2xl p-5 shadow-xl"
            >
              <div className="text-3xl font-bold font-display">500+</div>
              <div className="text-xs font-semibold mt-0.5">Tours Completed</div>
            </motion.div>
          </motion.div>

          {/* Right: Booking */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {/* Tour Selector */}
            <div className="flex flex-col gap-4 mb-8">
              {TOURS.map((t, i) => (
                <motion.button
                  key={t.name}
                  onClick={() => setSelected(i)}
                  whileHover={{ x: 4 }}
                  className={`text-left rounded-2xl p-5 border-2 transition-all ${
                    selected === i
                      ? "border-amber-500 bg-amber-50"
                      : "border-amber-100 bg-white hover:border-amber-300"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <span className="text-3xl">{t.emoji}</span>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="font-display font-bold text-amber-950">
                          {t.name}
                        </h3>
                        <span className="text-amber-600 font-bold text-sm">
                          {t.price}
                        </span>
                      </div>
                      <p className="text-amber-700/60 text-sm mb-1">{t.duration}</p>
                      {selected === i && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                        >
                          <p className="text-amber-800/75 text-sm mb-3">{t.desc}</p>
                          <ul className="grid grid-cols-2 gap-1">
                            {t.highlights.map((h) => (
                              <li key={h} className="text-xs text-amber-700 flex items-center gap-1">
                                <span className="text-amber-500">✓</span> {h}
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      )}
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>

            {/* Booking Form */}
            <div className="bg-amber-50 rounded-2xl p-6">
              <h4 className="font-display font-bold text-amber-950 text-lg mb-4">
                Reserve Your Spot
              </h4>
              <div className="grid sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="text-amber-800 text-sm font-semibold block mb-1">
                    Date
                  </label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full border-2 border-amber-200 rounded-xl px-4 py-2.5 text-amber-950 bg-white focus:outline-none focus:border-amber-500 transition-colors"
                  />
                </div>
                <div>
                  <label className="text-amber-800 text-sm font-semibold block mb-1">
                    Guests
                  </label>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full border-2 border-amber-200 rounded-xl px-4 py-2.5 text-amber-950 bg-white focus:outline-none focus:border-amber-500 transition-colors"
                  >
                    {["1", "2", "3", "4", "5", "6+"].map((n) => (
                      <option key={n}>{n} {n === "1" ? "guest" : "guests"}</option>
                    ))}
                  </select>
                </div>
              </div>
              <input
                type="text"
                placeholder="Your full name"
                className="w-full border-2 border-amber-200 rounded-xl px-4 py-2.5 text-amber-950 bg-white focus:outline-none focus:border-amber-500 transition-colors mb-4"
              />
              <input
                type="email"
                placeholder="Email address"
                className="w-full border-2 border-amber-200 rounded-xl px-4 py-2.5 text-amber-950 bg-white focus:outline-none focus:border-amber-500 transition-colors mb-4"
              />
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="w-full bg-amber-500 hover:bg-amber-400 text-amber-950 font-bold py-3.5 rounded-xl transition-colors text-lg"
              >
                Book {TOURS[selected].name} →
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
