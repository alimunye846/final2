import { Link } from 'react-router-dom'

export default function SplashScreen() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-200 via-white to-violet-200 flex items-center justify-center p-6">
      <div className="text-center app-card p-8 max-w-xl">
        <div className="text-6xl mb-4">☁️🎤</div>
        <h1 className="text-5xl font-black mb-2">SpeakBud</h1>
        <p className="text-muted-foreground font-bold mb-8">
          Talk, play, sing, explore videos, and enjoy kid-friendly activities in one app.
        </p>
        <Link to="/home" className="app-button bg-primary text-primary-foreground">
          Start
        </Link>
      </div>
    </div>
  )
}
