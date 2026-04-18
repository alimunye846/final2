import { useEffect, useMemo, useRef, useState } from 'react'
import AppShell from '@/components/AppShell'
import FeatureCard from '@/components/FeatureCard'
import { useAuth } from '@/lib/AuthContext'

function getRecognition() {
  return window.SpeechRecognition || window.webkitSpeechRecognition || null
}

const promptReplies = {
  hello: 'Hello! I am SpeakBud. Let us learn and play together.',
  dinosaur: 'Dinosaurs were amazing reptiles that lived millions of years ago.',
  colors: 'Red, blue, yellow, and green are cheerful colors to explore.',
  animals: 'Cats purr, dogs bark, and birds sing in the sky.',
}

export default function Home() {
  const { settings, user } = useAuth()
  const [text, setText] = useState(`Hi ${user.child_name || 'friend'}! What would you like to talk about today?`)
  const [listening, setListening] = useState(false)
  const [status, setStatus] = useState('Ready')
  const [history, setHistory] = useState([])
  const recognitionRef = useRef(null)

  const selectedVoice = useMemo(() => {
    const voices = window.speechSynthesis?.getVoices?.() ?? []
    return voices.find((v) => v.name === settings.voiceName) || null
  }, [settings.voiceName])

  useEffect(() => {
    const Recognition = getRecognition()
    if (!Recognition) return
    const rec = new Recognition()
    rec.lang = 'en-US'
    rec.interimResults = false
    rec.continuous = false
    rec.onstart = () => {
      setListening(true)
      setStatus('Listening...')
    }
    rec.onend = () => {
      setListening(false)
      setStatus('Ready')
    }
    rec.onerror = () => {
      setListening(false)
      setStatus('Speech recognition unavailable')
    }
    rec.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript || ''
      setText(transcript)
      setHistory((h) => [{ role: 'You', text: transcript }, ...h].slice(0, 8))
    }
    recognitionRef.current = rec
    return () => rec.abort()
  }, [])

  function speak(customText = text) {
    if (!customText.trim()) return
    const utterance = new SpeechSynthesisUtterance(customText)
    utterance.rate = settings.speechRate
    utterance.pitch = settings.speechPitch
    if (selectedVoice) utterance.voice = selectedVoice
    window.speechSynthesis.cancel()
    window.speechSynthesis.speak(utterance)
    setStatus('Speaking...')
    utterance.onend = () => setStatus('Ready')
  }

  function stopSpeaking() {
    window.speechSynthesis.cancel()
    setStatus('Stopped')
  }

  function startListening() {
    recognitionRef.current?.start?.()
  }

  function generateReply() {
    const lower = text.toLowerCase()
    const matched = Object.keys(promptReplies).find((k) => lower.includes(k))
    const reply = matched ? promptReplies[matched] : `You said: ${text}. That sounds fun to explore!`
    setHistory((h) => [{ role: 'SpeakBud', text: reply }, { role: 'You', text }, ...h].slice(0, 8))
    speak(reply)
  }

  return (
    <AppShell title="Talk" subtitle="Type or speak, then let the app talk back.">
      <div className="grid gap-4 lg:grid-cols-[1.5fr,1fr]">
        <FeatureCard
          title="Voice playground"
          action={<span className="pill">{status}</span>}
        >
          <textarea
            className="w-full min-h-[180px] rounded-2xl border bg-muted p-4 font-bold"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type something..."
          />
          <div className="mt-4 flex flex-wrap gap-3">
            <button className="app-button bg-primary text-primary-foreground" onClick={() => speak()}>
              Speak
            </button>
            <button className="app-button bg-secondary text-secondary-foreground" onClick={startListening}>
              {listening ? 'Listening...' : 'Listen'}
            </button>
            <button className="app-button bg-accent text-accent-foreground" onClick={generateReply}>
              Reply
            </button>
            <button className="app-button bg-muted" onClick={stopSpeaking}>
              Stop
            </button>
          </div>
        </FeatureCard>

        <FeatureCard title="Conversation history">
          <div className="space-y-3">
            {history.length === 0 ? (
              <p className="text-muted-foreground font-bold">No messages yet. Try talking about colors, animals, dinosaurs, or hello.</p>
            ) : history.map((item, idx) => (
              <div key={idx} className="rounded-2xl border bg-muted p-3">
                <div className="text-xs font-black uppercase mb-1">{item.role}</div>
                <div className="font-bold">{item.text}</div>
              </div>
            ))}
          </div>
        </FeatureCard>
      </div>
    </AppShell>
  )
}
