import { useEffect, useMemo, useState } from 'react'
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
  const [message, setMessage] = useState('Pick the right answer.')

  useEffect(() => {
    const wrong = new Set()
    while (wrong.size < 2) {
      const n = Math.max(0, question.answer + (Math.floor(Math.random() * 5) - 2))
      if (n !== question.answer) wrong.add(n)
    }
    const mixed = [question.answer, ...wrong]
      .sort(() => Math.random() - 0.5)
    setChoices(mixed)
  }, [question])

  function choose(value) {
    if (value === question.answer) {
      setScore((s) => s + 1)
      setMessage('Nice job!')
    } else {
      setMessage(`Almost. The answer was ${question.answer}.`)
    }
    setTimeout(() => setQuestion(makeQuestion()), 700)
  }

  return (
    <AppShell title="Numbers" subtitle="Practice quick addition.">
      <div className="grid gap-4 lg:grid-cols-[1.2fr,0.8fr]">
        <FeatureCard title="Math game" action={<span className="pill">Score {score}</span>}>
          <div className="text-center py-8">
            <div className="text-6xl font-black mb-6">{question.a} + {question.b}</div>
            <div className="grid grid-cols-3 gap-3">
              {choices.map((c) => (
                <button key={c} onClick={() => choose(c)} className="app-button bg-primary text-primary-foreground text-2xl">
                  {c}
                </button>
              ))}
            </div>
          </div>
        </FeatureCard>
        <FeatureCard title="Coach">
          <p className="font-bold">{message}</p>
          <p className="text-muted-foreground font-bold mt-3">Keep tapping answers to build your score.</p>
        </FeatureCard>
      </div>
    </AppShell>
  )
}
