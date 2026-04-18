import { useEffect, useState } from 'react'
import { useAuth } from '@/lib/AuthContext'

export default function VoicePicker() {
  const { settings, updateSettings } = useAuth()
  const [voices, setVoices] = useState([])

  useEffect(() => {
    function load() {
      const list = window.speechSynthesis?.getVoices?.() ?? []
      setVoices(list)
    }
    load()
    window.speechSynthesis?.addEventListener?.('voiceschanged', load)
    return () => window.speechSynthesis?.removeEventListener?.('voiceschanged', load)
  }, [])

  return (
    <select
      className="w-full rounded-2xl border bg-card px-3 py-3 font-bold"
      value={settings.voiceName}
      onChange={(e) => updateSettings({ voiceName: e.target.value })}
    >
      <option value="">System default voice</option>
      {voices.map((voice) => (
        <option key={voice.name} value={voice.name}>{voice.name}</option>
      ))}
    </select>
  )
}
