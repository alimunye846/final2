import { Link } from 'react-router-dom'
import { useAuth } from '@/lib/AuthContext'

export default function Landing() {
  const { signIn } = useAuth()

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-background">
      <div className="max-w-xl app-card p-8 text-center">
        <div className="text-5xl mb-4">☁️</div>
        <h1 className="text-4xl font-black mb-2">SpeakBud</h1>
        <p className="text-muted-foreground font-bold mb-6">
          A playful voice, video, games, and learning app for kids.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <button onClick={signIn} className="app-button bg-primary text-primary-foreground">Sign in</button>
          <Link to="/about" className="app-button bg-secondary text-secondary-foreground">Learn more</Link>
        </div>
      </div>
    </div>
  )
}
