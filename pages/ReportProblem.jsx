import { useState } from 'react'
import AppShell from '@/components/AppShell'
import FeatureCard from '@/components/FeatureCard'
import { useAuth } from '@/lib/AuthContext'

export default function ReportProblem() {
  const { addReport, reports } = useAuth()
  const [type, setType] = useState('Bug')
  const [page, setPage] = useState('Talk')
  const [details, setDetails] = useState('')
  const [contact, setContact] = useState('')
  const [fileName, setFileName] = useState('')
  const [saved, setSaved] = useState(false)

  function submit(e) {
    e.preventDefault()
    addReport({ type, page, details, contact, attachment: fileName })
    setType('Bug'); setPage('Talk'); setDetails(''); setContact(''); setFileName('')
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <AppShell title="Help & Report Problem" subtitle="Describe the issue and save a report.">
      <div className="grid gap-4 lg:grid-cols-[1.1fr,0.9fr]">
        <FeatureCard title="New report" action={saved ? <span className="pill">Saved</span> : null}>
          <form className="space-y-4" onSubmit={submit}>
            <div>
              <label className="block font-extrabold mb-2">Issue type</label>
              <select className="w-full rounded-2xl border bg-muted p-4 font-bold" value={type} onChange={(e) => setType(e.target.value)}>
                <option>Bug</option><option>Voice issue</option><option>AAC card issue</option><option>Video issue</option><option>Feature request</option>
              </select>
            </div>
            <div>
              <label className="block font-extrabold mb-2">Page</label>
              <select className="w-full rounded-2xl border bg-muted p-4 font-bold" value={page} onChange={(e) => setPage(e.target.value)}>
                <option>Talk</option><option>AAC</option><option>Help</option><option>Numbers</option><option>Games</option><option>Photos</option><option>Karaoke</option><option>Videos</option><option>Settings</option>
              </select>
            </div>
            <div>
              <label className="block font-extrabold mb-2">What happened?</label>
              <textarea className="w-full min-h-[160px] rounded-2xl border bg-muted p-4 font-bold" value={details} onChange={(e) => setDetails(e.target.value)} placeholder="Describe the issue..." required />
            </div>
            <div>
              <label className="block font-extrabold mb-2">Contact (optional)</label>
              <input className="w-full rounded-2xl border bg-muted p-4 font-bold" value={contact} onChange={(e) => setContact(e.target.value)} placeholder="Email or name" />
            </div>
            <div>
              <label className="block font-extrabold mb-2">Screenshot or file name (optional)</label>
              <input className="w-full rounded-2xl border bg-muted p-4 font-bold" value={fileName} onChange={(e) => setFileName(e.target.value)} placeholder="example.png" />
            </div>
            <button className="app-button bg-primary text-primary-foreground" type="submit">Save report</button>
          </form>
        </FeatureCard>

        <FeatureCard title="Recent reports" action={<span className="pill">{reports.length}</span>}>
          <div className="space-y-3">
            {reports.length === 0 ? <p className="text-muted-foreground font-bold">No reports saved yet.</p> : reports.map((report) => (
              <div key={report.id} className="rounded-2xl border bg-muted p-3">
                <div className="flex justify-between gap-3">
                  <div className="font-black">{report.type}</div>
                  <div className="text-xs font-extrabold text-muted-foreground">{new Date(report.createdAt).toLocaleString()}</div>
                </div>
                <div className="text-sm font-bold mt-1">{report.page}</div>
                <div className="mt-2 font-bold">{report.details}</div>
              </div>
            ))}
          </div>
        </FeatureCard>
      </div>
    </AppShell>
  )
}
