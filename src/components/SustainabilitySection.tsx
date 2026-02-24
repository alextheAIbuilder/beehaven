"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";

const PILLARS = [
  {
    icon: "🌿",
    title: "Zero Pesticides",
    desc: "Our apiary and surrounding 50-acre wildflower meadow are 100% pesticide-free. We partner with neighboring farms to maintain chemical-free buffer zones.",
    stat: "50",
    unit: "Acres Protected",
  },
  {
    icon: "🌻",
    title: "Native Planting",
    desc: "We cultivate 35 native species of wildflowers chosen to bloom in sequence, ensuring our bees have continuous nectar sources from April through October.",
    stat: "35",
    unit: "Native Species",
  },
  {
    icon: "💧",
    title: "Water Stewardship",
    desc: "Rainwater harvesting provides clean drinking water for the hives. Our butterfly ponds create vital ecosystem habitat for pollinators and wildlife.",
    stat: "100%",
    unit: "Rainwater Collected",
  },
  {
    icon: "♻️",
    title: "Zero-Waste Packaging",
    desc: "All jars are glass and infinitely recyclable. Our labels use seed paper—plant them to grow wildflowers. We offset 100% of shipping emissions.",
    stat: "0",
    unit: "Plastic Used",
  },
  {
    icon: "🐝",
    title: "Hive Health First",
    desc: "We never over-harvest. Leaving 60 lbs of honey per hive before winter ensures colony health. Ethical beekeeping means bees always come first.",
    stat: "60lbs",
    unit: "Left per Hive",
  },
  {
    icon: "🌍",
    title: "Carbon Negative",
    desc: "Our wildflower meadows sequester more carbon than our entire operation emits. We're proud to be verified carbon-negative since 2021.",
    stat: "2021",
    unit: "Carbon Negative",
  },
];

export default function SustainabilitySection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="sustainability" className="py-24 bg-amber-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <p className="text-green-600 text-sm font-bold tracking-[0.3em] uppercase mb-3">
            Our Commitment
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-amber-950 mb-4">
            Stewards of the
            <em className="text-green-600 block not-italic">Earth</em>
          </h2>
          <p className="text-amber-800/65 text-lg leading-relaxed">
            We believe that healthy bees need a healthy planet. Every decision
            we make is guided by our commitment to the ecosystem that makes our
            honey possible.
          </p>
        </motion.div>

        {/* Main Image Strip */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative h-72 rounded-3xl overflow-hidden mb-16 shadow-xl shadow-amber-200/50"
        >
          <Image
            src="https://images.unsplash.com/photo-1504208434309-cb69f4fe52b0?w=1600&q=80"
            alt="Wildflower meadow at BeeHaven"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-amber-950/70 via-amber-950/30 to-transparent" />
          <div className="absolute inset-0 flex items-center px-10">
            <div className="max-w-lg">
              <h3 className="font-display text-3xl sm:text-4xl font-bold text-amber-50 mb-4">
                Our meadows are home to
                <em className="text-amber-400 not-italic"> 200+ species</em> of
                plants and insects.
              </h3>
              <p className="text-amber-200/80 text-sm">
                Certified by the Xerces Society for Pollinator Conservation
              </p>
            </div>
          </div>
        </motion.div>

        {/* Pillars Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PILLARS.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl p-7 border border-amber-100 hover:border-amber-300 hover:shadow-lg hover:shadow-amber-100/60 transition-all"
            >
              <div className="text-4xl mb-4">{p.icon}</div>
              <div className="flex items-start justify-between mb-3">
                <h3 className="font-display text-xl font-bold text-amber-950">
                  {p.title}
                </h3>
                <div className="text-right">
                  <div className="font-display text-2xl font-bold text-green-600">
                    {p.stat}
                  </div>
                  <div className="text-amber-600/60 text-xs">{p.unit}</div>
                </div>
              </div>
              <p className="text-amber-800/65 text-sm leading-relaxed">{p.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-16 text-center bg-green-900 rounded-3xl p-10 text-white"
        >
          <div className="text-5xl mb-4">🌍</div>
          <h3 className="font-display text-3xl font-bold mb-3">
            Every purchase plants a wildflower
          </h3>
          <p className="text-green-200/75 text-lg max-w-xl mx-auto mb-6">
            For every order placed, we plant 10 native wildflower seeds in our
            expanding meadow restoration project.
          </p>
          <motion.a
            href="#order"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block bg-amber-400 text-amber-950 font-bold px-10 py-4 rounded-full text-lg"
          >
            Shop & Give Back
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
