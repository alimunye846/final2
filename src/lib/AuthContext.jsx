import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { readJSON, writeJSON } from '@/lib/storage'

const AuthContext = createContext(null)
const SETTINGS_KEY = 'speakbud-settings'
const USER_KEY = 'speakbud-user'

const defaultSettings = {
  requireLogin: false,
  darkMode: false,
  speechRate: 1,
  speechPitch: 1,
  voiceName: '',
  parentLock: false,
}

const defaultUser = {
  signedIn: true,
  child_name: 'Buddy',
  age_group: '5-7',
  favorite_color: 'Blue',
  profile_setup: true,
}

export function AuthProvider({ children }) {
  const [settings, setSettings] = useState(() => readJSON(SETTINGS_KEY, defaultSettings))
  const [user, setUser] = useState(() => readJSON(USER_KEY, defaultUser))
  const [isLoadingAuth, setIsLoadingAuth] = useState(true)
  const [isLoadingPublicSettings, setIsLoadingPublicSettings] = useState(true)

  useEffect(() => {
    const id = setTimeout(() => {
      setIsLoadingAuth(false)
      setIsLoadingPublicSettings(false)
    }, 350)
    return () => clearTimeout(id)
  }, [])

  useEffect(() => {
    writeJSON(SETTINGS_KEY, settings)
    document.documentElement.classList.toggle('dark', !!settings.darkMode)
  }, [settings])

  useEffect(() => {
    writeJSON(USER_KEY, user)
  }, [user])

  const authError = useMemo(() => {
    if (settings.requireLogin && !user.signedIn) {
      return { type: 'auth_required' }
    }
    return null
  }, [settings.requireLogin, user.signedIn])

  const value = {
    isLoadingAuth,
    isLoadingPublicSettings,
    authError,
    navigateToLogin: () => setUser((u) => ({ ...u, signedIn: true })),
    user,
    settings,
    signIn: () => setUser((u) => ({ ...u, signedIn: true })),
    signOut: () => setUser((u) => ({ ...u, signedIn: false })),
    updateUser: (patch) => setUser((u) => ({ ...u, ...patch })),
    updateSettings: (patch) => setSettings((s) => ({ ...s, ...patch })),
    resetAll: () => {
      setSettings(defaultSettings)
      setUser(defaultUser)
    },
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider')
  }
  return ctx
}
