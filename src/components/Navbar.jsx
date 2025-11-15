import React from 'react'
import { motion } from 'framer-motion'

export default function Navbar({ dark, setDark, tab, setTab }) {
  return (
    <header className="sticky top-0 z-30 w-full bg-white/80 dark:bg-gray-900/80 backdrop-blur-md shadow-sm border-b border-gray-200 dark:border-gray-700">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <motion.div 
          className="flex items-center gap-3 select-none"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.25 }}
        >
          <div className="text-3xl">🛒</div>
          <div>
            <div className="text-xl font-semibold tracking-tight">Voice Shopping Assistant</div>
            <div className="text-xs text-muted -mt-0.5">Smart • Fast • Voice Powered</div>
          </div>
        </motion.div>

        <motion.div 
          className="flex items-center gap-3"
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.25 }}
        >
          {/* Tabs */}
          <div className="hidden sm:flex gap-2 mr-3">
            <button
              onClick={() => setTab('app')}
              className={`px-3 py-1.5 text-sm rounded-lg transition-all ${
                tab === 'app'
                  ? 'bg-primary text-white shadow-sm'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200'
              }`}
            >
              App
            </button>
            <button
              onClick={() => setTab('mui')}
              className={`px-3 py-1.5 text-sm rounded-lg transition-all ${
                tab === 'mui'
                  ? 'bg-primary text-white shadow-sm'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200'
              }`}
            >
              MUI Demo
            </button>
          </div>

          {/* Theme Toggle */}
          <button
            onClick={() => setDark?.((d) => !d)}
            className="px-3 py-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all text-sm shadow-sm"
          >
            {dark ? '🌙 Dark' : '🌞 Light'}
          </button>
        </motion.div>
      </div>
    </header>
  )
}
