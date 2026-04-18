import { useState } from 'react'
import AppShell from '@/components/AppShell'
import FeatureCard from '@/components/FeatureCard'

export default function ImagePlay() {
  const [image, setImage] = useState(null)
  const [stickers, setStickers] = useState([])

  function onFile(e) {
    const file = e.target.files?.[0]
    if (!file) return
    const url = URL.createObjectURL(file)
    setImage(url)
  }

  function addSticker(icon) {
    setStickers((s) => [...s, { id: crypto.randomUUID(), icon }])
  }

  return (
    <AppShell title="Photos" subtitle="Upload a picture and decorate it with fun stickers.">
      <div className="grid gap-4 lg:grid-cols-[1.2fr,0.8fr]">
        <FeatureCard title="Canvas">
          <input type="file" accept="image/*" onChange={onFile} className="mb-4 block w-full text-sm font-bold" />
          <div className="rounded-2xl border bg-muted min-h-[320px] flex items-center justify-center overflow-hidden">
            {image ? (
              <div className="relative w-full">
                <img src={image} alt="Upload" className="w-full max-h-[500px] object-contain" />
                <div className="absolute inset-0 pointer-events-none flex flex-wrap content-start gap-2 p-4">
                  {stickers.map((s) => (
                    <span key={s.id} className="text-4xl">{s.icon}</span>
                  ))}
                </div>
              </div>
            ) : (
              <div className="text-center p-6">
                <div className="text-5xl mb-3">🖼️</div>
                <p className="font-bold text-muted-foreground">Upload an image to begin.</p>
              </div>
            )}
          </div>
        </FeatureCard>
        <FeatureCard title="Stickers">
          <div className="grid grid-cols-3 gap-3">
            {['⭐','🌈','❤️','🎉','🦄','☁️'].map((icon) => (
              <button key={icon} onClick={() => addSticker(icon)} className="rounded-2xl border bg-muted p-4 text-3xl">
                {icon}
              </button>
            ))}
          </div>
        </FeatureCard>
      </div>
    </AppShell>
  )
}
