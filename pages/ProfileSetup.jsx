import { useState } from 'react'
import AppShell from '@/components/AppShell'
import FeatureCard from '@/components/FeatureCard'
import { useAuth } from '@/lib/AuthContext'

export default function ProfileSetup({ onComplete }) {
  const { user, updateUser } = useAuth()
  const [name, setName] = useState(user.child_name || '')
  const [ageGroup, setAgeGroup] = useState(user.age_group || '5-7')

  function save() {
    updateUser({ child_name: name, age_group: ageGroup, profile_setup: true })
    onComplete?.()
  }

  return (
    <AppShell title="Profile Setup" subtitle="Finish setup before entering the app.">
      <FeatureCard title="Child details">
        <div className="space-y-4">
          <input className="w-full rounded-2xl border bg-muted p-4 font-bold" value={name} onChange={(e) => setName(e.target.value)} placeholder="Child name" />
          <select className="w-full rounded-2xl border bg-muted p-4 font-bold" value={ageGroup} onChange={(e) => setAgeGroup(e.target.value)}>
            <option value="3-4">Age 3-4</option>
            <option value="5-7">Age 5-7</option>
            <option value="8-10">Age 8-10</option>
          </select>
          <button onClick={save} className="app-button bg-primary text-primary-foreground">Complete profile</button>
        </div>
      </FeatureCard>
    </AppShell>
  )
}
