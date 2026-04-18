import { useState } from 'react'
import AppShell from '@/components/AppShell'
import FeatureCard from '@/components/FeatureCard'

const videos = [
  { id: 'aqz-KE-bpKQ', title: 'Big Buck Bunny Trailer' },
  { id: 'jNQXAC9IVRw', title: 'A visit to the zoo' },
  { id: 'M7lc1UVf-VE', title: 'Learning video sample' },
]

export default function YoutubeKids() {
  const [selected, setSelected] = useState(videos[0])

  return (
    <AppShell title="Videos" subtitle="Choose a kid-friendly sample video to watch.">
      <div className="grid gap-4 lg:grid-cols-[1.2fr,0.8fr]">
        <FeatureCard title={selected.title}>
          <div className="aspect-video overflow-hidden rounded-2xl border bg-black">
            <iframe
              title={selected.title}
              className="h-full w-full"
              src={`https://www.youtube.com/embed/${selected.id}`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </FeatureCard>
        <FeatureCard title="Library">
          <div className="space-y-3">
            {videos.map((video) => (
              <button
                key={video.id}
                onClick={() => setSelected(video)}
                className="w-full rounded-2xl border bg-muted p-4 text-left font-extrabold"
              >
                {video.title}
              </button>
            ))}
          </div>
        </FeatureCard>
      </div>
    </AppShell>
  )
}
