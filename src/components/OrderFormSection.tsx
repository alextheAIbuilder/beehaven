"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const HONEYS = [
  { id: "wildflower", name: "Wildflower Harvest", price: 18 },
  { id: "dark-forest", name: "Dark Forest Raw", price: 24 },
  { id: "clover", name: "Clover Blossom", price: 16 },
  { id: "manuka", name: "Manuka Reserve", price: 48 },
  { id: "orange", name: "Orange Blossom", price: 20 },
  { id: "buckwheat", name: "Buckwheat Dark", price: 22 },
];

type CartItem = { id: string; qty: number };

export default function OrderFormSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const [cart, setCart] = useState<CartItem[]>([]);
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ name: "", email: "", phone: "", address: "", city: "", zip: "" });
  const [delivery, setDelivery] = useState<"standard" | "express">("standard");
  const [submitted, setSubmitted] = useState(false);

  const setQty = (id: string, qty: number) => {
    if (qty === 0) {
      setCart((c) => c.filter((item) => item.id !== id));
    } else {
      setCart((c) => {
        const existing = c.find((i) => i.id === id);
        if (existing) return c.map((i) => (i.id === id ? { ...i, qty } : i));
        return [...c, { id, qty }];
      });
    }
  };

  const getQty = (id: string) => cart.find((i) => i.id === id)?.qty ?? 0;

  const subtotal = cart.reduce((sum, item) => {
    const honey = HONEYS.find((h) => h.id === item.id);
    return sum + (honey?.price ?? 0) * item.qty;
  }, 0);

  const shipping = delivery === "express" ? 12.99 : subtotal >= 60 ? 0 : 6.99;
  const total = subtotal + shipping;

  if (submitted) {
    return (
      <section id="order" className="py-24 bg-amber-950">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-lg mx-auto text-center px-4"
        >
          <div className="text-7xl mb-6">🍯</div>
          <h2 className="font-display text-4xl font-bold text-amber-50 mb-4">
            Order Placed!
          </h2>
          <p className="text-amber-300/70 text-lg mb-6">
            Thank you, {form.name}! Your liquid gold is being packaged with
            care. You&apos;ll receive a confirmation at {form.email}.
          </p>
          <p className="text-amber-400 font-semibold">
            Estimated delivery: {delivery === "express" ? "2–3" : "5–7"} business days
          </p>
        </motion.div>
      </section>
    );
  }

  return (
    <section id="order" className="py-24 bg-amber-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center max-w-xl mx-auto mb-14"
        >
          <p className="text-amber-500 text-sm font-bold tracking-[0.3em] uppercase mb-3">
            Order Fresh
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-amber-50 mb-4">
            Fill Your Pantry
            <em className="text-amber-400 block not-italic">With Liquid Gold</em>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Product Selection */}
          <div className="lg:col-span-2 bg-amber-900/30 rounded-3xl p-8 border border-amber-800/40">
            {/* Steps */}
            <div className="flex gap-2 mb-8">
              {[1, 2].map((s) => (
                <div key={s} className="flex items-center gap-2">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                      step >= s ? "bg-amber-500 text-amber-950" : "bg-amber-800 text-amber-400"
                    }`}
                  >
                    {s}
                  </div>
                  <span className={`text-sm ${step >= s ? "text-amber-200" : "text-amber-600"}`}>
                    {s === 1 ? "Choose Honeys" : "Shipping"}
                  </span>
                  {s < 2 && <div className="w-8 h-0.5 bg-amber-800 mx-1" />}
                </div>
              ))}
            </div>

            {step === 1 ? (
              <>
                <h3 className="font-display text-xl font-bold text-amber-100 mb-6">
                  Select Your Honeys
                </h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  {HONEYS.map((h) => (
                    <motion.div
                      key={h.id}
                      whileHover={{ scale: 1.02 }}
                      className={`border-2 rounded-2xl p-4 transition-all ${
                        getQty(h.id) > 0
                          ? "border-amber-500 bg-amber-900/50"
                          : "border-amber-800/50 bg-amber-900/20"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <div className="text-amber-100 font-semibold text-sm">{h.name}</div>
                          <div className="text-amber-400 font-bold">${h.price}/jar</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => setQty(h.id, Math.max(0, getQty(h.id) - 1))}
                          className="w-8 h-8 rounded-full bg-amber-800 text-amber-200 hover:bg-amber-700 transition-colors flex items-center justify-center text-lg"
                        >
                          −
                        </button>
                        <span className="text-amber-100 font-bold w-6 text-center">
                          {getQty(h.id)}
                        </span>
                        <button
                          onClick={() => setQty(h.id, getQty(h.id) + 1)}
                          className="w-8 h-8 rounded-full bg-amber-500 text-amber-950 hover:bg-amber-400 transition-colors flex items-center justify-center text-lg"
                        >
                          +
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => cart.length > 0 && setStep(2)}
                  className={`mt-8 w-full py-4 rounded-xl font-bold text-lg transition-all ${
                    cart.length > 0
                      ? "bg-amber-500 text-amber-950 hover:bg-amber-400"
                      : "bg-amber-800 text-amber-600 cursor-not-allowed"
                  }`}
                >
                  Continue to Shipping →
                </motion.button>
              </>
            ) : (
              <>
                <h3 className="font-display text-xl font-bold text-amber-100 mb-6">
                  Shipping Details
                </h3>
                <div className="grid sm:grid-cols-2 gap-4 mb-4">
                  {[
                    { key: "name", label: "Full Name", placeholder: "Jane Smith" },
                    { key: "email", label: "Email", placeholder: "jane@example.com" },
                    { key: "phone", label: "Phone", placeholder: "+1 (555) 000-0000" },
                    { key: "zip", label: "ZIP Code", placeholder: "10001" },
                  ].map((f) => (
                    <div key={f.key}>
                      <label className="text-amber-300 text-sm font-semibold block mb-1.5">
                        {f.label}
                      </label>
                      <input
                        type="text"
                        placeholder={f.placeholder}
                        value={form[f.key as keyof typeof form]}
                        onChange={(e) => setForm((prev) => ({ ...prev, [f.key]: e.target.value }))}
                        className="w-full bg-amber-900/40 border border-amber-700 text-amber-100 placeholder-amber-700 rounded-xl px-4 py-2.5 focus:outline-none focus:border-amber-500 transition-colors"
                      />
                    </div>
                  ))}
                </div>
                <div className="mb-4">
                  <label className="text-amber-300 text-sm font-semibold block mb-1.5">
                    Street Address
                  </label>
                  <input
                    type="text"
                    placeholder="123 Meadow Lane"
                    value={form.address}
                    onChange={(e) => setForm((prev) => ({ ...prev, address: e.target.value }))}
                    className="w-full bg-amber-900/40 border border-amber-700 text-amber-100 placeholder-amber-700 rounded-xl px-4 py-2.5 focus:outline-none focus:border-amber-500 transition-colors"
                  />
                </div>

                {/* Delivery Options */}
                <div className="grid sm:grid-cols-2 gap-4 mb-6">
                  {([
                    { id: "standard", label: "Standard", sub: "5–7 business days", cost: subtotal >= 60 ? "FREE" : "$6.99" },
                    { id: "express", label: "Express", sub: "2–3 business days", cost: "$12.99" },
                  ] as const).map((d) => (
                    <button
                      key={d.id}
                      onClick={() => setDelivery(d.id)}
                      className={`text-left border-2 rounded-xl p-4 transition-all ${
                        delivery === d.id
                          ? "border-amber-500 bg-amber-900/50"
                          : "border-amber-800/50 hover:border-amber-700"
                      }`}
                    >
                      <div className="text-amber-100 font-semibold">{d.label}</div>
                      <div className="text-amber-500/70 text-xs">{d.sub}</div>
                      <div className="text-amber-400 font-bold mt-1">{d.cost}</div>
                    </button>
                  ))}
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={() => setStep(1)}
                    className="flex-1 border-2 border-amber-700 text-amber-300 py-3.5 rounded-xl font-bold hover:bg-amber-800/30 transition-colors"
                  >
                    ← Back
                  </button>
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => {
                      if (form.name && form.email) setSubmitted(true);
                    }}
                    className="flex-[2] bg-amber-500 text-amber-950 py-3.5 rounded-xl font-bold text-lg hover:bg-amber-400 transition-colors"
                  >
                    Place Order • ${total.toFixed(2)}
                  </motion.button>
                </div>
              </>
            )}
          </div>

          {/* Order Summary */}
          <div className="bg-amber-900/30 rounded-3xl p-6 border border-amber-800/40 h-fit">
            <h3 className="font-display text-lg font-bold text-amber-100 mb-5">
              Order Summary
            </h3>
            {cart.length === 0 ? (
              <p className="text-amber-600 text-sm">No items yet. Add some honey!</p>
            ) : (
              <div className="flex flex-col gap-3 mb-5">
                {cart.map((item) => {
                  const h = HONEYS.find((x) => x.id === item.id);
                  return (
                    <div key={item.id} className="flex justify-between text-sm">
                      <span className="text-amber-300">
                        {h?.name} × {item.qty}
                      </span>
                      <span className="text-amber-100 font-semibold">
                        ${((h?.price ?? 0) * item.qty).toFixed(2)}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
            <div className="border-t border-amber-800/50 pt-4 flex flex-col gap-2 text-sm">
              <div className="flex justify-between text-amber-400">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-amber-400">
                <span>Shipping ({delivery})</span>
                <span>{shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between text-amber-100 font-bold text-lg pt-2 border-t border-amber-800/50 mt-1">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
            {subtotal > 0 && subtotal < 60 && (
              <p className="mt-3 text-amber-500 text-xs text-center">
                Add ${(60 - subtotal).toFixed(2)} more for free shipping!
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
