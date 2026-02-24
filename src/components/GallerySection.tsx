"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";

const PHOTOS = [
  {
    src: "https://images.unsplash.com/photo-1471943038054-fd7af4c6f238?w=800&q=80",
    alt: "Golden honey dripping",
    span: "col-span-1 row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    alt: "Beekeeper with hive",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=800&q=80",
    alt: "Close-up honeybees",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1504208434309-cb69f4fe52b0?w=800&q=80",
    alt: "Wildflower meadow",
    span: "col-span-2 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1550159930-40066082a4fc?w=800&q=80",
    alt: "Dark buckwheat honey",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=800&q=80",
    alt: "Honeycomb close up",
    span: "col-span-1 row-span-1",
  },
];

export default function GallerySection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="gallery" className="py-24 bg-amber-950 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center max-w-xl mx-auto mb-14"
        >
          <p className="text-amber-500 text-sm font-bold tracking-[0.3em] uppercase mb-3">
            Farm Gallery
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-amber-50 mb-4">
            Life at the
            <em className="text-amber-400 block not-italic">Apiary</em>
          </h2>
          <p className="text-amber-300/60 text-lg">
            A glimpse into our hives, meadows, and the people who tend them.
          </p>
        </motion.div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 auto-rows-[220px]">
          {PHOTOS.map((photo, i) => (
            <motion.div
              key={photo.alt}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              whileHover={{ scale: 1.02 }}
              className={`relative rounded-2xl overflow-hidden cursor-pointer group ${photo.span}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-amber-950/0 group-hover:bg-amber-950/25 transition-all duration-300" />
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileHover={{ opacity: 1, y: 0 }}
                className="absolute bottom-4 left-4 text-white text-sm font-semibold opacity-0 group-hover:opacity-100 transition-all duration-300"
              >
                {photo.alt}
              </motion.div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-10"
        >
          <p className="text-amber-400/60 text-sm">
            Follow us{" "}
            <a
              href="#"
              className="text-amber-400 font-semibold hover:text-amber-300 underline underline-offset-2"
            >
              @beehavenapiary
            </a>{" "}
            for daily hive life
          </p>
        </motion.div>
      </div>
    </section>
  );
}
