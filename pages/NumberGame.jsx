import { useEffect, useState } from 'react'
import AppShell from '@/components/AppShell'
import FeatureCard from '@/components/FeatureCard'

function makeQuestion() {
  const a = Math.floor(Math.random() * 9) + 1
  const b = Math.floor(Math.random() * 9) + 1
  return { a, b, answer: a + b }
}

export default function NumberGame() {
  const [question, setQuestion] = useState(makeQuestion())
  const [choices, setChoices] = useState([])
  const [score, setScore] = useState(0)

  useEffect(() => {
    const wrong = new Set()
    while (wrong.size < 2) {
      const n = Math.max(0, question.answer + (Math.floor(Math.random() * 5) - 2))
      if (n !== question.answer) wrong.add(n)
    }
    setChoices([question.answer, ...wrong].sort(() => Math.random() - 0.5))
  }, [question])

  function choose(value) {
    if (value === question.answer) setScore((s) => s + 1)
    setTimeout(() => setQuestion(makeQuestion()), 500)
  }

  return (
    <AppShell title="Numbers" subtitle="Practice quick addition.">
      <FeatureCard title="Math game" action={<span className="pill">Score {score}</span>}>
        <div className="text-center py-8">
          <div className="text-6xl font-black mb-6">{question.a} + {question.b}</div>
          <div className="grid grid-cols-3 gap-3">
            {choices.map((c) => <button key={c} onClick={() => choose(c)} className="app-button bg-primary text-primary-foreground text-2xl">{c}</button>)}
          </div>
        </div>
      </FeatureCard>
    </AppShell>
  )
}
