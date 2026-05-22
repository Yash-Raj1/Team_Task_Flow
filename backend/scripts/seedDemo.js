import 'dotenv/config'
import bcrypt from 'bcryptjs'
import { createClient } from '@supabase/supabase-js'
import ws from 'ws'

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY,
  {
    realtime: {
      transport: ws,
    },
  }
)

const DEMO_PASSWORD = 'Demo@123456'
const DEMO_PROJECT_NAMES = ['DEMO - AI Launch Sprint', 'DEMO - Mobile App Revamp']

async function upsertDemoUsers() {
  const password = await bcrypt.hash(DEMO_PASSWORD, 10)
  const demoUsers = [
    {
      name: 'Aarav Admin',
      email: 'demo.admin@taskflow.local',
      password,
      role: 'ADMIN',
    },
    {
      name: 'Meera Member',
      email: 'demo.member@taskflow.local',
      password,
      role: 'MEMBER',
    },
    {
      name: 'Rohan Member',
      email: 'demo.member2@taskflow.local',
      password,
      role: 'MEMBER',
    },
  ]

  const { error: upsertError } = await supabase
    .from('users')
    .upsert(demoUsers, { onConflict: 'email' })

  if (upsertError) throw upsertError

  const { data: users, error: usersError } = await supabase
    .from('users')
    .select('id, name, email, role')
    .in(
      'email',
      demoUsers.map((u) => u.email)
    )

  if (usersError) throw usersError
  return users
}

async function removeOldDemoProjects(ownerId) {
  const { data: oldProjects, error: findError } = await supabase
    .from('projects')
    .select('id, name')
    .eq('owner_id', ownerId)
    .in('name', DEMO_PROJECT_NAMES)

  if (findError) throw findError
  if (!oldProjects?.length) return

  const { error: deleteError } = await supabase
    .from('projects')
    .delete()
    .in(
      'id',
      oldProjects.map((p) => p.id)
    )

  if (deleteError) throw deleteError
}

function daysFromNow(days) {
  const date = new Date()
  date.setDate(date.getDate() + days)
  return date.toISOString()
}

async function seedProjectsAndTasks(users) {
  const admin = users.find((u) => u.email === 'demo.admin@taskflow.local')
  const member1 = users.find((u) => u.email === 'demo.member@taskflow.local')
  const member2 = users.find((u) => u.email === 'demo.member2@taskflow.local')

  await removeOldDemoProjects(admin.id)

  const projectsPayload = [
    {
      name: 'DEMO - AI Launch Sprint',
      description: 'Demo project for showing AI suggestions, blockers, and sprint flow.',
      owner_id: admin.id,
    },
    {
      name: 'DEMO - Mobile App Revamp',
      description: 'Demo project for multi-member collaboration and progress tracking.',
      owner_id: admin.id,
    },
  ]

  const { data: projects, error: projectsError } = await supabase
    .from('projects')
    .insert(projectsPayload)
    .select('id, name')

  if (projectsError) throw projectsError

  const membershipRows = []
  for (const project of projects) {
    membershipRows.push(
      { project_id: project.id, user_id: admin.id, role: 'ADMIN' },
      { project_id: project.id, user_id: member1.id, role: 'MEMBER' },
      { project_id: project.id, user_id: member2.id, role: 'MEMBER' }
    )
  }

  const { error: membershipError } = await supabase
    .from('project_members')
    .insert(membershipRows)

  if (membershipError) throw membershipError

  const aiProject = projects.find((p) => p.name === 'DEMO - AI Launch Sprint')
  const mobileProject = projects.find((p) => p.name === 'DEMO - Mobile App Revamp')

  const tasksPayload = [
    {
      title: 'Set up Gemini API environment key',
      description: 'Configure and verify Gemini key in frontend env for AI features.',
      status: 'DONE',
      priority: 'HIGH',
      due_date: daysFromNow(-2),
      project_id: aiProject.id,
      assigned_to_id: admin.id,
      created_by_id: admin.id,
    },
    {
      title: 'Design AI Daily Briefing card',
      description: 'Create responsive card with loading, error, and regenerate actions.',
      status: 'IN_PROGRESS',
      priority: 'MEDIUM',
      due_date: daysFromNow(1),
      project_id: aiProject.id,
      assigned_to_id: member1.id,
      created_by_id: admin.id,
    },
    {
      title: 'Wire Smart Task Splitter JSON parser',
      description: 'Parse AI JSON output and support add-one/add-all task actions.',
      status: 'TODO',
      priority: 'HIGH',
      due_date: daysFromNow(3),
      project_id: aiProject.id,
      assigned_to_id: member2.id,
      created_by_id: admin.id,
    },
    {
      title: 'Fix onboarding tooltip copy',
      description: 'Update empty-state text and first-login tooltip messaging.',
      status: 'TODO',
      priority: 'LOW',
      due_date: daysFromNow(4),
      project_id: aiProject.id,
      assigned_to_id: member1.id,
      created_by_id: admin.id,
    },
    {
      title: 'Refactor login animation timing',
      description: 'Smooth keyframe timing for reduced motion and mobile devices.',
      status: 'IN_PROGRESS',
      priority: 'MEDIUM',
      due_date: daysFromNow(-1),
      project_id: mobileProject.id,
      assigned_to_id: member2.id,
      created_by_id: admin.id,
    },
    {
      title: 'Prepare release notes for v1 demo',
      description: 'Write concise release notes and testing checklist for stakeholders.',
      status: 'TODO',
      priority: 'HIGH',
      due_date: daysFromNow(2),
      project_id: mobileProject.id,
      assigned_to_id: admin.id,
      created_by_id: admin.id,
    },
    {
      title: 'Add profile avatar fallback polish',
      description: 'Ensure initials are visible in dark mode across all pages.',
      status: 'DONE',
      priority: 'LOW',
      due_date: daysFromNow(-5),
      project_id: mobileProject.id,
      assigned_to_id: member1.id,
      created_by_id: admin.id,
    },
  ]

  const { error: tasksError } = await supabase.from('tasks').insert(tasksPayload)
  if (tasksError) throw tasksError

  return { projects, totalTasks: tasksPayload.length }
}

async function main() {
  if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
    throw new Error('SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY must be set in backend/.env')
  }

  const users = await upsertDemoUsers()
  const { projects, totalTasks } = await seedProjectsAndTasks(users)

  console.log('Demo seed completed successfully.')
  console.log(`Users: ${users.length}`)
  console.log(`Projects: ${projects.length}`)
  console.log(`Tasks: ${totalTasks}`)
  console.log('Demo credentials:')
  console.log('Admin  -> demo.admin@taskflow.local / Demo@123456')
  console.log('Member -> demo.member@taskflow.local / Demo@123456')
}

main().catch((err) => {
  console.error('Demo seed failed:', err.message)
  process.exit(1)
})
