import AppShell from '@/components/AppShell'
import FeatureCard from '@/components/FeatureCard'
import { useAuth } from '@/lib/AuthContext'

export default function Profile() {
  const { user, updateUser } = useAuth()
  return (
    <AppShell title="Account" subtitle="Profile details.">
      <div className="grid gap-4 lg:grid-cols-2">
        <FeatureCard title="Profile">
          <div className="space-y-3">
            <input className="w-full rounded-2xl border bg-muted p-4 font-bold" value={user.child_name || ''} onChange={(e) => updateUser({ child_name: e.target.value })} placeholder="Child name" />
            <select className="w-full rounded-2xl border bg-muted p-4 font-bold" value={user.age_group || ''} onChange={(e) => updateUser({ age_group: e.target.value })}>
              <option value="3-4">Age 3-4</option>
              <option value="5-7">Age 5-7</option>
              <option value="8-10">Age 8-10</option>
            </select>
          </div>
        </FeatureCard>
        <FeatureCard title="Summary">
          <div className="space-y-2 font-bold">
            <div>Name: {user.child_name}</div>
            <div>Age group: {user.age_group}</div>
          </div>
        </FeatureCard>
      </div>
    </AppShell>
  )
}
