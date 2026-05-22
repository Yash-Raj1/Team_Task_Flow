import { useState } from 'react'
import { useAI } from '../hooks/useAI'
import AIResult from './ui/AIResult'

export default function MemberAISummary({ member, memberTasks = [] }) {
  const [open, setOpen] = useState(false)
  const { result, loading, error, run, clear } = useAI()

  const totalTasks = memberTasks.length
  const doneTasks = memberTasks.filter((t) => t.status === 'DONE').length
  const inProgressTasks = memberTasks.filter(
    (t) => t.status === 'IN_PROGRESS'
  ).length
  const overdueTasks = memberTasks.filter(
    (t) => t.due_date && new Date(t.due_date) < new Date() && t.status !== 'DONE'
  )

  function generateSummary() {
    const inProgressList =
      memberTasks
        .filter((t) => t.status === 'IN_PROGRESS')
        .map((t) => t.title)
        .join(', ') || 'none'

    const overdueList = overdueTasks.map((t) => t.title).join(', ') || 'none'

    run(
      `Plain text only. 2-3 sentences. No markdown, no bullet points.

Team member: ${member.name}
Total assigned tasks: ${totalTasks}
Completed: ${doneTasks}
In progress: ${inProgressTasks}
Overdue: ${overdueTasks.length}
Currently working on: ${inProgressList}
Overdue items: ${overdueList}

Write a brief, factual performance summary.
Mention workload, completion rate, and any overdue items. Be neutral and professional.`
    )
  }

  return (
    <div className="rounded-lg border border-white/10 bg-white/5 p-4">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-500/20 text-sm font-bold text-indigo-300">
            {member.name?.charAt(0).toUpperCase() || '?'}
          </div>
          <div>
            <p className="text-sm font-medium text-white">{member.name}</p>
            <p className="text-xs text-white/40">{member.email}</p>
          </div>
        </div>

        <div className="flex items-center gap-4 text-center">
          <div>
            <p className="text-sm font-semibold text-white">{totalTasks}</p>
            <p className="text-[10px] text-white/40">Total</p>
          </div>
          <div>
            <p className="text-sm font-semibold text-blue-400">{inProgressTasks}</p>
            <p className="text-[10px] text-white/40">Active</p>
          </div>
          <div>
            <p className="text-sm font-semibold text-green-400">{doneTasks}</p>
            <p className="text-[10px] text-white/40">Done</p>
          </div>
          {overdueTasks.length > 0 && (
            <div>
              <p className="text-sm font-semibold text-red-400">
                {overdueTasks.length}
              </p>
              <p className="text-[10px] text-white/40">Overdue</p>
            </div>
          )}
        </div>

        <button
          onClick={() => {
            setOpen((o) => !o)
            if (!open && !result) generateSummary()
          }}
          className="rounded-lg border border-indigo-500/30 bg-indigo-500/10 px-3 py-1.5 text-xs font-medium text-indigo-400 transition-colors hover:bg-indigo-500/20"
        >
          {open ? 'Hide' : 'AI Summary'}
        </button>
      </div>

      {totalTasks > 0 && (
        <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-indigo-500 transition-all duration-500"
            style={{ width: `${Math.round((doneTasks / totalTasks) * 100)}%` }}
          />
        </div>
      )}

      {open && (
        <div className="mt-3">
          <AIResult
            loading={loading}
            result={result}
            error={error}
            label={`${member.name}'s Performance`}
          />
          {result && (
            <button
              onClick={() => {
                clear()
                generateSummary()
              }}
              className="mt-2 text-xs text-white/30 transition-colors hover:text-white/60"
            >
              Regenerate
            </button>
          )}
        </div>
      )}
    </div>
  )
}
