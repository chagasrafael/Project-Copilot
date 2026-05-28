from __future__ import annotations

from datetime import datetime, timedelta

from fastapi.testclient import TestClient

from app import models


def create_factory(client: TestClient) -> int:
    response = client.post(
        "/api/factories",
        json={"name": "Fabrica Core", "businessArea": "B2B", "description": "Principal"},
    )
    assert response.status_code == 200
    return response.json()["id"]


def create_project(client: TestClient, factory_id: int) -> int:
    response = client.post(
        "/api/projects",
        json={
            "factoryId": factory_id,
            "name": "Projeto Atlas",
            "sponsor": "Ana",
            "internalClient": "Operacoes",
            "team": "Squad A",
            "projectType": "IA",
            "priority": "Alta",
            "status": "Em andamento",
            "macroDeadline": "2026-06-30",
            "generalNotes": "Kickoff concluido",
        },
    )
    assert response.status_code == 200
    return response.json()["id"]


def test_healthcheck(client: TestClient) -> None:
    response = client.get("/api/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok"}


def test_factory_and_project_crud(client: TestClient) -> None:
    factory_id = create_factory(client)
    project_id = create_project(client, factory_id)

    factories = client.get("/api/factories")
    assert factories.status_code == 200
    assert factories.json()[0]["name"] == "Fabrica Core"

    project_response = client.get("/api/projects")
    assert project_response.status_code == 200
    project = project_response.json()[0]
    assert project["id"] == project_id
    assert project["factoryId"] == factory_id
    assert project["health"] == "verde"

    update_response = client.put(
        f"/api/projects/{project_id}",
        json={
            "factoryId": factory_id,
            "name": "Projeto Atlas 2",
            "sponsor": "Ana",
            "internalClient": "Operacoes",
            "team": "Squad A",
            "projectType": "IA",
            "priority": "Media",
            "status": "Concluido",
            "macroDeadline": "2026-07-15",
            "generalNotes": "Finalizado",
            "archived": True,
        },
    )
    assert update_response.status_code == 200
    payload = update_response.json()
    assert payload["name"] == "Projeto Atlas 2"
    assert payload["archived"] is True


def test_related_records_and_project_overview(client: TestClient) -> None:
    factory_id = create_factory(client)
    project_id = create_project(client, factory_id)

    task = client.post(
        f"/api/projects/{project_id}/tasks",
        json={
            "title": "Definir backlog",
            "description": "Planejar sprint",
            "responsible": "Paula",
            "targetDate": "2026-05-30",
            "status": "Pendente",
            "priority": "Alta",
        },
    )
    assert task.status_code == 200

    milestone = client.post(
        f"/api/projects/{project_id}/milestones",
        json={"name": "Testes", "dueDate": "2026-05-20", "status": "Planejado"},
    )
    assert milestone.status_code == 200

    risk = client.post(
        f"/api/projects/{project_id}/risks",
        json={"title": "Dependencia externa", "description": "Aguardando fornecedor", "status": "Ativo", "impact": "Alto"},
    )
    assert risk.status_code == 200

    blocker = client.post(
        f"/api/projects/{project_id}/blockers",
        json={"title": "Acesso pendente", "description": "Sem credencial", "status": "Ativo", "severity": "Alta"},
    )
    assert blocker.status_code == 200

    note = client.post(
        f"/api/projects/{project_id}/daily-notes",
        json={"noteDate": "2026-05-28", "content": "Time alinhado para entrega"},
    )
    assert note.status_code == 200

    overview = client.get(f"/api/projects/{project_id}/overview")
    assert overview.status_code == 200
    payload = overview.json()
    assert payload["project"]["health"] == "vermelho"
    assert payload["project"]["nextMilestoneName"] == "Testes"
    assert len(payload["tasks"]) == 1
    assert len(payload["risks"]) == 1
    assert len(payload["blockers"]) == 1
    assert len(payload["dailyNotes"]) == 1


def test_dashboard_report_and_teams_output(client: TestClient) -> None:
    factory_id = create_factory(client)
    project_id = create_project(client, factory_id)

    client.post(
        f"/api/projects/{project_id}/tasks",
        json={"title": "Ajustar cronograma", "responsible": "Rafael", "targetDate": "2026-06-01", "status": "Pendente", "priority": "Media"},
    )
    client.post(
        f"/api/projects/{project_id}/risks",
        json={"title": "Escopo indefinido", "description": "Falta aprovacao", "status": "Ativo", "impact": "Medio"},
    )

    dashboard = client.get("/api/dashboard/overview")
    assert dashboard.status_code == 200
    dashboard_payload = dashboard.json()
    assert len(dashboard_payload["pendingTasks"]) == 1
    assert len(dashboard_payload["activeRisks"]) == 1
    assert dashboard_payload["portfolio"][0]["health"] == "amarelo"

    report = client.post("/api/reports/portfolio", json={"projectIds": [project_id]})
    assert report.status_code == 200
    report_payload = report.json()["reports"][0]
    assert report_payload["projectId"] == project_id
    assert report_payload["health"] == "amarelo"

    teams = client.post("/api/teams-todos", json={"projectIds": [project_id]})
    assert teams.status_code == 200
    assert "Ajustar cronograma" in teams.json()["text"]
    assert "Responsavel: Rafael" in teams.json()["text"]


def test_rejects_creation_for_missing_parent_records(client: TestClient) -> None:
    response = client.post(
        "/api/projects",
        json={
            "factoryId": 999,
            "name": "Projeto sem fabrica",
            "projectType": "RPA",
            "priority": "Media",
            "status": "Planejado",
        },
    )
    assert response.status_code == 404
    assert response.json()["detail"]["code"] == "factory_not_found"

    task_response = client.post(
        "/api/projects/999/tasks",
        json={"title": "Tarefa invalida", "status": "Pendente", "priority": "Media"},
    )
    assert task_response.status_code == 404
    assert task_response.json()["detail"]["code"] == "project_not_found"

    for path in [
        "/api/projects/999/tasks",
        "/api/projects/999/milestones",
        "/api/projects/999/risks",
        "/api/projects/999/blockers",
        "/api/projects/999/daily-notes",
    ]:
        response = client.get(path)
        assert response.status_code == 404
        assert response.json()["detail"]["code"] == "project_not_found"


def test_marks_project_as_stale_when_without_recent_updates(client: TestClient, db_session) -> None:
    factory_id = create_factory(client)
    project_id = create_project(client, factory_id)

    project = db_session.get(models.Project, project_id)
    assert project is not None
    old_timestamp = datetime.utcnow() - timedelta(days=10)
    project.updated_at = old_timestamp
    db_session.commit()

    response = client.get("/api/projects")
    assert response.status_code == 200
    assert response.json()[0]["isStale"] is True
