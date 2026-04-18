import { useMemo, useState } from 'react'
import AppShell from '@/components/AppShell'
import FeatureCard from '@/components/FeatureCard'

const symbols = ['🐶','🐱','🦊','🐼','🐸','🦁']

export default function Activities() {
  const [flipped, setFlipped] = useState([])
  const [matched, setMatched] = useState([])
  const [turns, setTurns] = useState(0)

  const deck = useMemo(() => {
    return [...symbols, ...symbols]
      .map((icon, index) => ({ id: index, icon }))
      .sort(() => Math.random() - 0.5)
  }, [])

  function pick(card) {
    if (flipped.find((c) => c.id === card.id) || matched.includes(card.icon) || flipped.length === 2) return
    const next = [...flipped, card]
    setFlipped(next)
    if (next.length === 2) {
      setTurns((t) => t + 1)
      if (next[0].icon === next[1].icon) {
        setMatched((m) => [...m, card.icon])
        setFlipped([])
      } else {
        setTimeout(() => setFlipped([]), 700)
      }
    }
  }

  return (
    <AppShell title="Games" subtitle="Match the pairs.">
      <FeatureCard title="Memory match" action={<span className="pill">Turns {turns}</span>}>
        <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-3">
          {deck.map((card) => {
            const open = flipped.find((c) => c.id === card.id) || matched.includes(card.icon)
            return (
              <button
                key={card.id}
                onClick={() => pick(card)}
                className="aspect-square rounded-3xl border bg-muted text-4xl font-black"
              >
                {open ? card.icon : '❓'}
              </button>
            )
          })}
        </div>
      </FeatureCard>
    </AppShell>
  )
}
