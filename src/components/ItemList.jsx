import React from 'react'
export default function ItemList({items=[], onRemove, onUpdateQty}){
  if(!items.length) return <div className="p-4 text-center text-muted">Your shopping list is empty — try adding an item by voice or clicking a suggestion.</div>
  const grouped = items.reduce((acc,it)=>{
    acc[it.category] = acc[it.category]||[]
    acc[it.category].push(it)
    return acc
  }, {})
  return (
    <div className="space-y-3">
      {Object.keys(grouped).map(cat => (
        <div key={cat} className="bg-slate-50 dark:bg-gray-900/40 rounded-lg p-3">
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-semibold">{cat}</h4>
            <span className="text-sm text-muted">{grouped[cat].length} items</span>
          </div>
          <div className="space-y-2">
            {grouped[cat].map(it => (
              <div key={it.name} className="flex items-center gap-3">
                <div className="flex-1">
                  <div className="font-medium">{it.name}</div>
                </div>
                <input type="number" min="1" value={it.qty} onChange={e=>onUpdateQty(it.name, e.target.value)} className="w-20 px-2 py-1 rounded-md bg-white dark:bg-gray-800 border"/>
                <button onClick={()=>onRemove(it.name)} className="px-3 py-1 rounded-md bg-red-100 text-red-700">Remove</button>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
