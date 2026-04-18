import { useMemo, useState } from 'react'
import AppShell from '@/components/AppShell'
import FeatureCard from '@/components/FeatureCard'
import { aacCategories } from '@/lib/aac-data'
import { useAuth } from '@/lib/AuthContext'

export default function AACCards() {
  const { settings, aacFavorites, toggleFavoriteCard } = useAuth()
  const [activeCategory, setActiveCategory] = useState(aacCategories[0].id)
  const [search, setSearch] = useState('')

  const cards = useMemo(() => {
    const all = aacCategories.flatMap((cat) => cat.cards.map((card) => ({ ...card, categoryId: cat.id, categoryName: cat.name, color: cat.color })))
    return all.filter((card) => {
      const matchesCategory = activeCategory === 'favorites'
        ? aacFavorites.includes(card.id)
        : activeCategory === 'all'
          ? true
          : card.categoryId === activeCategory
      const matchesSearch = card.label.toLowerCase().includes(search.toLowerCase())
      return matchesCategory && matchesSearch
    })
  }, [activeCategory, search, aacFavorites])

  function speak(message) {
    const utterance = new SpeechSynthesisUtterance(message)
    utterance.rate = settings.speechRate
    utterance.pitch = settings.speechPitch
    window.speechSynthesis.cancel()
    window.speechSynthesis.speak(utterance)
  }

  return (
    <AppShell title="AAC Cards" subtitle="Tap a card to speak the phrase aloud.">
      <div className="grid gap-4 lg:grid-cols-[0.9fr,1.1fr]">
        <FeatureCard title="Categories">
          <div className="space-y-3">
            <input className="w-full rounded-2xl border bg-muted p-4 font-bold" placeholder="Search cards..." value={search} onChange={(e) => setSearch(e.target.value)} />
            <div className="flex flex-wrap gap-2">
              <button onClick={() => setActiveCategory('all')} className="pill">All</button>
              <button onClick={() => setActiveCategory('favorites')} className="pill">Favorites</button>
              {aacCategories.map((cat) => <button key={cat.id} onClick={() => setActiveCategory(cat.id)} className={`pill ${cat.color}`}>{cat.name}</button>)}
            </div>
          </div>
        </FeatureCard>

        <FeatureCard title="Cards" action={<span className="pill">{cards.length} cards</span>}>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {cards.map((card) => (
              <div key={card.id} className={`rounded-3xl border p-4 ${card.color}`}>
                <button onClick={() => speak(card.label)} className="w-full text-left">
                  <div className="text-4xl mb-3">{card.icon}</div>
                  <div className="font-black text-lg leading-tight">{card.label}</div>
                  <div className="text-xs font-extrabold opacity-80 mt-2">{card.categoryName}</div>
                </button>
                <button onClick={() => toggleFavoriteCard(card.id)} className="mt-3 pill bg-white/70">
                  {aacFavorites.includes(card.id) ? '★ Favorite' : '☆ Add favorite'}
                </button>
              </div>
            ))}
          </div>
        </FeatureCard>
      </div>
    </AppShell>
  )
}
