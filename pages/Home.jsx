import { useEffect, useMemo, useRef, useState } from 'react'
import AppShell from '@/components/AppShell'
import FeatureCard from '@/components/FeatureCard'
import { useAuth } from '@/lib/AuthContext'

function getRecognition() {
  return window.SpeechRecognition || window.webkitSpeechRecognition || null
}

const helperReplies = [
  { match: ['how do i use this app', 'how to use', 'use this app'], reply: 'Use the top tabs to move around. Talk is for the helper, AAC has communication cards, and Help is where you can report a problem.' },
  { match: ['report problem', 'something is broken', 'bug', 'not working'], reply: 'Open the Help tab. Choose an issue type, describe what happened, and submit the report.' },
  { match: ['aac', 'cards', 'communication'], reply: 'Open the AAC tab. Tap a card to hear it spoken aloud. You can also favorite cards for quick access.' },
  { match: ['settings', 'voice', 'dark mode'], reply: 'Open Settings to change voice, speech speed, and dark mode.' },
]

export default function Home() {
  const { settings, user } = useAuth()
  const [text, setText] = useState(`Hi ${user.child_name || 'friend'}! Ask me how to use the app, where AAC cards are, or how to report a problem.`)
  const [history, setHistory] = useState([])
  const [status, setStatus] = useState('Ready')
  const [listening, setListening] = useState(false)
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
    rec.onstart = () => { setListening(true); setStatus('Listening...') }
    rec.onend = () => { setListening(false); setStatus('Ready') }
    rec.onerror = () => { setListening(false); setStatus('Speech recognition unavailable') }
    rec.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript || ''
      setText(transcript)
      askHelper(transcript)
    }
    recognitionRef.current = rec
    return () => rec.abort()
  }, [settings.voiceName, settings.speechRate, settings.speechPitch])

  function speak(message) {
    if (!message?.trim()) return
    const utterance = new SpeechSynthesisUtterance(message)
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

  function askHelper(input = text) {
    const lower = input.toLowerCase()
    const found = helperReplies.find((item) => item.match.some((m) => lower.includes(m)))
    const reply = found?.reply || `I heard: ${input}. I can help you use the app, find AAC cards, and report problems.`
    setHistory((h) => [{ role: 'You', text: input }, { role: 'Helper', text: reply }, ...h].slice(0, 10))
    speak(reply)
  }

  return (
    <AppShell title="Talk" subtitle="Ask how to use the app, where AAC cards are, or how to report a problem." rightSlot={<span className="pill">{status}</span>}>
      <div className="grid gap-4 lg:grid-cols-[1.3fr,0.9fr]">
        <FeatureCard title="AI helper">
          <textarea className="w-full min-h-[180px] rounded-2xl border bg-muted p-4 font-bold" value={text} onChange={(e) => setText(e.target.value)} placeholder="Ask something..." />
          <div className="mt-4 flex flex-wrap gap-3">
            <button className="app-button bg-primary text-primary-foreground" onClick={() => askHelper()}>Ask helper</button>
            <button className="app-button bg-secondary text-secondary-foreground" onClick={() => recognitionRef.current?.start?.()}>{listening ? 'Listening...' : 'Use mic'}</button>
            <button className="app-button bg-accent text-accent-foreground" onClick={() => speak(text)}>Read aloud</button>
            <button className="app-button bg-muted" onClick={stopSpeaking}>Stop</button>
          </div>
        </FeatureCard>

        <FeatureCard title="Quick prompts">
          <div className="space-y-3">
            {['How do I use this app?', 'Where are the AAC cards?', 'How do I report a problem?', 'How do I change the voice?'].map((prompt) => (
              <button key={prompt} onClick={() => { setText(prompt); askHelper(prompt) }} className="w-full rounded-2xl border bg-muted p-4 text-left font-extrabold">
                {prompt}
              </button>
            ))}
          </div>
        </FeatureCard>

        <FeatureCard title="Conversation history">
          <div className="space-y-3">
            {history.length === 0 ? <p className="text-muted-foreground font-bold">No messages yet.</p> : history.map((item, idx) => (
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
