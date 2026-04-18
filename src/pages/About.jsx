import AppShell from '@/components/AppShell'
import FeatureCard from '@/components/FeatureCard'

export default function About() {
  return (
    <AppShell title="About" subtitle="What this app includes.">
      <div className="grid gap-4 lg:grid-cols-2">
        <FeatureCard title="Features">
          <ul className="space-y-2 font-bold list-disc pl-5">
            <li>Text to speech and browser voice input</li>
            <li>Number practice mini-game</li>
            <li>Memory matching game</li>
            <li>Kid-friendly video page</li>
            <li>Image upload with stickers</li>
            <li>Karaoke lyrics mode</li>
          </ul>
        </FeatureCard>
        <FeatureCard title="Tech">
          <div className="space-y-2 font-bold">
            <div>React + Vite</div>
            <div>React Router</div>
            <div>Tailwind CSS</div>
            <div>Local storage for settings and profile</div>
            <div>Browser speech APIs where supported</div>
          </div>
        </FeatureCard>
      </div>
    </AppShell>
  )
}
