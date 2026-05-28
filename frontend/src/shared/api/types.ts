export type HealthStatus = 'verde' | 'amarelo' | 'vermelho'

export interface Factory {
  id: number
  name: string
  businessArea: string | null
  description: string | null
  createdAt: string
  updatedAt: string
}

export interface Project {
  id: number
  factoryId: number
  name: string
  sponsor: string | null
  internalClient: string | null
  team: string | null
  projectType: string
  priority: string
  status: string
  macroDeadline: string | null
  generalNotes: string | null
  archived: boolean
  createdAt: string
  updatedAt: string
  health: HealthStatus | null
  isStale: boolean
  nextMilestoneDate: string | null
  nextMilestoneName: string | null
  factoryName: string | null
}

export interface TaskItem {
  id: number
  projectId: number
  title: string
  description: string | null
  responsible: string | null
  targetDate: string | null
  status: string
  priority: string
  completedAt: string | null
  createdAt: string
  updatedAt: string
}

export interface Milestone {
  id: number
  projectId: number
  name: string
  dueDate: string | null
  status: string
  createdAt: string
  updatedAt: string
}

export interface RiskItem {
  id: number
  projectId: number
  title: string
  description: string | null
  status: string
  impact: string | null
  createdAt: string
  updatedAt: string
}

export interface BlockerItem {
  id: number
  projectId: number
  title: string
  description: string | null
  status: string
  severity: string | null
  createdAt: string
  updatedAt: string
}

export interface DailyNote {
  id: number
  projectId: number
  noteDate: string
  content: string
  createdAt: string
  updatedAt: string
}

export interface ProjectOverview {
  project: Project
  tasks: TaskItem[]
  milestones: Milestone[]
  risks: RiskItem[]
  blockers: BlockerItem[]
  dailyNotes: DailyNote[]
  recentActivities: string[]
}

export interface DashboardOverview {
  pendingTasks: TaskItem[]
  activeRisks: RiskItem[]
  portfolio: Project[]
}

export interface ReportItem {
  projectId: number
  projectName: string
  factoryName: string | null
  status: string
  health: HealthStatus
  latestActivities: string[]
  risks: string[]
  blockers: string[]
  nextMilestoneName: string | null
  nextMilestoneDate: string | null
  generalNotes: string | null
}

export interface ReportBundle {
  reports: ReportItem[]
}
