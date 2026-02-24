"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { label: "Products", href: "#products" },
  { label: "Experience", href: "#experience" },
  { label: "The Bees", href: "#the-bees" },
  { label: "Sustainability", href: "#sustainability" },
  { label: "Subscribe", href: "#subscribe" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-amber-950/95 backdrop-blur-lg shadow-xl shadow-amber-950/30"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5 group">
            <motion.div
              whileHover={{ rotate: 15, scale: 1.1 }}
              className="text-3xl"
            >
              🍯
            </motion.div>
            <div>
              <div className="font-display text-lg font-bold text-amber-50 leading-none">
                BeeHaven
              </div>
              <div className="text-amber-400/70 text-xs tracking-wider">
                APIARY
              </div>
            </div>
          </a>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-8">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="text-amber-200/80 hover:text-amber-300 text-sm font-medium tracking-wide transition-colors relative group"
              >
                {l.label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-amber-400 group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <motion.a
              href="#order"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-amber-500 hover:bg-amber-400 text-amber-950 font-bold px-6 py-2.5 rounded-full text-sm transition-colors shadow-lg shadow-amber-500/25"
            >
              Order Now
            </motion.a>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setOpen((p) => !p)}
            className="lg:hidden flex flex-col gap-1.5 p-2 text-amber-200"
            aria-label="Toggle menu"
          >
            <motion.span
              animate={{ rotate: open ? 45 : 0, y: open ? 8 : 0 }}
              className="w-6 h-0.5 bg-current block origin-center transition-all"
            />
            <motion.span
              animate={{ opacity: open ? 0 : 1 }}
              className="w-6 h-0.5 bg-current block"
            />
            <motion.span
              animate={{ rotate: open ? -45 : 0, y: open ? -8 : 0 }}
              className="w-6 h-0.5 bg-current block origin-center transition-all"
            />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden overflow-hidden bg-amber-950/98 backdrop-blur-xl border-t border-amber-800/30"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              {links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="text-amber-200 hover:text-amber-400 text-lg font-medium py-1 transition-colors"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#order"
                onClick={() => setOpen(false)}
                className="mt-2 bg-amber-500 text-amber-950 font-bold px-6 py-3 rounded-full text-center"
              >
                Order Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
