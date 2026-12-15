import { useState, useEffect, useRef, useCallback } from 'react'
import { CATEGORIES, DEFAULT_FAMILY } from './data.js'

/* ---------- Voice (browser Speech Synthesis, free, works offline on most phones) ---------- */
function useSpeak() {
  const voice = useRef(null)
  useEffect(() => {
    if (!('speechSynthesis' in window)) return
    const pick = () => {
      const v = speechSynthesis.getVoices()
      voice.current = v.find((x) => x.lang.startsWith('en') && /female|samantha|google|zira/i.test(x.name)) || v.find((x) => x.lang.startsWith('en')) || null
    }
    pick(); speechSynthesis.onvoiceschanged = pick
  }, [])
  return useCallback((text) => {
    if (!('speechSynthesis' in window)) { alert('Sorry, this browser cannot speak. Please use Chrome.'); return }
    speechSynthesis.cancel()
    const u = new SpeechSynthesisUtterance(text)
    u.lang = 'en-US'; u.rate = 0.9; u.pitch = 1; u.volume = 1
    if (voice.current) u.voice = voice.current
    speechSynthesis.speak(u)
  }, [])
}

/* ---------- Call-for-family alert sound (Web Audio, no files needed) ---------- */
function chime() {
  try {
    const c = new (window.AudioContext || window.webkitAudioContext)()
    ;[660, 880, 660, 880, 990].forEach((f, i) => {
      const o = c.createOscillator(), g = c.createGain(), t = c.currentTime + i * 0.2
      o.type = 'sine'; o.frequency.value = f; o.connect(g); g.connect(c.destination)
      g.gain.setValueAtTime(0.4, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.18)
      o.start(t); o.stop(t + 0.2)
    })
  } catch { /* sound not supported */ }
}

