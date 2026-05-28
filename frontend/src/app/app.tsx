import type { FormEvent, ReactNode } from 'react'
import { useEffect, useMemo, useState } from 'react'
import { Link, NavLink, Route, Routes, useNavigate, useParams } from 'react-router-dom'

import { api } from '../shared/api/client'
import type {
  BlockerItem,
  DashboardOverview,
  DailyNote,
  Factory,
  Milestone,
  Project,
  ProjectOverview,
  ReportBundle,
  RiskItem,
  TaskItem,
} from '../shared/api/types'

const milestoneNames = ['Mapeamento', 'Solucao', 'SP0', 'Desenvolvimento', 'Testes', 'Homologacao', 'Rollout']

type ShellProps = {
  factories: Factory[]
  projects: Project[]
  selectedReportIds: number[]
  onRefreshData: () => Promise<void>
  onToggleReportProject: (projectId: number) => void
  onReplaceReportSelection: (projectIds: number[]) => void
}

type SimpleField = {
  name: string
  label: string
  type?: 'text' | 'date' | 'textarea' | 'select'
  options?: string[]
  required?: boolean
}

function metaText(...parts: Array<string | null | undefined>) {
  return parts.filter(Boolean).join(' | ')
}

function useAsyncAction<T extends unknown[]>(action: (...args: T) => Promise<void>) {
  const [pending, setPending] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const run = async (...args: T) => {
    setPending(true)
    setError(null)
    try {
      await action(...args)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Falha inesperada')
    } finally {
      setPending(false)
    }
  }

  return { pending, error, run, clearError: () => setError(null) }
}

function Shell({ factories, projects, selectedReportIds, onRefreshData, onToggleReportProject, onReplaceReportSelection }: ShellProps) {
  return (
    <div className="shell">
      <aside className="sidebar">
        <div>
          <p className="eyebrow">Cockpit pessoal</p>
          <h1>Status Report</h1>
          <p className="muted">Portfolio, operacao e report executivo em um unico lugar.</p>
        </div>
        <nav className="nav">
          <NavLink to="/">Dashboard</NavLink>
          <NavLink to="/factories">Fabricas</NavLink>
          <NavLink to="/projects">Projetos</NavLink>
          <NavLink to="/reports">Reports</NavLink>
        </nav>
        <div className="selection-box">
          <strong>Selecao para report</strong>
          <p>{selectedReportIds.length} projeto(s) selecionado(s)</p>
          <button type="button" className="secondary-button" onClick={() => onReplaceReportSelection([])}>
            Limpar selecao
          </button>
        </div>
      </aside>
      <main className="content">
        <header className="topbar">
          <div>
            <p className="eyebrow">Execucao local</p>
            <strong>Ambiente pronto em Edge, sem dependencias administrativas</strong>
          </div>
          <button type="button" className="secondary-button" onClick={() => void onRefreshData()}>
            Atualizar dados
          </button>
        </header>
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/factories" element={<FactoriesPage factories={factories} onRefresh={onRefreshData} />} />
          <Route
            path="/projects"
            element={
              <ProjectsPage
                factories={factories}
                projects={projects}
                selectedReportIds={selectedReportIds}
                onRefresh={onRefreshData}
                onToggleReportProject={onToggleReportProject}
              />
            }
          />
          <Route path="/projects/:projectId" element={<ProjectDetailPage />} />
          <Route
            path="/reports"
            element={<ReportsPage projects={projects} selectedReportIds={selectedReportIds} onReplaceSelection={onReplaceReportSelection} />}
          />
        </Routes>
      </main>
    </div>
  )
}

