import { Link } from 'react-router-dom'
export default function Landing() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-background">
      <div className="max-w-xl app-card p-8 text-center">
        <div className="text-6xl mb-4">☁️🗂️</div>
        <h1 className="text-4xl font-black mb-2">SpeakBud</h1>
        <p className="text-muted-foreground font-bold mb-6">A talking helper with AAC cards, support, and playful learning tools.</p>
        <Link to="/home" className="app-button bg-primary text-primary-foreground">Open app</Link>
      </div>
    </div>
  )
}
