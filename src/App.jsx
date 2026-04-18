import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import PageNotFound from './lib/PageNotFound'
import { AuthProvider, useAuth } from '@/lib/AuthContext'
import UserNotRegisteredError from '@/components/UserNotRegisteredError'
import Landing from './pages/Landing'
import Home from './pages/Home'
import SplashScreen from './pages/SplashScreen'
import Settings from './pages/Settings'
import NumberGame from './pages/NumberGame'
import Profile from './pages/Profile'
import YoutubeKids from './pages/YoutubeKids'
import Activities from './pages/Activities'
import ProfileSetup from './pages/ProfileSetup'
import ImagePlay from './pages/ImagePlay'
import Karaoke from './pages/Karaoke'
import About from './pages/About'

const AuthenticatedApp = () => {
  const { isLoadingAuth, isLoadingPublicSettings, authError, user } = useAuth()

  if (isLoadingPublicSettings || isLoadingAuth) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-background">
        <div className="w-8 h-8 border-4 border-slate-200 border-t-slate-800 rounded-full animate-spin"></div>
      </div>
    )
  }

  if (authError) {
    if (authError.type === 'user_not_registered') {
      return <UserNotRegisteredError />
    } else if (authError.type === 'auth_required') {
      return (
        <Routes>
          <Route path="*" element={<Landing />} />
        </Routes>
      )
    }
  }

  if (user && (!user.profile_setup || !user.child_name)) {
    return <ProfileSetup onComplete={() => window.location.reload()} />
  }

  return (
    <Routes>
      <Route path="/" element={<SplashScreen />} />
      <Route path="/home" element={<Home />} />
      <Route path="/settings" element={<Settings />} />
      <Route path="/numbers" element={<NumberGame />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/youtube" element={<YoutubeKids />} />
      <Route path="/activities" element={<Activities />} />
      <Route path="/photos" element={<ImagePlay />} />
      <Route path="/karaoke" element={<Karaoke />} />
      <Route path="/about" element={<About />} />
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  )
}

function App() {
  return (
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        <Router>
          <AuthenticatedApp />
        </Router>
        <Toaster />
      </QueryClientProvider>
    </AuthProvider>
  )
}

export default App
