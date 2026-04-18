import AppShell from '@/components/AppShell'
import FeatureCard from '@/components/FeatureCard'

export default function About() {
  return (
    <AppShell title="About" subtitle="What this app includes.">
      <div className="grid gap-4 lg:grid-cols-2">
        <FeatureCard title="Core features">
          <ul className="space-y-2 font-bold list-disc pl-5">
            <li>Talking helper for app guidance</li>
            <li>AAC cards with favorites</li>
            <li>Problem reporting form</li>
            <li>Voice settings and dark mode</li>
            <li>Extra learning and play pages</li>
          </ul>
        </FeatureCard>
        <FeatureCard title="How it works">
          <p className="font-bold">This app stores profile, favorites, and reports locally in the browser. Voice output uses browser speech features where available.</p>
        </FeatureCard>
      </div>
    </AppShell>
  )
}
