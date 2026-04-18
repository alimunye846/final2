import AppShell from '@/components/AppShell'
import FeatureCard from '@/components/FeatureCard'
import VoicePicker from '@/components/VoicePicker'
import { useAuth } from '@/lib/AuthContext'

export default function Settings() {
  const { settings, updateSettings, resetAll } = useAuth()
  return (
    <AppShell title="Settings" subtitle="Customize voice and appearance.">
      <div className="grid gap-4 lg:grid-cols-2">
        <FeatureCard title="Appearance">
          <label className="flex items-center justify-between rounded-2xl border p-4">
            <span className="font-extrabold">Dark mode</span>
            <input type="checkbox" checked={settings.darkMode} onChange={(e) => updateSettings({ darkMode: e.target.checked })} />
          </label>
        </FeatureCard>
        <FeatureCard title="Voice">
          <div className="space-y-4">
            <VoicePicker />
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
        <FeatureCard title="Reset">
          <button className="app-button bg-secondary text-secondary-foreground" onClick={resetAll}>Reset app data</button>
        </FeatureCard>
      </div>
    </AppShell>
  )
}
