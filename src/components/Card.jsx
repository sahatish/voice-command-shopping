import React from 'react'
import { motion } from 'framer-motion'

export default function Card({ title, children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="
        rounded-2xl 
        p-5 
        bg-white/80 
        dark:bg-gray-800/70 
        backdrop-blur-md 
        border 
        border-gray-200/60 
        dark:border-gray-700/40 
        shadow-[0_8px_20px_rgba(0,0,0,0.06)] 
        dark:shadow-[0_8px_24px_rgba(0,0,0,0.25)]
      "
    >
      {title && (
        <h3 className="text-lg font-semibold mb-3 tracking-tight">
          {title}
        </h3>
      )}

      <div className="text-sm">
        {children}
      </div>
    </motion.div>
  )
}
