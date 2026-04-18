export default function UserNotRegisteredError() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="max-w-md app-card p-8 text-center">
        <h2 className="text-2xl font-black mb-2">User not registered</h2>
        <p className="text-muted-foreground font-bold">This profile needs to be enabled before it can continue.</p>
      </div>
    </div>
  )
}
