import React, { useEffect, useState } from 'react'
import VoiceControls from './components/VoiceControls'
import ItemList from './components/ItemList'
import Navbar from './components/Navbar'
import Card from './components/Card'
import { motion, AnimatePresence } from 'framer-motion'
import MuiDemo from './components/MuiDemo'

export default function App() {
  const [items, setItems] = useState(() => JSON.parse(localStorage.getItem('shopping_list') || '[]'))
  const [recognized, setRecognized] = useState('')
  const [history, setHistory] = useState(() => JSON.parse(localStorage.getItem('history') || '[]'))
  const [dark, setDark] = useState(() => localStorage.getItem('dark') === '1')
  const [tab, setTab] = useState('app') // app or mui

  // ------------------------------
  // Local Storage Sync
  // ------------------------------
  useEffect(() => localStorage.setItem('shopping_list', JSON.stringify(items)), [items])
  useEffect(() => localStorage.setItem('history', JSON.stringify(history)), [history])
  useEffect(() => {
    localStorage.setItem('dark', dark ? '1' : '0')
    if (dark) document.documentElement.classList.add('dark')
    else document.documentElement.classList.remove('dark')
  }, [dark])

  // ------------------------------
  // Seasonal Suggestions
  // ------------------------------
  const monthly = () => {
    const m = new Date().getMonth() + 1
    if ([12, 1, 2].includes(m)) return ['Oranges', 'Ginger', 'Cinnamon']
    if ([3, 4, 5].includes(m)) return ['Strawberries', 'Asparagus']
    if ([6, 7, 8].includes(m)) return ['Mangoes', 'Watermelon']
    return ['Apples', 'Pumpkin']
  }

  const suggestions = [...new Set([...history.slice(0, 4), ...monthly()])].slice(0, 6)

  // ------------------------------
  // Categorizing Items
  // ------------------------------
  const categorize = (name) => {
    const n = name.toLowerCase()
    if (/milk|cheese|yogurt/.test(n)) return 'Dairy'
    if (/apple|banana|orange|mango|strawberry|watermelon/.test(n)) return 'Produce'
    if (/bread|flour|rice|pasta/.test(n)) return 'Bakery'
    if (/soap|shampoo|toothpaste/.test(n)) return 'Personal Care'
    return 'Other'
  }

  // ------------------------------
  // CRUD Operations
  // ------------------------------
  const addItem = (name, qty = 1) => {
    const normalized = name.trim()
    if (!normalized) return

    setItems((p) => {
      const i = p.findIndex(x => x.name.toLowerCase() === normalized.toLowerCase())
      if (i > -1) {
        const c = [...p]
        c[i].qty += +qty
        return c
      }
      return [...p, { name: normalized, qty: +qty, category: categorize(normalized) }]
    })

    setHistory(h => [normalized, ...h].slice(0, 50))
  }

  const removeItem = (n) =>
    setItems(p => p.filter(i => i.name.toLowerCase() !== n.toLowerCase()))

  const updateQty = (n, q) =>
    setItems(p => p.map(i =>
      i.name.toLowerCase() === n.toLowerCase() ? { ...i, qty: +q } : i
    ))

  // ------------------------------
  // Voice Command Handling
  // ------------------------------
  const handleCommand = (text) => {
    setRecognized(text)
    const t = text.toLowerCase()

    const add = t.match(/(?:add|buy|i need|i want to buy|please add)\s+([0-9]+)?\s*(.*)/)
    if (add) {
      const qty = add[1] || 1
      let nm = add[2].replace(/to my list|please/, '').trim()
      addItem(nm, qty)
      return
    }

    const rem = t.match(/(?:remove|delete)\s+(.*)/)
    if (rem) {
      removeItem(rem[1])
      return
    }

    const find = t.match(/(?:find|search for|show me)\s+(.*)/)
    if (find) {
      const q = find[1]
      const exists = items.filter(i => i.name.toLowerCase().includes(q.toLowerCase()))
      if (!exists.length) addItem(q)
      return
    }

    // fallback → treat as item
    addItem(text, 1)
  }

  // ------------------------------
  // UI
  // ------------------------------
  return (
    <div className="min-h-screen bg-surface dark:bg-gray-900 text-default dark:text-gray-100">
      <Navbar dark={dark} setDark={setDark} tab={tab} setTab={setTab} />

      <main className="p-4 max-w-5xl mx-auto">
        <div className="mb-4 flex gap-3">
          <button
            onClick={() => setTab('app')}
            className={`px-3 py-1 rounded-md ${tab === 'app' ? 'bg-primary text-white' : 'bg-white dark:bg-gray-800'}`}
          >
            App
          </button>

          <button
            onClick={() => setTab('mui')}
            className={`px-3 py-1 rounded-md ${tab === 'mui' ? 'bg-primary text-white' : 'bg-white dark:bg-gray-800'}`}
          >
            MUI Demo
          </button>
        </div>

        <AnimatePresence mode="wait">
          {tab === 'app' ? (
            <motion.div
              key="app"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.28 }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card title="Voice Controls">
                  <VoiceControls
                    onCommand={handleCommand}
                    recognized={recognized}
                    suggestions={suggestions}
                    onAdd={addItem}
                  />
                </Card>

                <Card title="Shopping List">
                  <ItemList
                    items={items}
                    onRemove={removeItem}
                    onUpdateQty={updateQty}
                  />
                </Card>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="mui"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.28 }}
            >
              <MuiDemo />
            </motion.div>
          )}
        </AnimatePresence>

        <footer className="text-sm text-muted mt-6">
          Built with React, Tailwind, Framer Motion. Speech works best in Chromium browsers.
        </footer>
      </main>
    </div>
  )
}
