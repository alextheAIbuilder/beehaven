"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";

/* ─── Honeycomb SVG ─── */
function hexPath(cx: number, cy: number, r: number): string {
  const pts = Array.from({ length: 6 }, (_, k) => {
    const a = (Math.PI / 3) * k;
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
  });
  return `M ${pts.join(" L ")} Z`;
}

function Honeycomb() {
  const R = 46;
  const colW = R * 1.5;
  const rowH = R * Math.sqrt(3);
  const COLS = 13;
  const ROWS = 8;

  const hexes: { cx: number; cy: number; idx: number; filled: boolean }[] = [];
  for (let c = 0; c < COLS; c++) {
    for (let r = 0; r < ROWS; r++) {
      const cx = c * colW + R;
      const cy = r * rowH + (c % 2 === 0 ? rowH / 2 : 0) + R;
      hexes.push({ cx, cy, idx: c * ROWS + r, filled: (c + r) % 4 === 0 });
    }
  }

  const vw = COLS * colW + R;
  const vh = ROWS * rowH + rowH;

  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      viewBox={`0 0 ${vw} ${vh}`}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
    >
      <motion.g
        initial="hidden"
        animate="visible"
        variants={{ visible: { transition: { staggerChildren: 0.018 } } }}
      >
        {hexes.map(({ cx, cy, idx, filled }) => (
          <motion.path
            key={idx}
            d={hexPath(cx, cy, R - 2)}
            fill={filled ? "#F59E0B" : "none"}
            fillOpacity={filled ? 0.12 : 0}
            stroke="#F59E0B"
            strokeWidth={filled ? 0 : 1}
            strokeOpacity={0.22}
            variants={{
              hidden: { opacity: 0, scale: 0.4 },
              visible: {
                opacity: 1,
                scale: 1,
                transition: { duration: 0.55, ease: "easeOut" },
              },
            }}
          />
        ))}
      </motion.g>
    </svg>
  );
}

/* ─── Stats ─── */
const STATS = [
  { value: "25+", label: "Years of Beekeeping" },
  { value: "12", label: "Honey Varieties" },
  { value: "200+", label: "Active Hives" },
  { value: "10K+", label: "Happy Families" },
];

export default function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-amber-950"
      id="hero"
    >
      {/* Parallax Background */}
      <motion.div className="absolute inset-0" style={{ y: imgY }}>
        <Image
          src="https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=1920&q=80"
          alt="Honeybees on honeycomb"
          fill
          className="object-cover"
          style={{ opacity: 0.35 }}
          priority
        />
      </motion.div>

      {/* Honeycomb Overlay */}
      <Honeycomb />

      {/* Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-amber-950/55 via-amber-950/35 to-amber-950/85 pointer-events-none" />

      {/* Content */}
      <motion.div
        className="relative z-10 text-center px-4 max-w-5xl mx-auto pt-20"
        style={{ y: contentY, opacity }}
      >
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.7 }}
          className="text-amber-400 text-xs font-bold tracking-[0.35em] uppercase mb-6"
        >
          ✦ &nbsp; Pure · Raw · Artisan &nbsp; ✦
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="font-display text-6xl sm:text-7xl lg:text-9xl font-bold text-amber-50 leading-[0.9] mb-8"
        >
          Nature&apos;s
          <br />
          <em className="text-amber-400 not-italic">Golden</em>
          <br />
          Nectar
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85, duration: 0.8 }}
          className="text-amber-200/75 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Small-batch honey harvested with love from our family apiary. Every
          jar tells the story of our bees, wildflower meadows, and 25 years of
          passionate beekeeping.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.05, duration: 0.7 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-20"
        >
          <motion.a
            href="#products"
            whileHover={{ scale: 1.06, backgroundColor: "#F59E0B" }}
            whileTap={{ scale: 0.96 }}
            className="bg-amber-500 text-amber-950 font-bold text-lg px-10 py-4 rounded-full shadow-xl shadow-amber-500/30 transition-all inline-block"
          >
            Shop Our Honey
          </motion.a>
          <motion.a
            href="#experience"
            whileHover={{ scale: 1.06, backgroundColor: "rgba(245,158,11,0.15)" }}
            whileTap={{ scale: 0.96 }}
            className="border-2 border-amber-400 text-amber-300 font-bold text-lg px-10 py-4 rounded-full transition-all inline-block"
          >
            Book a Farm Tour
          </motion.a>
        </motion.div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3, duration: 0.8 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-2xl mx-auto"
        >
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4 + i * 0.1 }}
              className="text-center"
            >
              <div className="font-display text-3xl sm:text-4xl font-bold text-amber-400">
                {s.value}
              </div>
              <div className="text-amber-200/55 text-xs mt-1 leading-tight">{s.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
