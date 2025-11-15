import React, {useEffect, useRef, useState} from 'react'
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition || null

export default function VoiceControls({onCommand, recognized, suggestions, onAdd}){
  const [listening, setListening] = useState(false)
  const [lang, setLang] = useState('en-US')
  const rRef = useRef(null)

  useEffect(()=>{
    if(!SpeechRecognition) return
    const r = new SpeechRecognition()
    r.lang = lang
    r.interimResults = true
    r.continuous = false
    r.onresult = (e) => {
      const text = Array.from(e.results).map(r=>r[0].transcript).join('')
      if(e.results[0].isFinal){
        onCommand(text)
      }
    }
    r.onerror = (ev) => console.error('Speech error', ev)
    rRef.current = r
  }, [lang, onCommand])

  const start = ()=>{
    if(!rRef.current) return alert('SpeechRecognition not supported in this browser.')
    try{
      rRef.current.start()
      setListening(true)
      rRef.current.onend = ()=> setListening(false)
    }catch(e){ console.error(e) }
  }
  const stop = ()=>{ rRef.current?.stop(); setListening(false) }

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <button onClick={start} disabled={listening} className="flex-1 px-4 py-2 rounded-lg bg-primary text-white">🎤 Start Listening</button>
        <button onClick={stop} disabled={!listening} className="px-4 py-2 rounded-lg bg-slate-100 dark:bg-gray-700">Stop</button>
        <select value={lang} onChange={e=>setLang(e.target.value)} className="px-3 py-2 rounded-lg bg-white dark:bg-gray-700">
          <option value="en-US">English (US)</option>
          <option value="en-GB">English (UK)</option>
          <option value="hi-IN">Hindi (India)</option>
          <option value="es-ES">Spanish (ES)</option>
        </select>
      </div>

      <div className="p-3 rounded-md bg-slate-50 dark:bg-gray-900/40">
        <div className="text-sm text-muted"><strong>Recognized:</strong></div>
        <div className="mt-1 font-medium">{recognized || <span className="text-muted">—</span>}</div>
      </div>

      <div>
        <div className="text-sm text-muted mb-2">Suggestions</div>
        <div className="flex gap-2 flex-wrap">
          {suggestions.map(s => (
            <button key={s} onClick={()=>onAdd(s,1)} className="px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-200 text-sm shadow-sm">{s}</button>
          ))}
        </div>
      </div>

      <div className="text-xs text-muted">Try: "Add 2 bottles of water", "Remove milk", "Find organic apples"</div>
    </div>
  )
}
