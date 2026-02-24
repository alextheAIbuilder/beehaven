"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import Image from "next/image";

const REVIEWS = [
  {
    name: "Sarah Mitchell",
    role: "Food Blogger, Atlanta",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
    stars: 5,
    text: "The Wildflower Harvest is the most complex, beautiful honey I've ever tasted. You can literally taste the meadow. I've been a subscriber for 14 months and every jar surprises me.",
    honey: "Wildflower Harvest",
  },
  {
    name: "James & Priya Chen",
    role: "Farm Family Subscribers",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
    stars: 5,
    text: "The farm tour with our kids was incredible. Holding a frame of live bees, learning about the queen — my 8-year-old now wants to be a beekeeper. And the honey is extraordinary.",
    honey: "Beekeeping Tour",
  },
  {
    name: "Dr. Amara Osei",
    role: "Nutritionist, New York",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80",
    stars: 5,
    text: "As a nutritionist I'm very picky about honey quality. BeeHaven's Manuka Reserve is genuinely UMF-certified and you can taste the difference. I recommend it to all my clients.",
    honey: "Manuka Reserve",
  },
  {
    name: "Thomas Beaumont",
    role: "Chef, Chicago",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80",
    stars: 5,
    text: "I use BeeHaven's Buckwheat Dark in our signature bread and charcuterie boards. Our guests always ask what makes the honey so exceptional. The answer is always the same: BeeHaven.",
    honey: "Buckwheat Dark",
  },
  {
    name: "Rachel Goldstein",
    role: "Mom of 3, Denver",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&q=80",
    stars: 5,
    text: "I switched our whole family to BeeHaven after learning about their sustainability practices. The kids love the seed paper labels — we grew an entire wildflower patch from old labels!",
    honey: "Subscription Box",
  },
];

export default function ReviewsSection() {
  const [current, setCurrent] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });

  const prev = () => setCurrent((c) => (c - 1 + REVIEWS.length) % REVIEWS.length);
  const next = () => setCurrent((c) => (c + 1) % REVIEWS.length);

  return (
    <section id="reviews" className="py-24 bg-amber-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center max-w-xl mx-auto mb-16"
        >
          <p className="text-amber-600 text-sm font-bold tracking-[0.3em] uppercase mb-3">
            Testimonials
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-amber-950 mb-4">
            The Hive
            <em className="text-amber-500 block not-italic">Speaks</em>
          </h2>
          <div className="flex items-center justify-center gap-1 mb-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <span key={i} className="text-amber-400 text-xl">★</span>
            ))}
          </div>
          <p className="text-amber-700/60 text-sm">
            4.9 / 5 from 2,800+ reviews
          </p>
        </motion.div>

        {/* Carousel */}
        <div className="max-w-3xl mx-auto">
          <div className="relative overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 80 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -80 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="bg-white rounded-3xl p-8 sm:p-10 shadow-xl shadow-amber-200/40 border border-amber-100"
              >
                {/* Stars */}
                <div className="flex gap-1 mb-6">
                  {Array.from({ length: REVIEWS[current].stars }).map((_, i) => (
                    <span key={i} className="text-amber-400 text-lg">★</span>
                  ))}
                </div>

                <blockquote className="font-display text-xl sm:text-2xl text-amber-950 leading-relaxed mb-8 italic">
                  &ldquo;{REVIEWS[current].text}&rdquo;
                </blockquote>

                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div className="flex items-center gap-4">
                    <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-amber-200">
                      <Image
                        src={REVIEWS[current].avatar}
                        alt={REVIEWS[current].name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <div className="font-bold text-amber-950">{REVIEWS[current].name}</div>
                      <div className="text-amber-600/70 text-sm">{REVIEWS[current].role}</div>
                    </div>
                  </div>
                  <span className="text-xs bg-amber-100 text-amber-700 px-3 py-1.5 rounded-full font-semibold border border-amber-200">
                    Purchased: {REVIEWS[current].honey}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-6 mt-8">
            <motion.button
              onClick={prev}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-12 h-12 rounded-full border-2 border-amber-300 text-amber-600 hover:bg-amber-500 hover:border-amber-500 hover:text-white transition-all flex items-center justify-center"
            >
              ←
            </motion.button>

            <div className="flex gap-2">
              {REVIEWS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    i === current ? "bg-amber-500 w-6" : "bg-amber-300"
                  }`}
                />
              ))}
            </div>

            <motion.button
              onClick={next}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-12 h-12 rounded-full border-2 border-amber-300 text-amber-600 hover:bg-amber-500 hover:border-amber-500 hover:text-white transition-all flex items-center justify-center"
            >
              →
            </motion.button>
          </div>
        </div>

        {/* Mini Reviews Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-16">
          {[
            { platform: "Google", count: "1,240", stars: "4.9" },
            { platform: "Trustpilot", count: "880", stars: "4.8" },
            { platform: "Yelp", count: "420", stars: "5.0" },
            { platform: "Amazon", count: "2,100+", stars: "4.7" },
          ].map((p) => (
            <motion.div
              key={p.platform}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white border border-amber-100 rounded-2xl p-4 text-center"
            >
              <div className="font-bold text-amber-950 text-sm">{p.platform}</div>
              <div className="text-amber-400 text-lg my-1">★ {p.stars}</div>
              <div className="text-amber-600/60 text-xs">{p.count} reviews</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
