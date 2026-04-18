import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { readJSON, writeJSON } from '@/lib/storage'

const AuthContext = createContext(null)
const SETTINGS_KEY = 'speakbud-settings'
const USER_KEY = 'speakbud-user'
const REPORTS_KEY = 'speakbud-reports'
const AAC_FAV_KEY = 'speakbud-aac-favorites'

const defaultSettings = {
  darkMode: false,
  speechRate: 1,
  speechPitch: 1,
  voiceName: '',
}

const defaultUser = {
  signedIn: true,
  child_name: 'Buddy',
  age_group: '5-7',
  profile_setup: true,
}

export function AuthProvider({ children }) {
  const [settings, setSettings] = useState(() => readJSON(SETTINGS_KEY, defaultSettings))
  const [user, setUser] = useState(() => readJSON(USER_KEY, defaultUser))
  const [reports, setReports] = useState(() => readJSON(REPORTS_KEY, []))
  const [aacFavorites, setAacFavorites] = useState(() => readJSON(AAC_FAV_KEY, []))
  const [isLoadingAuth, setIsLoadingAuth] = useState(true)
  const [isLoadingPublicSettings, setIsLoadingPublicSettings] = useState(true)

  useEffect(() => {
    const id = setTimeout(() => {
      setIsLoadingAuth(false)
      setIsLoadingPublicSettings(false)
    }, 250)
    return () => clearTimeout(id)
  }, [])

  useEffect(() => {
    writeJSON(SETTINGS_KEY, settings)
    document.documentElement.classList.toggle('dark', !!settings.darkMode)
  }, [settings])

  useEffect(() => { writeJSON(USER_KEY, user) }, [user])
  useEffect(() => { writeJSON(REPORTS_KEY, reports) }, [reports])
  useEffect(() => { writeJSON(AAC_FAV_KEY, aacFavorites) }, [aacFavorites])

  const value = useMemo(() => ({
    isLoadingAuth,
    isLoadingPublicSettings,
    authError: null,
    user,
    settings,
    reports,
    aacFavorites,
    updateUser: (patch) => setUser((u) => ({ ...u, ...patch })),
    updateSettings: (patch) => setSettings((s) => ({ ...s, ...patch })),
    addReport: (report) => setReports((r) => [{ id: crypto.randomUUID(), createdAt: new Date().toISOString(), ...report }, ...r]),
    toggleFavoriteCard: (cardId) => setAacFavorites((f) => f.includes(cardId) ? f.filter((x) => x !== cardId) : [...f, cardId]),
    resetAll: () => {
      setSettings(defaultSettings)
      setUser(defaultUser)
      setReports([])
      setAacFavorites([])
    },
  }), [isLoadingAuth, isLoadingPublicSettings, user, settings, reports, aacFavorites])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