function DashboardPage() {
  const [data, setData] = useState<DashboardOverview | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    void api.dashboardOverview().then(setData).catch((err: Error) => setError(err.message))
  }, [])

  if (error) return <StateMessage title="Falha ao carregar dashboard" description={error} />
  if (!data) return <StateMessage title="Carregando dashboard" description="Montando pendencias e riscos do portfolio..." />

  return (
    <section className="stack-lg">
      <div className="hero-card">
        <div>
          <p className="eyebrow">Cockpit inicial</p>
          <h2>Pendencias e riscos ativos</h2>
          <p className="muted">A leitura inicial do portfolio foi desenhada para responder rapidamente o que precisa de acao hoje.</p>
        </div>
        <div className="metric-grid compact-grid">
          <MetricCard label="Pendencias" value={String(data.pendingTasks.length)} tone="neutral" />
          <MetricCard label="Riscos ativos" value={String(data.activeRisks.length)} tone="warn" />
          <MetricCard label="Sem atualizacao" value={String(data.portfolio.filter((project) => project.isStale).length)} tone="danger" />
        </div>
      </div>
      <div className="two-columns">
        <Card title="To-dos pendentes" subtitle="Lista operacional consolidada">
          <ul className="list-clean">
            {data.pendingTasks.map((task) => (
              <li key={task.id} className="list-row">
                <div>
                  <strong>{task.title}</strong>
                  <p>{metaText(task.responsible || 'Sem responsavel', task.targetDate || 'Sem data')}</p>
                </div>
                <Badge tone={task.priority === 'Alta' ? 'danger' : 'neutral'}>{task.priority}</Badge>
              </li>
            ))}
            {!data.pendingTasks.length && <EmptyMessage text="Nenhuma pendencia aberta no momento." />}
          </ul>
        </Card>
        <Card title="Riscos ativos" subtitle="Radar gerencial do portfolio">
          <ul className="list-clean">
            {data.activeRisks.map((risk) => (
              <li key={risk.id} className="list-row">
                <div>
                  <strong>{risk.title}</strong>
                  <p>{risk.impact || 'Impacto nao informado'}</p>
                </div>
                <Badge tone="warn">{risk.status}</Badge>
              </li>
            ))}
            {!data.activeRisks.length && <EmptyMessage text="Nenhum risco ativo registrado." />}
          </ul>
        </Card>
      </div>
      <Card title="Portfolio resumido" subtitle="Saude, marcos e atualizacao recente">
        <div className="table-like">
          {data.portfolio.map((project) => (
            <Link key={project.id} className="portfolio-row" to={`/projects/${project.id}`}>
              <div>
                <strong>{project.name}</strong>
                <p>{metaText(project.factoryName || 'Sem fabrica', project.status)}</p>
              </div>
              <div>
                <p>Proximo marco</p>
                <strong>{project.nextMilestoneName || 'N/A'}</strong>
              </div>
              <div>
                <p>Data</p>
                <strong>{project.nextMilestoneDate || '--'}</strong>
              </div>
              <div className="inline-badges">
                {project.isStale && <Badge tone="danger">sem atualizacao</Badge>}
                <Badge tone={project.health ?? 'neutral'}>{project.health ?? 'sem status'}</Badge>
              </div>
            </Link>
          ))}
        </div>
      </Card>
    </section>
  )
}

function FactoriesPage({ factories, onRefresh }: { factories: Factory[]; onRefresh: () => Promise<void> }) {
  const [editingId, setEditingId] = useState<number | null>(null)
  const { pending, error, run } = useAsyncAction(async (payload: { id?: number; name: string; businessArea?: string; description?: string }) => {
    if (payload.id) {
      await api.updateFactory(payload.id, payload)
    } else {
      await api.createFactory(payload)
    }
    setEditingId(null)
    await onRefresh()
  })

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const idValue = form.get('id')?.toString() || ''
    void run({
      id: idValue ? Number(idValue) : undefined,
      name: form.get('name')?.toString() || '',
      businessArea: form.get('businessArea')?.toString() || '',
      description: form.get('description')?.toString() || '',
    })
    event.currentTarget.reset()
  }

  const editing = factories.find((factory) => factory.id === editingId) ?? null

  return (
    <section className="stack-lg">
      <Card title="Fabricas" subtitle="Estrutura base do portfolio">
        <form key={editing?.id ?? 'new-factory'} className="form-grid" onSubmit={onSubmit}>
          <input type="hidden" name="id" defaultValue={editing?.id ?? ''} />
          <label>
            Nome
            <input name="name" defaultValue={editing?.name ?? ''} placeholder="Fabrica B2B" required />
          </label>
          <label>
            Area de negocio
            <input name="businessArea" defaultValue={editing?.businessArea ?? ''} placeholder="B2B" />
          </label>
          <label className="full-span">
            Descricao
            <textarea name="description" defaultValue={editing?.description ?? ''} rows={3} placeholder="Contexto da fabrica" />
          </label>
          <div className="actions-row full-span">
            <button type="submit" disabled={pending}>{editing ? 'Salvar fabrica' : 'Criar fabrica'}</button>
            {editing && <button type="button" className="secondary-button" onClick={() => setEditingId(null)}>Cancelar edicao</button>}
          </div>
          {error && <p className="error-text full-span">{error}</p>}
        </form>
      </Card>
      <Card title="Fabricas cadastradas" subtitle="Edicao rapida da estrutura">
        <div className="table-like">
          {factories.map((factory) => (
            <div key={factory.id} className="portfolio-row static-row">
              <div>
                <strong>{factory.name}</strong>
                <p>{factory.businessArea || 'Sem area de negocio definida'}</p>
              </div>
              <p>{factory.description || 'Sem descricao'}</p>
              <button type="button" className="secondary-button" onClick={() => setEditingId(factory.id)}>Editar</button>
            </div>
          ))}
          {!factories.length && <EmptyMessage text="Nenhuma fabrica cadastrada ainda." />}
        </div>
      </Card>
    </section>
  )
}

