'use client'

import { motion } from 'framer-motion'

export default function Concept() {
  return (
    <section
      id="concept"
      className="py-32 px-6 bg-gradient-to-b from-black to-[#0D1B2A]"
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <p className="uppercase tracking-[0.35em] text-yellow-400 text-xs mb-4">
            Concept
          </p>

          <h2 className="text-4xl md:text-6xl leading-tight font-light mb-8">
            海と夜景に溶け込む、
            <br />
            ラグジュアリーな時間。
          </h2>

          <p className="text-white/70 leading-9 text-lg">
            横浜の水辺に広がる洗練された空間。
            新鮮なシーフード、香り立つワイン、
            美しい照明と音楽。
            <br />
            <br />
            THE RIGOLETTO OCEAN CLUBでは、
            “食事”を超えた非日常体験を提供します。
          </p>
        </motion.div>

        <motion.img
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1600"
          className="rounded-[32px] h-[650px] w-full object-cover"
          alt="concept"
        />
      </div>
    </section>
  )
}