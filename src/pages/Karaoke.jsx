import { useMemo, useState } from 'react'
import AppShell from '@/components/AppShell'
import FeatureCard from '@/components/FeatureCard'

const songs = [
  { title: 'Twinkle Twinkle', lines: ['Twinkle, twinkle, little star', 'How I wonder what you are', 'Up above the world so high', 'Like a diamond in the sky'] },
  { title: 'If You Are Happy', lines: ['If you are happy and you know it, clap your hands', 'If you are happy and you know it, stomp your feet', 'If you are happy and you know it, shout hooray'] },
]

export default function Karaoke() {
  const [songIndex, setSongIndex] = useState(0)
  const [lineIndex, setLineIndex] = useState(0)
  const song = songs[songIndex]

  function nextLine() {
    setLineIndex((i) => (i + 1) % song.lines.length)
  }

  return (
    <AppShell title="Karaoke" subtitle="Pick a song and sing along line by line.">
      <div className="grid gap-4 lg:grid-cols-[1.2fr,0.8fr]">
        <FeatureCard title={song.title}>
          <div className="rounded-3xl bg-gradient-to-br from-fuchsia-500 to-indigo-500 text-white p-8 text-center">
            <div className="text-5xl mb-6">🎤</div>
            <p className="text-3xl font-black leading-tight">{song.lines[lineIndex]}</p>
            <div className="mt-6">
              <button onClick={nextLine} className="app-button bg-white text-slate-900">Next line</button>
            </div>
          </div>
        </FeatureCard>
        <FeatureCard title="Songs">
          <div className="space-y-3">
            {songs.map((s, idx) => (
              <button
                key={s.title}
                onClick={() => { setSongIndex(idx); setLineIndex(0) }}
                className="w-full rounded-2xl border bg-muted p-4 text-left font-extrabold"
              >
                {s.title}
              </button>
            ))}
          </div>
        </FeatureCard>
      </div>
    </AppShell>
  )
}
