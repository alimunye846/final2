export default function FeatureCard({ title, children, action }) {
  return (
    <div className="app-card p-5">
      <div className="flex items-start justify-between gap-4 mb-3">
        <h3 className="text-lg font-black">{title}</h3>
        {action}
      </div>
      {children}
    </div>
  )
}
