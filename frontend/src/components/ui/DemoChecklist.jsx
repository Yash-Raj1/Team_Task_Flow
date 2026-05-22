const steps = [
  'Login with demo admin using the quick-fill button on Sign In.',
  'Open the project "DEMO - AI Launch Sprint".',
  'Show Write with AI in task creation, then Smart Task Splitter.',
  'Open AI Assist panel and generate Progress, Blockers, and Next Steps.',
  'Go to Dashboard and generate the Daily Briefing.',
  'Open Project Settings and show Member AI summaries + role controls.',
]

export default function DemoChecklist() {
  return (
    <div className="rounded-xl border border-indigo-500/20 bg-indigo-500/10 p-5">
      <p className="text-sm font-semibold text-indigo-300">Demo Script Helper</p>
      <p className="mt-1 text-xs text-white/50">
        Suggested recording flow and ready demo accounts
      </p>

      <div className="mt-3 grid gap-3 md:grid-cols-2">
        <div className="rounded-lg border border-white/10 bg-black/20 p-3">
          <p className="text-xs font-medium text-white/80">Admin</p>
          <p className="mt-1 text-xs text-white/60">demo.admin@taskflow.local</p>
          <p className="text-xs text-white/60">Password: Demo@123456</p>
        </div>
        <div className="rounded-lg border border-white/10 bg-black/20 p-3">
          <p className="text-xs font-medium text-white/80">Member</p>
          <p className="mt-1 text-xs text-white/60">demo.member@taskflow.local</p>
          <p className="text-xs text-white/60">Password: Demo@123456</p>
        </div>
      </div>

      <div className="mt-4 space-y-2">
        {steps.map((step, index) => (
          <div key={step} className="flex items-start gap-2 text-xs text-white/75">
            <span className="mt-0.5 inline-flex h-4 w-4 items-center justify-center rounded-full bg-indigo-500/30 text-[10px]">
              {index + 1}
            </span>
            <span>{step}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
