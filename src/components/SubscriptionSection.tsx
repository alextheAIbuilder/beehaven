"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const PLANS = [
  {
    name: "Honey Lover",
    emoji: "🍯",
    price: "$28",
    period: "/month",
    desc: "The perfect introduction to artisan honey.",
    popular: false,
    features: [
      "1 × 12oz seasonal honey jar",
      "Curated recipe card",
      "Tasting notes & origin story",
      "10% off store purchases",
      "Free shipping",
    ],
    cta: "Start Tasting",
    color: "border-amber-200 bg-white",
    btnColor: "bg-amber-100 text-amber-700 hover:bg-amber-200",
    tagColor: "",
  },
  {
    name: "Beekeeper's Choice",
    emoji: "👑",
    price: "$52",
    period: "/month",
    desc: "Our most popular — curated by head beekeeper Elena.",
    popular: true,
    features: [
      "2 × 12oz honey jars (seasonal picks)",
      "1 × Honey infusion or creamed honey",
      "Monthly beekeeper's letter",
      "15% off store purchases",
      "Priority access to rare batches",
      "Free shipping + insulated packing",
    ],
    cta: "Most Popular ✦",
    color: "border-amber-500 bg-amber-950",
    btnColor: "bg-amber-500 text-amber-950 hover:bg-amber-400",
    tagColor: "bg-amber-500 text-amber-950",
  },
  {
    name: "Farm Family",
    emoji: "🌻",
    price: "$95",
    period: "/month",
    desc: "The full BeeHaven experience delivered to your door.",
    popular: false,
    features: [
      "4 × 12oz seasonal honey jars",
      "Exclusive varieties (not sold in store)",
      "Quarterly 30-min farm video call",
      "Personalized beekeeper notes",
      "20% off all purchases year-round",
      "Annual farm visit (1 person)",
    ],
    cta: "Join the Family",
    color: "border-amber-200 bg-white",
    btnColor: "bg-amber-100 text-amber-700 hover:bg-amber-200",
    tagColor: "",
  },
];

export default function SubscriptionSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [billing, setBilling] = useState<"monthly" | "annual">("monthly");

  return (
    <section id="subscribe" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <p className="text-amber-600 text-sm font-bold tracking-[0.3em] uppercase mb-3">
            Subscription Box
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-amber-950 mb-4">
            Honey Delivered
            <em className="text-amber-500 block not-italic">Every Month</em>
          </h2>
          <p className="text-amber-800/65 text-lg leading-relaxed mb-8">
            Never run out of liquid gold. Pause, skip, or cancel anytime — no
            contracts, just pure honey happiness.
          </p>

          {/* Billing Toggle */}
          <div className="inline-flex items-center gap-3 bg-amber-50 border border-amber-200 rounded-full p-1.5">
            {(["monthly", "annual"] as const).map((b) => (
              <button
                key={b}
                onClick={() => setBilling(b)}
                className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${
                  billing === b
                    ? "bg-amber-500 text-amber-950 shadow-md"
                    : "text-amber-700 hover:text-amber-900"
                }`}
              >
                {b === "monthly" ? "Monthly" : "Annual (Save 20%)"}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Plans */}
        <div className="grid lg:grid-cols-3 gap-8 items-start">
          {PLANS.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 60 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.12, duration: 0.6 }}
              whileHover={{ y: -8 }}
              className={`relative border-2 rounded-3xl p-8 ${plan.color} ${
                plan.popular ? "lg:-mt-4 lg:mb-4 shadow-2xl shadow-amber-500/20" : "shadow-md"
              } transition-all`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-amber-500 text-amber-950 text-xs font-bold px-4 py-1.5 rounded-full whitespace-nowrap shadow-lg">
                    MOST POPULAR
                  </span>
                </div>
              )}

              <div className="text-4xl mb-4">{plan.emoji}</div>
              <h3 className={`font-display text-2xl font-bold mb-1 ${plan.popular ? "text-amber-50" : "text-amber-950"}`}>
                {plan.name}
              </h3>
              <p className={`text-sm mb-5 leading-relaxed ${plan.popular ? "text-amber-300/70" : "text-amber-700/60"}`}>
                {plan.desc}
              </p>

              <div className="flex items-end gap-1 mb-6">
                <span className={`font-display text-5xl font-bold ${plan.popular ? "text-amber-400" : "text-amber-600"}`}>
                  {billing === "annual"
                    ? `$${Math.round(parseInt(plan.price.replace("$", "")) * 0.8)}`
                    : plan.price}
                </span>
                <span className={`text-sm mb-2 ${plan.popular ? "text-amber-400/60" : "text-amber-500/60"}`}>
                  {plan.period}
                </span>
              </div>

              <ul className="flex flex-col gap-3 mb-8">
                {plan.features.map((f) => (
                  <li
                    key={f}
                    className={`flex items-start gap-2.5 text-sm ${plan.popular ? "text-amber-200" : "text-amber-800"}`}
                  >
                    <span className="text-amber-400 mt-0.5 flex-shrink-0">✓</span>
                    {f}
                  </li>
                ))}
              </ul>

              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className={`w-full font-bold py-3.5 rounded-xl transition-colors ${plan.btnColor}`}
              >
                {plan.cta}
              </motion.button>
            </motion.div>
          ))}
        </div>

        {/* Guarantee */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-12 text-center"
        >
          <p className="text-amber-600/70 text-sm">
            🔒 30-day money-back guarantee · Cancel anytime · No hidden fees
          </p>
        </motion.div>
      </div>
    </section>
  );
}
