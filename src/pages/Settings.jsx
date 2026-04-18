import AppShell from '@/components/AppShell'
import FeatureCard from '@/components/FeatureCard'
import VoicePicker from '@/components/VoicePicker'
import { useAuth } from '@/lib/AuthContext'

export default function Settings() {
  const { settings, updateSettings, resetAll, signOut } = useAuth()

  return (
    <AppShell title="Settings" subtitle="Customize voice, theme, and safety options.">
      <div className="grid gap-4 lg:grid-cols-2">
        <FeatureCard title="Appearance">
          <label className="flex items-center justify-between rounded-2xl border p-4">
            <span className="font-extrabold">Dark mode</span>
            <input type="checkbox" checked={settings.darkMode} onChange={(e) => updateSettings({ darkMode: e.target.checked })} />
          </label>
        </FeatureCard>

        <FeatureCard title="Voice">
          <div className="space-y-4">
            <div>
              <label className="block font-extrabold mb-2">Voice</label>
              <VoicePicker />
            </div>
            <div>
              <label className="block font-extrabold mb-2">Speech rate: {settings.speechRate.toFixed(1)}</label>
              <input className="w-full" type="range" min="0.5" max="1.5" step="0.1" value={settings.speechRate} onChange={(e) => updateSettings({ speechRate: Number(e.target.value) })} />
            </div>
            <div>
              <label className="block font-extrabold mb-2">Pitch: {settings.speechPitch.toFixed(1)}</label>
              <input className="w-full" type="range" min="0.5" max="1.5" step="0.1" value={settings.speechPitch} onChange={(e) => updateSettings({ speechPitch: Number(e.target.value) })} />
            </div>
          </div>
        </FeatureCard>

        <FeatureCard title="Access">
          <div className="space-y-3">
            <label className="flex items-center justify-between rounded-2xl border p-4">
              <span className="font-extrabold">Require sign-in</span>
              <input type="checkbox" checked={settings.requireLogin} onChange={(e) => updateSettings({ requireLogin: e.target.checked })} />
            </label>
            <label className="flex items-center justify-between rounded-2xl border p-4">
              <span className="font-extrabold">Parent lock label</span>
              <input type="checkbox" checked={settings.parentLock} onChange={(e) => updateSettings({ parentLock: e.target.checked })} />
            </label>
          </div>
        </FeatureCard>

        <FeatureCard title="Actions">
          <div className="flex flex-wrap gap-3">
            <button className="app-button bg-secondary text-secondary-foreground" onClick={resetAll}>Reset app data</button>
            <button className="app-button bg-muted" onClick={signOut}>Sign out</button>
          </div>
        </FeatureCard>
      </div>
    </AppShell>
  )
}
