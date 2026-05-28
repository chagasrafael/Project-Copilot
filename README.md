# 17 - Status Report

Aplicacao local para gestao de portfolio de projetos, operacao diaria e reporting executivo.

## Estrutura

- `frontend/`: SPA em React + TypeScript + Vite
- `backend/`: API local em FastAPI + SQLite
- `data/`: banco local e artefatos persistidos

## Requisitos

- Node.js 20+
- Python 3.13+

## Primeira execucao

1. Criar o ambiente virtual local:

```powershell
python -m venv .venv
```

2. Instalar dependencias Python:

```powershell
.\.venv\Scripts\python.exe -m pip install "fastapi[standard]" sqlalchemy aiosqlite
```

Para desenvolvimento com testes:

```powershell
.\.venv\Scripts\python.exe -m pip install ".[dev]"
```

3. Instalar dependencias do frontend:

```powershell
cd frontend
npm install
cd ..
```

## Desenvolvimento

Executa frontend e backend em janelas separadas:

```powershell
.\run-dev.bat
```

- frontend: `http://127.0.0.1:5173`
- backend: `http://127.0.0.1:8000`

## Uso consolidado

Compila o frontend e sobe o backend servindo a SPA:

```powershell
.\run-app.bat
```

Aplicacao final:

- `http://127.0.0.1:8000`

## Build manual

```powershell
.\build-app.bat
```

## Testes

Backend:

```powershell
.\.venv\Scripts\python.exe -m pytest backend\tests -q
```