function ProjectsPage({
  factories,
  projects,
  selectedReportIds,
  onRefresh,
  onToggleReportProject,
}: {
  factories: Factory[]
  projects: Project[]
  selectedReportIds: number[]
  onRefresh: () => Promise<void>
  onToggleReportProject: (projectId: number) => void
}) {
  const [editingId, setEditingId] = useState<number | null>(null)
  const [filters, setFilters] = useState({ factoryId: '', status: '', health: '' })
  const navigate = useNavigate()
  const { pending, error, run } = useAsyncAction(async (payload: Partial<Project>) => {
    if (payload.id) {
      await api.updateProject(payload.id, payload)
    } else {
      await api.createProject(payload)
    }
    setEditingId(null)
    await onRefresh()
  })

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      return (!filters.factoryId || String(project.factoryId) === filters.factoryId) &&
        (!filters.status || project.status === filters.status) &&
        (!filters.health || project.health === filters.health)
    })
  }, [projects, filters])

  const editing = projects.find((project) => project.id === editingId) ?? null

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const idValue = form.get('id')?.toString() || ''
    void run({
      id: idValue ? Number(idValue) : undefined,
      factoryId: Number(form.get('factoryId')),
      name: form.get('name')?.toString() || '',
      sponsor: form.get('sponsor')?.toString() || '',
      internalClient: form.get('internalClient')?.toString() || '',
      team: form.get('team')?.toString() || '',
      projectType: form.get('projectType')?.toString() || 'RPA',
      priority: form.get('priority')?.toString() || 'Media',
      status: form.get('status')?.toString() || 'Planejado',
      macroDeadline: form.get('macroDeadline')?.toString() || null,
      generalNotes: form.get('generalNotes')?.toString() || '',
      archived: form.get('archived') === 'on',
    })
    event.currentTarget.reset()
  }

  return (
    <section className="stack-lg">
      <Card title="Portfolio de projetos" subtitle="Filtros, navegacao e selecao para report">
        <div className="filters-row">
          <select value={filters.factoryId} onChange={(event) => setFilters((current) => ({ ...current, factoryId: event.target.value }))}>
            <option value="">Todas as fabricas</option>
            {factories.map((factory) => <option key={factory.id} value={factory.id}>{factory.name}</option>)}
          </select>
          <select value={filters.status} onChange={(event) => setFilters((current) => ({ ...current, status: event.target.value }))}>
            <option value="">Todos os status</option>
            <option value="Planejado">Planejado</option>
            <option value="Em andamento">Em andamento</option>
            <option value="Em risco">Em risco</option>
            <option value="Concluido">Concluido</option>
          </select>
          <select value={filters.health} onChange={(event) => setFilters((current) => ({ ...current, health: event.target.value }))}>
            <option value="">Todas as saudes</option>
            <option value="verde">Verde</option>
            <option value="amarelo">Amarelo</option>
            <option value="vermelho">Vermelho</option>
          </select>
        </div>
        <div className="table-like">
          {filteredProjects.map((project) => (
            <div key={project.id} className="portfolio-row static-row selectable-row">
              <label className="selection-toggle">
                <input type="checkbox" checked={selectedReportIds.includes(project.id)} onChange={() => onToggleReportProject(project.id)} />
                <span />
              </label>
              <div>
                <strong>{project.name}</strong>
                <p>{metaText(project.factoryName || 'Sem fabrica', project.status)}</p>
              </div>
              <div>
                <p>Marco seguinte</p>
                <strong>{project.nextMilestoneName || '--'}</strong>
              </div>
              <div className="inline-badges">
                {project.isStale && <Badge tone="danger">sem atualizacao</Badge>}
                <Badge tone={project.health ?? 'neutral'}>{project.health ?? 'sem status'}</Badge>
              </div>
              <div className="inline-actions">
                <button type="button" className="secondary-button" onClick={() => navigate(`/projects/${project.id}`)}>Abrir</button>
                <button type="button" className="secondary-button" onClick={() => setEditingId(project.id)}>Editar</button>
              </div>
            </div>
          ))}
          {!filteredProjects.length && <EmptyMessage text="Nenhum projeto encontrado para os filtros aplicados." />}
        </div>
      </Card>
      <Card title={editing ? 'Editar projeto' : 'Criar novo projeto'} subtitle="Cadastro base e contexto minimo de gestao">
        <form key={editing?.id ?? 'new-project'} className="form-grid" onSubmit={onSubmit}>
          <input type="hidden" name="id" defaultValue={editing?.id ?? ''} />
          <label>
            Fabrica
            <select name="factoryId" defaultValue={editing?.factoryId ?? factories[0]?.id ?? ''} required>
              {factories.map((factory) => <option key={factory.id} value={factory.id}>{factory.name}</option>)}
            </select>
          </label>
          <label>
            Nome do projeto
            <input name="name" defaultValue={editing?.name ?? ''} required />
          </label>
          <label>
            Sponsor
            <input name="sponsor" defaultValue={editing?.sponsor ?? ''} />
          </label>
          <label>
            Cliente interno
            <input name="internalClient" defaultValue={editing?.internalClient ?? ''} />
          </label>
          <label>
            Time
            <input name="team" defaultValue={editing?.team ?? ''} />
          </label>
          <label>
            Tipo
            <select name="projectType" defaultValue={editing?.projectType ?? 'RPA'}>
              <option value="RPA">RPA</option>
              <option value="IA">IA</option>
            </select>
          </label>
          <label>
            Prioridade
            <select name="priority" defaultValue={editing?.priority ?? 'Media'}>
              <option value="Alta">Alta</option>
              <option value="Media">Media</option>
              <option value="Baixa">Baixa</option>
            </select>
          </label>
          <label>
            Status
            <select name="status" defaultValue={editing?.status ?? 'Planejado'}>
              <option value="Planejado">Planejado</option>
              <option value="Em andamento">Em andamento</option>
              <option value="Em risco">Em risco</option>
              <option value="Concluido">Concluido</option>
            </select>
          </label>
          <label>
            Prazo macro
            <input type="date" name="macroDeadline" defaultValue={editing?.macroDeadline ?? ''} />
          </label>
          <label className="full-span">
            Observacoes gerais
            <textarea name="generalNotes" rows={3} defaultValue={editing?.generalNotes ?? ''} />
          </label>
          <label className="checkbox-row">
            <input type="checkbox" name="archived" defaultChecked={editing?.archived ?? false} />
            Arquivado/encerrado
          </label>
          <div className="actions-row full-span">
            <button type="submit" disabled={pending}>{editing ? 'Salvar projeto' : 'Criar projeto'}</button>
            {editing && <button type="button" className="secondary-button" onClick={() => setEditingId(null)}>Cancelar edicao</button>}
          </div>
          {error && <p className="error-text full-span">{error}</p>}
        </form>
      </Card>
    </section>
  )
}

