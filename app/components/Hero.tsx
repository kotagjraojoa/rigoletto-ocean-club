'use client'

import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=2000"
        className="absolute inset-0 h-full w-full object-cover scale-105"
        alt="hero"
      />

      <div className="absolute inset-0 bg-black/60" />

      <div className="relative z-10 h-full flex items-center justify-center text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="max-w-4xl"
        >
          <p className="uppercase tracking-[0.4em] text-sm text-yellow-400 mb-6">
            Yokohama Night Luxury
          </p>

          <h1 className="text-5xl md:text-8xl leading-tight font-light mb-8">
            横浜の夜を、
            <br />
            味わう。
          </h1>

          <p className="text-white/70 text-lg md:text-xl leading-8 max-w-2xl mx-auto mb-12">
            海辺のラグジュアリーイタリアンで、
            心まで満たされる特別な夜を。
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="px-10 py-4 bg-white text-black rounded-full text-sm tracking-widest hover:scale-105 transition-all">
              RESERVE
            </button>

            <button className="px-10 py-4 border border-white/30 rounded-full text-sm tracking-widest hover:bg-white/10 transition-all">
              VIEW MENU
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}