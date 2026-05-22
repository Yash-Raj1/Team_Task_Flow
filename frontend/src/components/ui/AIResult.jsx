export default function AIResult({
  loading,
  result,
  error,
  label = 'AI Suggestion',
}) {
  if (!loading && !result && !error) return null

  return (
    <div className="mt-3 rounded-lg border border-white/10 bg-white/5 p-4">
      <p className="mb-2 flex items-center gap-1.5 text-xs font-medium uppercase tracking-widest text-indigo-400">
        <span>AI</span>
        <span>{label}</span>
        <span className="ml-auto text-[10px] text-white/30">Powered by Gemini</span>
      </p>

      {loading && (
        <div className="space-y-2">
          <div className="h-3 w-full animate-pulse rounded bg-white/10" />
          <div className="h-3 w-4/5 animate-pulse rounded bg-white/10" />
          <div className="h-3 w-3/5 animate-pulse rounded bg-white/10" />
        </div>
      )}

      {!loading && error && <p className="text-sm text-red-400">{error}</p>}

      {!loading && result && (
        <p className="whitespace-pre-wrap text-sm leading-relaxed text-white/80">
          {result}
        </p>
      )}
    </div>
  )
}