function ProjectDetailPage() {
  const params = useParams<{ projectId: string }>()
  const projectId = Number(params.projectId)
  const [overview, setOverview] = useState<ProjectOverview | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [editingTaskId, setEditingTaskId] = useState<number | null>(null)
  const [editingMilestoneId, setEditingMilestoneId] = useState<number | null>(null)
  const [editingRiskId, setEditingRiskId] = useState<number | null>(null)
  const [editingBlockerId, setEditingBlockerId] = useState<number | null>(null)

  const load = async () => {
    try {
      setError(null)
      setOverview(await api.getProjectOverview(projectId))
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Falha ao carregar projeto')
    }
  }

  useEffect(() => {
    let active = true
    if (Number.isFinite(projectId)) {
      void api.getProjectOverview(projectId)
        .then((data) => {
          if (!active) return
          setError(null)
          setOverview(data)
        })
        .catch((err: Error) => {
          if (!active) return
          setError(err.message)
        })
    }

    return () => {
      active = false
    }
  }, [projectId])

  const taskAction = useAsyncAction(async (payload: Partial<TaskItem>) => {
    await api.createTask(projectId, payload)
    await load()
  })
  const milestoneAction = useAsyncAction(async (payload: Partial<Milestone>) => {
    await api.createMilestone(projectId, payload)
    await load()
  })
  const riskAction = useAsyncAction(async (payload: Partial<RiskItem>) => {
    await api.createRisk(projectId, payload)
    await load()
  })
  const blockerAction = useAsyncAction(async (payload: Partial<BlockerItem>) => {
    await api.createBlocker(projectId, payload)
    await load()
  })
  const dailyAction = useAsyncAction(async (payload: Partial<DailyNote>) => {
    await api.createDailyNote(projectId, payload)
    await load()
  })
  const taskUpdateAction = useAsyncAction(async (task: TaskItem, values: Record<string, string>) => {
    await api.updateTask(task.id, {
      ...task,
      title: values.title,
      description: values.description || null,
      responsible: values.responsible || null,
      targetDate: values.targetDate || null,
      status: values.status,
      priority: values.priority,
    })
    setEditingTaskId(null)
    await load()
  })
  const milestoneUpdateAction = useAsyncAction(async (milestone: Milestone, values: Record<string, string>) => {
    await api.updateMilestone(milestone.id, {
      ...milestone,
      name: values.name,
      dueDate: values.dueDate || null,
      status: values.status,
    })
    setEditingMilestoneId(null)
    await load()
  })
  const riskUpdateAction = useAsyncAction(async (risk: RiskItem, values: Record<string, string>) => {
    await api.updateRisk(risk.id, {
      ...risk,
      title: values.title,
      description: values.description || null,
      status: values.status,
      impact: values.impact || null,
    })
    setEditingRiskId(null)
    await load()
  })
  const blockerUpdateAction = useAsyncAction(async (blocker: BlockerItem, values: Record<string, string>) => {
    await api.updateBlocker(blocker.id, {
      ...blocker,
      title: values.title,
      description: values.description || null,
      status: values.status,
      severity: values.severity || null,
    })
    setEditingBlockerId(null)
    await load()
  })

  if (error) return <StateMessage title="Falha ao carregar projeto" description={error} />
  if (!overview) return <StateMessage title="Carregando projeto" description="Montando visao 360 do projeto..." />

  const project = overview.project

  return (
    <section className="stack-lg">
      <div className="hero-card">
        <div>
          <p className="eyebrow">Visao 360</p>
          <h2>{project.name}</h2>
          <p className="muted">
            {metaText(
              project.factoryName || 'Sem fabrica',
              project.status,
              `proximo marco ${project.nextMilestoneName || '--'} ${project.nextMilestoneDate || ''}`.trim(),
            )}
          </p>
        </div>
        <div className="inline-badges">
          {project.isStale && <Badge tone="danger">sem atualizacao</Badge>}
          <Badge tone={project.health ?? 'neutral'}>{project.health ?? 'sem status'}</Badge>
        </div>
      </div>
      <div className="three-columns">
        <Card title="Historico recente" subtitle="Dailies e sinais de atualizacao">
          <ul className="list-clean">
            {overview.recentActivities.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </Card>
        <Card title="Riscos ativos" subtitle="Ameacas registradas">
          <ul className="list-clean">{overview.risks.map((risk) => <li key={risk.id}>{metaText(risk.title, risk.status)}</li>)}</ul>
        </Card>
        <Card title="Bloqueios ativos" subtitle="Impedimentos em aberto">
          <ul className="list-clean">{overview.blockers.map((blocker) => <li key={blocker.id}>{metaText(blocker.title, blocker.status)}</li>)}</ul>
        </Card>
      </div>
      <div className="grid-sections">
        <Card title="Tarefas e backlog" subtitle="Operacao do projeto">
          <SimpleForm
            fields={[
              { name: 'title', label: 'Titulo', required: true },
              { name: 'responsible', label: 'Responsavel' },
              { name: 'targetDate', label: 'Data alvo', type: 'date' },
              { name: 'priority', label: 'Prioridade', type: 'select', options: ['Alta', 'Media', 'Baixa'] },
              { name: 'status', label: 'Status', type: 'select', options: ['Pendente', 'Em andamento', 'Concluida'] },
              { name: 'description', label: 'Descricao', type: 'textarea' },
            ]}
            buttonLabel="Adicionar tarefa"
            pending={taskAction.pending}
            error={taskAction.error}
            onSubmit={(values) => taskAction.run(values)}
          />
          <ul className="list-clean top-gap">
            {overview.tasks.map((task) => (
              <li key={task.id} className={`list-row ${editingTaskId === task.id ? 'editing-row' : ''}`}>
                {editingTaskId === task.id ? (
                  <SimpleForm
                    fields={[
                      { name: 'title', label: 'Titulo', required: true },
                      { name: 'responsible', label: 'Responsavel' },
                      { name: 'targetDate', label: 'Data alvo', type: 'date' },
                      { name: 'priority', label: 'Prioridade', type: 'select', options: ['Alta', 'Media', 'Baixa'] },
                      { name: 'status', label: 'Status', type: 'select', options: ['Pendente', 'Em andamento', 'Concluida'] },
                      { name: 'description', label: 'Descricao', type: 'textarea' },
                    ]}
                    initialValues={{
                      title: task.title,
                      responsible: task.responsible || '',
                      targetDate: task.targetDate || '',
                      priority: task.priority,
                      status: task.status,
                      description: task.description || '',
                    }}
                    buttonLabel="Salvar tarefa"
                    pending={taskUpdateAction.pending}
                    error={taskUpdateAction.error}
                    onSubmit={(values) => taskUpdateAction.run(task, values)}
                    onCancel={() => setEditingTaskId(null)}
                  />
                ) : (
                  <>
                    <div>
                      <strong>{task.title}</strong>
                      <p>{metaText(task.responsible || 'Sem responsavel', task.targetDate || 'Sem data', task.status)}</p>
                    </div>
                    <div className="inline-actions">
                      <Badge tone={task.priority === 'Alta' ? 'danger' : 'neutral'}>{task.priority}</Badge>
                      <button type="button" className="secondary-button" onClick={() => setEditingTaskId(task.id)}>
                        Editar
                      </button>
                    </div>
                  </>
                )}
              </li>
            ))}
          </ul>
        </Card>
        <Card title="Dailies" subtitle="Historico vivo do projeto">
          <SimpleForm
            fields={[
              { name: 'noteDate', label: 'Data', type: 'date', required: true },
              { name: 'content', label: 'Anotacao', type: 'textarea', required: true },
            ]}
            buttonLabel="Registrar daily"
            pending={dailyAction.pending}
            error={dailyAction.error}
            onSubmit={(values) => dailyAction.run(values)}
          />
          <ul className="list-clean top-gap">
            {overview.dailyNotes.map((note) => (
              <li key={note.id}>
                <strong>{note.noteDate}</strong>
                <p>{note.content}</p>
              </li>
            ))}
          </ul>
        </Card>
        <Card title="Marcos" subtitle="Cronograma macro">
          <SimpleForm
            fields={[
              { name: 'name', label: 'Marco', type: 'select', options: milestoneNames },
              { name: 'dueDate', label: 'Data', type: 'date' },
              { name: 'status', label: 'Status', type: 'select', options: ['Planejado', 'Concluido', 'Atrasado'] },
            ]}
            buttonLabel="Adicionar marco"
            pending={milestoneAction.pending}
            error={milestoneAction.error}
            onSubmit={(values) => milestoneAction.run(values)}
          />
          <ul className="list-clean top-gap">
            {overview.milestones.map((milestone) => (
              <li key={milestone.id} className={`list-row ${editingMilestoneId === milestone.id ? 'editing-row' : ''}`}>
                {editingMilestoneId === milestone.id ? (
                  <SimpleForm
                    fields={[
                      { name: 'name', label: 'Marco', type: 'select', options: milestoneNames },
                      { name: 'dueDate', label: 'Data', type: 'date' },
                      { name: 'status', label: 'Status', type: 'select', options: ['Planejado', 'Concluido', 'Atrasado'] },
                    ]}
                    initialValues={{
                      name: milestone.name,
                      dueDate: milestone.dueDate || '',
                      status: milestone.status,
                    }}
                    buttonLabel="Salvar marco"
                    pending={milestoneUpdateAction.pending}
                    error={milestoneUpdateAction.error}
                    onSubmit={(values) => milestoneUpdateAction.run(milestone, values)}
                    onCancel={() => setEditingMilestoneId(null)}
                  />
                ) : (
                  <>
                    <div>
                      <strong>{milestone.name}</strong>
                      <p>{metaText(milestone.dueDate || 'Sem data', milestone.status)}</p>
                    </div>
                    <button type="button" className="secondary-button" onClick={() => setEditingMilestoneId(milestone.id)}>
                      Editar
                    </button>
                  </>
                )}
              </li>
            ))}
          </ul>
        </Card>
        <Card title="Riscos" subtitle="Monitoramento preventivo">
          <SimpleForm
            fields={[
              { name: 'title', label: 'Titulo', required: true },
              { name: 'impact', label: 'Impacto', type: 'select', options: ['Baixo', 'Medio', 'Alto'] },
              { name: 'status', label: 'Status', type: 'select', options: ['Ativo', 'Mitigado', 'Fechado'] },
              { name: 'description', label: 'Descricao', type: 'textarea' },
            ]}
            buttonLabel="Adicionar risco"
            pending={riskAction.pending}
            error={riskAction.error}
            onSubmit={(values) => riskAction.run(values)}
          />
          <ul className="list-clean top-gap">
            {overview.risks.map((risk) => (
              <li key={risk.id} className={`list-row ${editingRiskId === risk.id ? 'editing-row' : ''}`}>
                {editingRiskId === risk.id ? (
                  <SimpleForm
                    fields={[
                      { name: 'title', label: 'Titulo', required: true },
                      { name: 'impact', label: 'Impacto', type: 'select', options: ['Baixo', 'Medio', 'Alto'] },
                      { name: 'status', label: 'Status', type: 'select', options: ['Ativo', 'Mitigado', 'Fechado'] },
                      { name: 'description', label: 'Descricao', type: 'textarea' },
                    ]}
                    initialValues={{
                      title: risk.title,
                      impact: risk.impact || 'Baixo',
                      status: risk.status,
                      description: risk.description || '',
                    }}
                    buttonLabel="Salvar risco"
                    pending={riskUpdateAction.pending}
                    error={riskUpdateAction.error}
                    onSubmit={(values) => riskUpdateAction.run(risk, values)}
                    onCancel={() => setEditingRiskId(null)}
                  />
                ) : (
                  <>
                    <div>
                      <strong>{risk.title}</strong>
                      <p>{metaText(risk.status, risk.impact || 'Sem impacto')}</p>
                    </div>
                    <button type="button" className="secondary-button" onClick={() => setEditingRiskId(risk.id)}>
                      Editar
                    </button>
                  </>
                )}
              </li>
            ))}
          </ul>
        </Card>
        <Card title="Bloqueios" subtitle="Impedimentos atuais">
          <SimpleForm
            fields={[
              { name: 'title', label: 'Titulo', required: true },
              { name: 'severity', label: 'Severidade', type: 'select', options: ['Baixa', 'Media', 'Alta', 'Critico'] },
              { name: 'status', label: 'Status', type: 'select', options: ['Ativo', 'Resolvido'] },
              { name: 'description', label: 'Descricao', type: 'textarea' },
            ]}
            buttonLabel="Adicionar bloqueio"
            pending={blockerAction.pending}
            error={blockerAction.error}
            onSubmit={(values) => blockerAction.run(values)}
          />
          <ul className="list-clean top-gap">
            {overview.blockers.map((blocker) => (
              <li key={blocker.id} className={`list-row ${editingBlockerId === blocker.id ? 'editing-row' : ''}`}>
                {editingBlockerId === blocker.id ? (
                  <SimpleForm
                    fields={[
                      { name: 'title', label: 'Titulo', required: true },
                      { name: 'severity', label: 'Severidade', type: 'select', options: ['Baixa', 'Media', 'Alta', 'Critico'] },
                      { name: 'status', label: 'Status', type: 'select', options: ['Ativo', 'Resolvido'] },
                      { name: 'description', label: 'Descricao', type: 'textarea' },
                    ]}
                    initialValues={{
                      title: blocker.title,
                      severity: blocker.severity || 'Baixa',
                      status: blocker.status,
                      description: blocker.description || '',
                    }}
                    buttonLabel="Salvar bloqueio"
                    pending={blockerUpdateAction.pending}
                    error={blockerUpdateAction.error}
                    onSubmit={(values) => blockerUpdateAction.run(blocker, values)}
                    onCancel={() => setEditingBlockerId(null)}
                  />
                ) : (
                  <>
                    <div>
                      <strong>{blocker.title}</strong>
                      <p>{metaText(blocker.status, blocker.severity || 'Sem severidade')}</p>
                    </div>
                    <button type="button" className="secondary-button" onClick={() => setEditingBlockerId(blocker.id)}>
                      Editar
                    </button>
                  </>
                )}
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </section>
  )
}

function ReportsPage({ projects, selectedReportIds, onReplaceSelection }: { projects: Project[]; selectedReportIds: number[]; onReplaceSelection: (ids: number[]) => void }) {
  const [bundle, setBundle] = useState<ReportBundle | null>(null)
  const [teamsText, setTeamsText] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [factoryFilter, setFactoryFilter] = useState('')

  const filtered = useMemo(() => {
    return projects.filter((project) => !factoryFilter || String(project.factoryId) === factoryFilter)
  }, [projects, factoryFilter])

  const loadReports = async () => {
    try {
      setError(null)
      const reportIds = selectedReportIds.length ? selectedReportIds : filtered.map((project) => project.id)
      setBundle(await api.portfolioReport(reportIds))
      const todoResponse = await api.teamsTodos(reportIds)
      setTeamsText(todoResponse.text)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Falha ao gerar report')
    }
  }

  return (
    <section className="stack-lg">
      <Card title="Reporting executivo" subtitle="Selecione projetos e gere a leitura pronta para print">
        <div className="filters-row">
          <select value={factoryFilter} onChange={(event) => setFactoryFilter(event.target.value)}>
            <option value="">Todas as fabricas</option>
            {[...new Map(projects.map((project) => [project.factoryId, project.factoryName || 'Sem fabrica'])).entries()].map(([id, name]) => (
              <option key={id} value={id}>{name}</option>
            ))}
          </select>
          <button type="button" onClick={() => void loadReports()}>Gerar report</button>
        </div>
        <div className="report-picker">
          {filtered.map((project) => (
            <label key={project.id} className="picker-item">
              <input
                type="checkbox"
                checked={selectedReportIds.includes(project.id)}
                onChange={() => {
                  const next = selectedReportIds.includes(project.id)
                    ? selectedReportIds.filter((id) => id !== project.id)
                    : [...selectedReportIds, project.id]
                  onReplaceSelection(next)
                }}
              />
              <span>{project.name}</span>
            </label>
          ))}
        </div>
        {error && <p className="error-text">{error}</p>}
      </Card>
      {bundle && (
        <div className="stack-lg report-surface">
          {bundle.reports.map((report) => (
            <Card key={report.projectId} title={report.projectName} subtitle={metaText(report.factoryName || 'Sem fabrica', report.status)}>
              <div className="report-grid">
                <MetricCard label="Semaforo" value={report.health} tone={report.health} />
                <MetricCard label="Proximo marco" value={report.nextMilestoneName || '--'} tone="neutral" />
                <MetricCard label="Data" value={report.nextMilestoneDate || '--'} tone="neutral" />
              </div>
              <div className="two-columns top-gap">
                <ListBlock title="Ultimas atividades" items={report.latestActivities} />
                <ListBlock title="Riscos" items={report.risks} />
              </div>
              <div className="two-columns top-gap">
                <ListBlock title="Bloqueios" items={report.blockers} />
                <div>
                  <strong>Observacoes</strong>
                  <p>{report.generalNotes || 'Sem observacoes gerais.'}</p>
                </div>
              </div>
            </Card>
          ))}
          <Card title="Texto para Teams" subtitle="Pendencias consolidadas prontas para copia">
            <textarea className="teams-output" value={teamsText} readOnly rows={10} />
          </Card>
        </div>
      )}
    </section>
  )
}

function SimpleForm({
  fields,
  buttonLabel,
  pending,
  error,
  onSubmit,
  initialValues,
  onCancel,
}: {
  fields: SimpleField[]
  buttonLabel: string
  pending: boolean
  error: string | null
  onSubmit: (values: Record<string, string>) => void
  initialValues?: Record<string, string>
  onCancel?: () => void
}) {
  return (
    <form
      className="form-grid compact-form"
      onSubmit={(event) => {
        event.preventDefault()
        const formData = new FormData(event.currentTarget)
        const values = Object.fromEntries(formData.entries()) as Record<string, string>
        onSubmit(values)
        if (!initialValues) {
          event.currentTarget.reset()
        }
      }}
    >
      {fields.map((field) => (
        <label key={field.name} className={field.type === 'textarea' ? 'full-span' : ''}>
          {field.label}
          {field.type === 'textarea' ? (
            <textarea name={field.name} rows={3} required={field.required} defaultValue={initialValues?.[field.name] ?? ''} />
          ) : field.type === 'select' ? (
            <select name={field.name} required={field.required} defaultValue={initialValues?.[field.name] ?? field.options?.[0]}>
              {field.options?.map((option) => <option key={option} value={option}>{option}</option>)}
            </select>
          ) : (
            <input type={field.type ?? 'text'} name={field.name} required={field.required} defaultValue={initialValues?.[field.name] ?? ''} />
          )}
        </label>
      ))}
      <div className="actions-row full-span">
        <button type="submit" disabled={pending}>{buttonLabel}</button>
        {onCancel && <button type="button" className="secondary-button" onClick={onCancel}>Cancelar</button>}
      </div>
      {error && <p className="error-text full-span">{error}</p>}
    </form>
  )
}

function Card({ title, subtitle, children }: { title: string; subtitle?: string; children: ReactNode }) {
  return (
    <section className="card">
      <div className="card-header">
        <div>
          <h3>{title}</h3>
          {subtitle && <p className="muted">{subtitle}</p>}
        </div>
      </div>
      {children}
    </section>
  )
}

function MetricCard({ label, value, tone }: { label: string; value: string; tone: 'neutral' | 'success' | 'warn' | 'danger' | 'verde' | 'amarelo' | 'vermelho' }) {
  return (
    <div className={`metric-card tone-${tone}`}>
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  )
}

function Badge({ tone, children }: { tone: 'neutral' | 'warn' | 'danger' | 'success' | 'verde' | 'amarelo' | 'vermelho'; children: ReactNode }) {
  return <span className={`badge tone-${tone}`}>{children}</span>
}

function EmptyMessage({ text }: { text: string }) {
  return <p className="muted empty-message">{text}</p>
}

function StateMessage({ title, description }: { title: string; description: string }) {
  return (
    <section className="state-message">
      <h2>{title}</h2>
      <p>{description}</p>
    </section>
  )
}

function ListBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <strong>{title}</strong>
      <ul className="list-clean top-gap">
        {items.length ? items.map((item) => <li key={item}>{item}</li>) : <li>Sem itens relevantes.</li>}
      </ul>
    </div>
  )
}

export default function App() {
  const [factories, setFactories] = useState<Factory[]>([])
  const [projects, setProjects] = useState<Project[]>([])
  const [selectedReportIds, setSelectedReportIds] = useState<number[]>([])

  const refreshData = async () => {
    const [factoriesData, projectsData] = await Promise.all([api.listFactories(), api.listProjects()])
    setFactories(factoriesData)
    setProjects(projectsData)
  }

  useEffect(() => {
    let active = true
    void Promise.all([api.listFactories(), api.listProjects()])
      .then(([factoriesData, projectsData]) => {
        if (!active) return
        setFactories(factoriesData)
        setProjects(projectsData)
      })

    return () => {
      active = false
    }
  }, [])

  return (
    <Shell
      factories={factories}
      projects={projects}
      selectedReportIds={selectedReportIds}
      onRefreshData={refreshData}
      onToggleReportProject={(projectId) => setSelectedReportIds((current) => current.includes(projectId) ? current.filter((id) => id !== projectId) : [...current, projectId])}
      onReplaceReportSelection={setSelectedReportIds}
    />
  )
}
