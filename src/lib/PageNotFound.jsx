import { Link } from 'react-router-dom'

export default function PageNotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="max-w-md text-center app-card p-8">
        <h1 className="text-4xl font-black mb-2">404</h1>
        <p className="text-muted-foreground font-bold mb-6">This page does not exist.</p>
        <Link to="/" className="app-button bg-primary text-primary-foreground">Go home</Link>
      </div>
    </div>
  )
}