const Icon = ({ d, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
)
const ICONS = {
  back: 'M15 18l-6-6 6-6', home: 'M3 11l9-8 9 8M5 10v10h14V10',
  speaker: 'M11 5L6 9H2v6h4l5 4V5zM15.5 8.5a5 5 0 010 7M19 5a10 10 0 010 14',
  close: 'M18 6L6 18M6 6l12 12', phone: 'M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1 1 .4 1.9.7 2.8a2 2 0 01-.5 2.1L8.1 9.9a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.4c.9.3 1.8.6 2.8.7a2 2 0 011.7 2z',
  edit: 'M12 20h9M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z',
}

function Main() {
  const speak = useSpeak()
  const [view, setView] = useState({ name: 'welcome' })
  const [msg, setMsg] = useState(null)        // { text, emoji }
  const [picked, setPicked] = useState(null)  // key of highlighted card
  const [family, setFamily] = useState(() => {
    try { return JSON.parse(localStorage.getItem('expressly-family')) || DEFAULT_FAMILY } catch { return DEFAULT_FAMILY }
  })
  useEffect(() => { try { localStorage.setItem('expressly-family', JSON.stringify(family)) } catch {} }, [family])

  const say = (text, emoji, key) => { setMsg({ text, emoji }); setPicked(key); speak(text) }
  const clear = () => { setMsg(null); setPicked(null); window.speechSynthesis?.cancel() }
  const go = (v) => { setView(v) }
  const back = () => go(view.name === 'home' ? { name: 'welcome' } : { name: 'home' })

  if (view.name === 'welcome') {
    return (
      <main className="welcome">
        <div className="blob b1" /><div className="blob b2" />
        <img className="biglogo" src="logo.png" alt="Expressly logo" />
        <div className="hero" aria-hidden="true">
          <div className="bubble">I am happy. <b>😄</b></div>
          <div className="floaty f1">🍎</div><div className="floaty f2">💧</div>
          <div className="floaty f3">❤️</div><div className="floaty f4">🙋</div>
          <div className="speaker-orb"><Icon d={ICONS.speaker} size={54} /></div>
        </div>
        <h1>Your Voice, Your Way.</h1>
        <p>Express yourself with pictures and voice.</p>
        <button className="cta" onClick={() => { speak('Welcome to Expressly. Your voice, your way.'); go({ name: 'home' }) }}>
          START COMMUNICATING
        </button>
      </main>
    )
  }

  const cat = view.name === 'cat' ? CATEGORIES.find((c) => c.id === view.id) : null
  const title = view.name === 'home' ? 'How can I help?' : view.name === 'family' ? 'Call Family' : cat.name

  return (
    <div className="app">
      <header>
        <button className="round" onClick={back} aria-label="Back"><Icon d={ICONS.back} /></button>
        <h2>{title}</h2>
        <button className="round" onClick={() => go({ name: 'home' })} aria-label="Home"><Icon d={ICONS.home} /></button>
      </header>

      {view.name !== 'home' && (
        <nav className="tabs" aria-label="Categories">
          {CATEGORIES.map((c) => (
            <button key={c.id} className={cat?.id === c.id ? 'tab on' : 'tab'} style={{ '--c': c.color }} onClick={() => go({ name: 'cat', id: c.id })}>
              <span>{c.emoji}</span>{c.name}
            </button>
          ))}
          <button className={view.name === 'family' ? 'tab on' : 'tab'} style={{ '--c': '#EC4899' }} onClick={() => go({ name: 'family' })}><span>👨‍👩‍👧</span>Family</button>
        </nav>
      )}

      <section className="content" key={view.name + (view.id || '')}>
        {view.name === 'home' && (
          <div className="grid">
            {CATEGORIES.map((c) => (
              <button key={c.id} className="catcard" style={{ '--c': c.color, '--bg': c.bg }} onClick={() => go({ name: 'cat', id: c.id })}>
                <span className="em">{c.emoji}</span><strong>{c.name}</strong>
              </button>
            ))}
            <button className="catcard family" style={{ '--c': '#EC4899', '--bg': '#E9E5FF' }} onClick={() => go({ name: 'family' })}>
              <span className="em">👨‍👩‍👧</span><strong>Call Family</strong>
            </button>
          </div>
        )}

        {cat && (
          <div className="grid">
            {cat.items.map(([emoji, text], i) => {
              const key = cat.id + i
              return (
                <button key={key} className={'card' + (picked === key ? ' sel' : '')} style={{ '--c': cat.color, '--bg': cat.bg }} aria-pressed={picked === key} onClick={() => say(text, emoji, key)}>
                  <span className="pic">{emoji}</span><span className="lbl">{text}</span>
                </button>
              )
            })}
          </div>
        )}

        {view.name === 'family' && (
          <div className="grid">
            {family.map((f, i) => (
              <div key={i} className={'card fam' + (picked === 'f' + i ? ' sel' : '')} style={{ '--c': '#EC4899', '--bg': '#E9E5FF' }}>
                <button className="famtap" onClick={() => { chime(); setTimeout(() => say(`${f.name}, I need you. Please come here.`, f.emoji, 'f' + i), 1100) }}>
                  <span className="pic">{f.emoji}</span><span className="lbl">{f.name}</span>
                </button>
                <div className="famact">
                  <button className="mini call" aria-label={`Call ${f.name}`} onClick={() => {
                    speak(`Calling ${f.name}.`)
                    if (f.phone) setTimeout(() => { window.location.href = 'tel:' + f.phone }, 1200)
                    else { const p = prompt(`Enter ${f.name}'s phone number`); if (p) setFamily(family.map((x, j) => (j === i ? { ...x, phone: p } : x))) }
                  }}><Icon d={ICONS.phone} size={18} /> Call</button>
                  <button className="mini" aria-label={`Edit ${f.name}`} onClick={() => {
                    const n = prompt('Name', f.name); if (n === null) return
                    const p = prompt('Phone number', f.phone); setFamily(family.map((x, j) => (j === i ? { ...x, name: n || x.name, phone: p ?? x.phone } : x)))
                  }}><Icon d={ICONS.edit} size={18} /></button>
                </div>
              </div>
            ))}
            <p className="hint">Tap a person to play a call sound and say “I need you”. Tap Call to phone them.</p>
          </div>
        )}
      </section>

      <footer className={'msgbar' + (msg ? ' show' : '')} aria-live="polite">
        {msg ? (
          <>
            <span className="memoji">{msg.emoji}</span>
            <p>{msg.text}</p>
            <button className="round brand" onClick={() => speak(msg.text)} aria-label="Repeat voice"><Icon d={ICONS.speaker} /></button>
            <button className="round" onClick={clear} aria-label="Clear message"><Icon d={ICONS.close} /></button>
          </>
        ) : <p className="empty">Tap a picture to speak 👆</p>}
      </footer>
    </div>
  )
}

function Splash({ onDone }) {
  const [out, setOut] = useState(false)
  useEffect(() => {
    const a = setTimeout(() => setOut(true), 3000), b = setTimeout(onDone, 3700)
    return () => { clearTimeout(a); clearTimeout(b) }
  }, [onDone])
  return (
    <div className={'splash' + (out ? ' out' : '')} aria-hidden="true">
      <div className="ring" />
      <img src="logo.png" alt="" />
      <p>Your Voice, Your Way.</p>
    </div>
  )
}

export default function App() {
  const [splash, setSplash] = useState(true)
  return (<><Main />{splash && <Splash onDone={() => setSplash(false)} />}</>)
}
