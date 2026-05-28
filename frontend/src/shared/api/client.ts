import type {
  BlockerItem,
  DailyNote,
  DashboardOverview,
  Factory,
  Milestone,
  Project,
  ProjectOverview,
  ReportBundle,
  ReportItem,
  RiskItem,
  TaskItem,
} from './types'

const API_BASE = import.meta.env.VITE_API_BASE_URL ?? 'http://127.0.0.1:8000'

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers ?? {}),
    },
    ...init,
  })

  if (!response.ok) {
    const payload = await response.json().catch(() => null)
    const message = payload?.detail?.message ?? payload?.detail ?? 'Falha na requisicao'
    throw new Error(message)
  }

  return response.json() as Promise<T>
}

export const api = {
  health: () => request<{ status: string }>('/api/health'),
  listFactories: () => request<Factory[]>('/api/factories'),
  createFactory: (payload: Partial<Factory>) => request<Factory>('/api/factories', { method: 'POST', body: JSON.stringify(payload) }),
  updateFactory: (id: number, payload: Partial<Factory>) => request<Factory>(`/api/factories/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  listProjects: (params = new URLSearchParams()) => request<Project[]>(`/api/projects${params.toString() ? `?${params.toString()}` : ''}`),
  createProject: (payload: Partial<Project>) => request<Project>('/api/projects', { method: 'POST', body: JSON.stringify(payload) }),
  updateProject: (id: number, payload: Partial<Project>) => request<Project>(`/api/projects/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  getProjectOverview: (projectId: number) => request<ProjectOverview>(`/api/projects/${projectId}/overview`),
  createTask: (projectId: number, payload: Partial<TaskItem>) => request<TaskItem>(`/api/projects/${projectId}/tasks`, { method: 'POST', body: JSON.stringify(payload) }),
  updateTask: (id: number, payload: Partial<TaskItem>) => request<TaskItem>(`/api/tasks/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  createMilestone: (projectId: number, payload: Partial<Milestone>) => request<Milestone>(`/api/projects/${projectId}/milestones`, { method: 'POST', body: JSON.stringify(payload) }),
  updateMilestone: (id: number, payload: Partial<Milestone>) => request<Milestone>(`/api/milestones/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  createRisk: (projectId: number, payload: Partial<RiskItem>) => request<RiskItem>(`/api/projects/${projectId}/risks`, { method: 'POST', body: JSON.stringify(payload) }),
  updateRisk: (id: number, payload: Partial<RiskItem>) => request<RiskItem>(`/api/risks/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  createBlocker: (projectId: number, payload: Partial<BlockerItem>) => request<BlockerItem>(`/api/projects/${projectId}/blockers`, { method: 'POST', body: JSON.stringify(payload) }),
  updateBlocker: (id: number, payload: Partial<BlockerItem>) => request<BlockerItem>(`/api/blockers/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  createDailyNote: (projectId: number, payload: Partial<DailyNote>) => request<DailyNote>(`/api/projects/${projectId}/daily-notes`, { method: 'POST', body: JSON.stringify(payload) }),
  dashboardOverview: () => request<DashboardOverview>('/api/dashboard/overview'),
  projectReport: (projectId: number) => request<ReportItem>(`/api/reports/projects/${projectId}`),
  portfolioReport: (projectIds: number[]) => request<ReportBundle>('/api/reports/portfolio', { method: 'POST', body: JSON.stringify({ projectIds }) }),
  teamsTodos: (projectIds: number[]) => request<{ text: string }>('/api/teams-todos', { method: 'POST', body: JSON.stringify({ projectIds }) }),
}
