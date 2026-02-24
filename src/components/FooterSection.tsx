"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const LINKS = {
  Shop: ["Wildflower Harvest", "Dark Forest Raw", "Clover Blossom", "Manuka Reserve", "Orange Blossom", "Buckwheat Dark"],
  Explore: ["Farm Tours", "The Bees", "Sustainability", "Subscription Box", "Gift Cards"],
  Company: ["Our Story", "The Beekeeper", "Press Kit", "Wholesale", "Careers"],
  Support: ["FAQ", "Shipping Info", "Returns", "Contact Us", "Store Locator"],
};

export default function FooterSection() {
  const [email, setEmail] = useState("");
  const [subDone, setSubDone] = useState(false);

  return (
    <footer className="bg-amber-950 text-amber-200">
      {/* Newsletter Banner */}
      <div className="border-b border-amber-800/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-amber-50 mb-2">
                Sweetness in your inbox
              </h3>
              <p className="text-amber-300/60">
                Seasonal harvests, recipes, and hive stories. No spam — just honey.
              </p>
            </div>
            {subDone ? (
              <motion.p
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-amber-400 font-semibold text-lg"
              >
                🍯 You&apos;re in! Check your inbox.
              </motion.p>
            ) : (
              <div className="flex gap-3 w-full lg:w-auto">
                <input
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 lg:w-72 bg-amber-900/50 border border-amber-700 text-amber-100 placeholder-amber-600 rounded-full px-6 py-3 focus:outline-none focus:border-amber-500 transition-colors"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => email && setSubDone(true)}
                  className="bg-amber-500 text-amber-950 font-bold px-6 py-3 rounded-full hover:bg-amber-400 transition-colors whitespace-nowrap"
                >
                  Subscribe
                </motion.button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <span className="text-3xl">🍯</span>
              <div>
                <div className="font-display text-xl font-bold text-amber-50">BeeHaven</div>
                <div className="text-amber-500/70 text-xs tracking-wider">APIARY</div>
              </div>
            </div>
            <p className="text-amber-300/55 text-sm leading-relaxed mb-5">
              Family-owned apiary since 1999. Honoring the bees, the land, and
              the craft of pure honey.
            </p>
            <div className="flex gap-3">
              {["𝕏", "📘", "📸", "▶"].map((s) => (
                <motion.a
                  key={s}
                  href="#"
                  whileHover={{ scale: 1.15, color: "#F59E0B" }}
                  className="w-9 h-9 rounded-full bg-amber-900/50 flex items-center justify-center text-amber-400 hover:bg-amber-800 transition-colors text-sm"
                >
                  {s}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(LINKS).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-bold text-amber-100 text-sm tracking-wider uppercase mb-4">
                {category}
              </h4>
              <ul className="flex flex-col gap-2.5">
                {links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-amber-300/60 hover:text-amber-300 text-sm transition-colors"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-amber-800/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-amber-600/60 text-sm">
            © 2024 BeeHaven Apiary. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service", "Cookie Preferences"].map((l) => (
              <a key={l} href="#" className="text-amber-600/60 hover:text-amber-400 text-xs transition-colors">
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
