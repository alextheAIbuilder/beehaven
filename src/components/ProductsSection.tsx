"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";

const PRODUCTS = [
  {
    name: "Wildflower Harvest",
    origin: "Meadow Blends · Spring",
    price: "$18",
    img: "https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=600&q=80",
    notes: ["Floral", "Light", "Fruity", "Delicate"],
    desc: "Gathered from a tapestry of wildflowers in bloom — a symphony of spring flavors with a golden hue.",
    badge: "Bestseller",
    badgeColor: "bg-amber-500 text-amber-950",
  },
  {
    name: "Dark Forest Raw",
    origin: "Ancient Woodlands · Summer",
    price: "$24",
    img: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=600&q=80",
    notes: ["Rich", "Earthy", "Malt", "Complex"],
    desc: "Deep and intense, harvested from old-growth forest blossoms. A bold, sophisticated experience.",
    badge: "Premium",
    badgeColor: "bg-amber-900 text-amber-100",
  },
  {
    name: "Clover Blossom",
    origin: "Clover Fields · June",
    price: "$16",
    img: "https://images.unsplash.com/photo-1471943038054-fd7af4c6f238?w=600&q=80",
    notes: ["Sweet", "Mild", "Vanilla", "Smooth"],
    desc: "The classic all-American honey. Clean and mild sweetness perfect for everyday enjoyment.",
    badge: "Classic",
    badgeColor: "bg-green-600 text-white",
  },
  {
    name: "Manuka Reserve",
    origin: "New Zealand · Single-Source",
    price: "$48",
    img: "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?w=600&q=80",
    notes: ["Medicinal", "Earthy", "Herbal", "Umami"],
    desc: "UMF 15+ certified. Prized for extraordinary wellness properties and complex, distinctive flavor.",
    badge: "Rare",
    badgeColor: "bg-purple-600 text-white",
  },
  {
    name: "Orange Blossom",
    origin: "Citrus Groves · Florida",
    price: "$20",
    img: "https://images.unsplash.com/photo-1607083206968-13611e3d76db?w=600&q=80",
    notes: ["Citrus", "Floral", "Fresh", "Bright"],
    desc: "Sun-soaked citrus groves yield this light, aromatic honey with a distinctive orange fragrance.",
    badge: "Seasonal",
    badgeColor: "bg-orange-500 text-white",
  },
  {
    name: "Buckwheat Dark",
    origin: "Northern Farmlands · Fall",
    price: "$22",
    img: "https://images.unsplash.com/photo-1550159930-40066082a4fc?w=600&q=80",
    notes: ["Robust", "Molasses", "Dark", "Pungent"],
    desc: "Dark as midnight with robust, molasses-like depth. Exceptional for baking and bold cheese pairings.",
    badge: "Bold",
    badgeColor: "bg-amber-950 text-amber-200",
  },
];

function ProductCard({ product, index }: { product: (typeof PRODUCTS)[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
      whileHover={{ y: -8 }}
      className="group bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl hover:shadow-amber-200/50 transition-all duration-400 flex flex-col"
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <Image
          src={product.img}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-108 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-amber-950/40 to-transparent" />
        <span
          className={`absolute top-4 left-4 text-xs font-bold px-3 py-1 rounded-full ${product.badgeColor}`}
        >
          {product.badge}
        </span>
      </div>

      {/* Body */}
      <div className="p-6 flex flex-col flex-1">
        <p className="text-amber-600 text-xs font-semibold tracking-wider uppercase mb-1">
          {product.origin}
        </p>
        <h3 className="font-display text-xl font-bold text-amber-950 mb-2">
          {product.name}
        </h3>
        <p className="text-amber-800/70 text-sm leading-relaxed mb-4 flex-1">
          {product.desc}
        </p>

        {/* Tasting Notes */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {product.notes.map((n) => (
            <span
              key={n}
              className="text-xs bg-amber-50 text-amber-700 border border-amber-200 px-2.5 py-0.5 rounded-full font-medium"
            >
              {n}
            </span>
          ))}
        </div>

        {/* Price + CTA */}
        <div className="flex items-center justify-between">
          <span className="font-display text-2xl font-bold text-amber-600">
            {product.price}
            <span className="text-sm font-normal text-amber-400/70"> / 12oz</span>
          </span>
          <motion.button
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.96 }}
            className="bg-amber-500 hover:bg-amber-400 text-amber-950 font-bold text-sm px-5 py-2.5 rounded-full transition-colors"
          >
            Add to Cart
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

export default function ProductsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });

  return (
    <section id="products" className="py-24 bg-amber-50">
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
            Our Collection
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-amber-950 mb-4">
            Six Exceptional
            <em className="text-amber-500 block not-italic">Honey Varieties</em>
          </h2>
          <p className="text-amber-800/65 text-lg leading-relaxed">
            Each varietal is a single-source masterpiece, raw-filtered and
            cold-extracted to preserve every precious enzyme and antioxidant.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {PRODUCTS.map((p, i) => (
            <ProductCard key={p.name} product={p} index={i} />
          ))}
        </div>

        {/* View All */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-center mt-14"
        >
          <motion.a
            href="#order"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="inline-block border-2 border-amber-500 text-amber-700 hover:bg-amber-500 hover:text-amber-950 font-bold px-10 py-4 rounded-full text-lg transition-all"
          >
            View Full Catalog →
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
