"use client";
import { motion, useScroll, useTransform } from 'framer-motion';

export function ParallaxHero() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 400], [0, -60]);
  const y2 = useTransform(scrollY, [0, 400], [0, -120]);

  return (
    <section className="relative overflow-hidden parallax-bg">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_-10%,rgba(99,102,241,.35),transparent_35%),radial-gradient(circle_at_80%_10%,rgba(245,158,11,.25),transparent_35%)]" />
      <div className="max-w-7xl mx-auto px-4 py-24 md:py-32 relative">
        <motion.h1 style={{ y: y1 }} className="font-heading text-4xl md:text-6xl font-extrabold leading-tight">
          Level up your portfolio
          <span className="block text-primary">Earn points as you explore</span>
        </motion.h1>
        <motion.p style={{ y: y2 }} className="mt-6 text-lg md:text-xl text-white/80 max-w-2xl">
          Discover projects, interact with content, and watch your progress bar fill.
        </motion.p>
        <div className="mt-10 flex gap-4">
          <a href="#projects" className="gradient-ring inline-block rounded-xl bg-black/40 px-6 py-3 font-semibold focus:outline-none">Start Exploring</a>
          <a href="#contact" className="inline-block rounded-xl border border-white/20 bg-white/10 hover:bg-white/20 px-6 py-3 font-semibold">Get in Touch</a>
        </div>
      </div>
    </section>
  );
}
