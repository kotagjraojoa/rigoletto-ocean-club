'use client'

import { motion } from 'framer-motion'

export default function Navbar() {
  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 w-full z-50 bg-black/30 backdrop-blur-md border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        <div>
          <h1 className="tracking-[0.35em] text-sm md:text-base font-light">
            THE RIGOLETTO OCEAN CLUB
          </h1>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm text-white/70">
          <a href="#concept">Concept</a>
          <a href="#menu">Menu</a>
          <a href="#atmosphere">Atmosphere</a>
          <a href="#access">Access</a>
        </div>
      </div>
    </motion.header>
  )
}