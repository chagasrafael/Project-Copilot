---
stepsCompleted:
  - 1
  - 2
  - 3
  - 4
inputDocuments:
  - _bmad-output/planning-artifacts/prd.md
  - _bmad-output/planning-artifacts/architecture.md
---

# 17 - Status Report - Epic Breakdown

## Overview

This document provides the complete epic and story breakdown for 17 - Status Report, decomposing the requirements from the PRD, UX Design if it exists, and Architecture requirements into implementable stories.

## Requirements Inventory

### Functional Requirements

FR1: O usuario pode cadastrar fabricas para organizar o portfolio.
FR2: O usuario pode editar informacoes de uma fabrica.
FR3: O usuario pode visualizar a lista de fabricas cadastradas.
FR4: O usuario pode visualizar projetos agrupados por fabrica.
FR5: O usuario pode visualizar uma visao inicial do portfolio com `to-dos` pendentes de todos os projetos.
FR6: O usuario pode visualizar riscos ativos do portfolio em uma visao consolidada.
FR7: O usuario pode visualizar projetos com indicacao de saude por semaforo.
FR8: O usuario pode visualizar projetos com proximos marcos e respectivas datas.
FR9: O usuario pode identificar projetos sem atualizacao recente.
FR10: O usuario pode navegar da visao de portfolio para a visao detalhada de um projeto.
FR11: O usuario pode cadastrar projetos vinculados a uma fabrica.
FR12: O usuario pode editar informacoes de um projeto.
FR13: O usuario pode visualizar projetos ativos e encerrados.
FR14: O usuario pode arquivar ou encerrar projetos concluidos.
FR15: O usuario pode registrar informacoes principais do projeto, incluindo nome, sponsor, cliente interno, time, tipo, prioridade e prazo macro.
FR16: O usuario pode definir o status geral do projeto.
FR17: O usuario pode visualizar uma visao 360 de cada projeto.
FR18: O usuario pode consultar ultimas atividades, riscos, bloqueios, tarefas, marcos e observacoes a partir da visao 360.
FR19: O usuario pode filtrar projetos por fabrica, area de negocio, status ou saude.
FR20: O usuario pode selecionar um ou mais projetos para analise executiva conjunta.
FR21: O usuario pode registrar os marcos padrao do projeto.
FR22: O usuario pode definir datas para os marcos `Mapeamento`, `Solucao`, `SP0`, `Desenvolvimento`, `Testes`, `Homologacao` e `Rollout`.
FR23: O usuario pode atualizar datas de marcos ao longo da execucao.
FR24: O usuario pode visualizar o proximo marco do projeto e sua data.
FR25: O usuario pode visualizar o cronograma macro do projeto com base nos marcos.
FR26: O usuario pode identificar marcos atrasados.
FR27: O usuario pode relacionar a leitura de proximos passos ao proximo marco planejado.
FR28: O usuario pode cadastrar tarefas vinculadas a um projeto.
FR29: O usuario pode editar tarefas existentes.
FR30: O usuario pode registrar, para cada tarefa, ao menos titulo, descricao curta, responsavel, data alvo, prioridade e status.
FR31: O usuario pode visualizar tarefas pendentes, em andamento e concluidas.
FR32: O usuario pode consultar todas as tarefas relacionadas a um projeto.
FR33: O usuario pode identificar tarefas atrasadas.
FR34: O usuario pode marcar tarefas como concluidas.
FR35: O usuario pode visualizar backlog e pendencias do projeto em uma unica lista operacional.
FR36: O usuario pode destacar tarefas prioritarias dentro de um projeto ou do portfolio.
FR37: O usuario pode registrar anotacoes de daily por projeto.
FR38: O usuario pode registrar anotacoes com data.
FR39: O usuario pode consultar anotacoes em ordem cronologica.
FR40: O usuario pode visualizar anotacoes de daily junto ao historico geral do projeto.
FR41: O usuario pode registrar atualizacoes operacionais rapidas durante reunioes.
FR42: O usuario pode consultar um historico consolidado de eventos e atualizacoes do projeto.
FR43: O usuario pode registrar ultimas atividades concluidas no projeto.
FR44: O usuario pode visualizar rapidamente o que avancou recentemente em cada projeto.
FR45: O usuario pode cadastrar riscos de projeto.
FR46: O usuario pode cadastrar bloqueios de projeto.
FR47: O usuario pode tratar riscos e bloqueios como registros distintos.
FR48: O usuario pode atualizar o estado de um risco.
FR49: O usuario pode atualizar o estado de um bloqueio.
FR50: O usuario pode visualizar riscos e bloqueios ativos na visao do projeto.
FR51: O usuario pode visualizar riscos ativos em visao consolidada de portfolio.
FR52: O sistema pode classificar a saude do projeto com semaforo.
FR53: O sistema pode classificar um projeto como `verde` quando nao houver risco ativo nem atraso de marco.
FR54: O sistema pode classificar um projeto como `amarelo` quando houver risco ativo ou atencao relevante.
FR55: O sistema pode classificar um projeto como `vermelho` quando houver marco atrasado ou bloqueio critico.
FR56: O usuario pode identificar rapidamente projetos que exigem atencao imediata.
FR57: O usuario pode gerar uma visao de status report por projeto.
FR58: O usuario pode gerar uma visao executiva consolidada para multiplos projetos selecionados.
FR59: O status report pode apresentar status geral do projeto.
FR60: O status report pode apresentar semaforo de saude do projeto.
FR61: O status report pode apresentar ultimas entregas ou atividades concluidas.
FR62: O status report pode apresentar riscos ativos.
FR63: O status report pode apresentar bloqueios ativos.
FR64: O status report pode apresentar proximos marcos e datas.
FR65: O status report pode apresentar observacoes gerais do projeto.
FR66: O usuario pode revisar e ajustar o conteudo do report antes do uso.
FR67: O usuario pode visualizar o report em layout pronto para apresentacao.
FR68: O usuario pode usar a tela de report como base para captura por `print`.
FR69: O usuario pode gerar texto formatado de `to-dos` para compartilhamento no `Teams`.
FR70: O usuario pode gerar texto de pendencias a partir de um projeto especifico.
FR71: O usuario pode gerar texto consolidado de pendencias de multiplos projetos.
FR72: O texto gerado pode incluir tarefa, responsavel e data.
FR73: O usuario pode copiar o conteudo formatado para uso externo.
FR74: O usuario pode usar a ferramenta como fonte principal de comunicacao operacional e executiva, mesmo sem integracao direta com sistemas externos.
FR75: O usuario pode iniciar a aplicacao localmente por `.bat` ou script.
FR76: O usuario pode utilizar a aplicacao sem dependencia de internet.
FR77: O sistema pode persistir dados localmente.
FR78: O sistema pode manter dados de projetos, tarefas, riscos, bloqueios, marcos e anotacoes entre sessoes.
FR79: O sistema pode operar com armazenamento relacional local para dados estruturados.
FR80: O sistema pode manter uma base local para consulta e evolucao futura de contexto textual e historico do projeto.

### NonFunctional Requirements

NFR1: A aplicacao deve abrir e apresentar a tela inicial sem friccao perceptivel para inicio do trabalho em ambiente local.
NFR2: A navegacao entre portfolio, projeto, tarefas, riscos, dailies e report deve responder de forma fluida em ambiente local.
NFR3: Operacoes comuns de consulta e atualizacao de dados devem ser concluidas, em condicoes normais de uso, em ate `2 segundos`.
NFR4: A geracao da visao de status report para um projeto individual deve ocorrer, em condicoes normais de uso, em ate `3 segundos`.
NFR5: A geracao da visao consolidada de multiplos projetos deve permanecer utilizavel para um portfolio pessoal sem degradacao perceptivel.
NFR6: A aplicacao deve manter os dados persistidos entre sessoes sem perda de informacoes cadastradas.
NFR7: O sistema deve preservar a integridade de projetos, tarefas, marcos, riscos, bloqueios e anotacoes ao encerrar e reabrir a aplicacao.
NFR8: Falhas em uma operacao de atualizacao nao devem corromper os dados ja persistidos.
NFR9: O sistema deve continuar utilizavel sem dependencia de conectividade externa.
NFR10: Os dados devem permanecer armazenados localmente no ambiente do usuario.
NFR11: O MVP nao deve depender de exposicao publica da aplicacao nem de servicos externos para operar.
NFR12: A aplicacao nao deve exigir transmissao de dados corporativos para terceiros para entregar suas capacidades centrais.
NFR13: O sistema deve limitar sua superficie de risco mantendo execucao local, sem integracoes externas no MVP.
NFR14: A interface deve manter legibilidade adequada para uso prolongado em ambiente corporativo.
NFR15: A interface deve utilizar contraste visual suficiente para leitura clara de status, riscos, tarefas e marcos.
NFR16: O sistema deve apresentar organizacao visual clara das informacoes prioritarias na tela.
NFR17: A navegacao principal deve ser previsivel e consistente entre as visoes do produto.
NFR18: A aplicacao deve poder ser iniciada por `.bat` ou script simples, com processo de uso e manutencao compativel com ambiente local individual.
NFR19: A solucao deve manter arquitetura suficientemente simples para evolucao incremental do MVP para dashboards avancados e capacidades futuras de IA.
NFR20: O armazenamento estruturado deve permanecer compativel com persistencia local em `SQLite`.
NFR21: O produto deve permitir evolucao futura de contexto textual e historico utilizando base vetorial local, sem comprometer o funcionamento do MVP.

### Additional Requirements

- Starter tecnico inicial definido como `Vite + React + TypeScript` no frontend e `FastAPI` modular minimo no backend.
- A inicializacao do projeto deve ocorrer inteiramente em espaco de usuario, sem qualquer dependencia de privilegio administrativo.
- O bootstrap tecnico deve criar duas bases complementares: `frontend/` e `backend/`.
- O backend deve usar `SQLite` como persistencia principal do MVP.
- O backend deve centralizar regras de dominio, incluindo calculo de saude do projeto e consolidacoes para dashboard e reports.
- O frontend deve consumir endpoints REST locais e evitar duplicacao de regra de negocio.
- O MVP nao deve incluir autenticacao, integracoes externas, cache dedicado ou observabilidade avancada.
- O build final do frontend deve poder ser servido pelo backend no modo consolidado de uso local.
- O projeto deve adotar organizacao por feature no frontend e por dominio/camadas no backend.
- O backend deve usar modelos tipados para validacao de entrada, saida e projecoes de leitura.
- O projeto deve prever migracoes locais para `SQLite`.
- O semaforo do projeto deve ser calculado no backend com base em marcos, riscos e bloqueios.
- Deve haver endpoints especializados para dashboard inicial, visao 360 e reports executivos.
- `ChromaDB` deve permanecer fora do MVP e entrar apenas na fase futura de copiloto de gestao.
- O bootstrap do repositorio, da stack local e do schema relacional inicial deve ser tratado como prioridade tecnica inicial de implementacao.

### UX Design Requirements

Nenhum documento de UX Design foi encontrado neste momento.

### FR Coverage Map

FR1: Epic 1 - Cadastro e organizacao de fabricas
FR2: Epic 1 - Edicao de fabricas
FR3: Epic 1 - Visualizacao de fabricas
FR4: Epic 1 - Agrupamento de projetos por fabrica
FR5: Epic 4 - Dashboard inicial com pendencias
FR6: Epic 4 - Visao consolidada de riscos
FR7: Epic 4 - Saude por semaforo no portfolio
FR8: Epic 4 - Proximos marcos no portfolio
FR9: Epic 4 - Identificacao de projetos sem atualizacao recente
FR10: Epic 4 - Navegacao do portfolio para projeto
FR11: Epic 1 - Cadastro de projetos
FR12: Epic 1 - Edicao de projetos
FR13: Epic 1 - Visualizacao de projetos ativos e encerrados
FR14: Epic 1 - Arquivamento e encerramento de projetos
FR15: Epic 1 - Registro de dados principais do projeto
FR16: Epic 1 - Definicao de status geral do projeto
FR17: Epic 2 - Visao 360 do projeto
FR18: Epic 2 - Consulta de contexto completo do projeto
FR19: Epic 4 - Filtros de portfolio
FR20: Epic 4 - Selecao multipla de projetos
FR21: Epic 2 - Registro de marcos padrao
FR22: Epic 2 - Definicao de datas de marcos
FR23: Epic 2 - Atualizacao de marcos
FR24: Epic 2 - Visualizacao do proximo marco
FR25: Epic 2 - Cronograma macro
FR26: Epic 3 - Identificacao de marcos atrasados
FR27: Epic 2 - Relacao entre proximo passo e proximo marco
FR28: Epic 2 - Cadastro de tarefas
FR29: Epic 2 - Edicao de tarefas
FR30: Epic 2 - Campos minimos de tarefa
FR31: Epic 2 - Visualizacao de tarefas por status
FR32: Epic 2 - Consulta de tarefas por projeto
FR33: Epic 2 - Identificacao de tarefas atrasadas
FR34: Epic 2 - Conclusao de tarefas
FR35: Epic 2 - Backlog e pendencias operacionais
FR36: Epic 2 - Prioridade de tarefas
FR37: Epic 2 - Registro de anotacoes de daily
FR38: Epic 2 - Registro datado de anotacoes
FR39: Epic 2 - Consulta cronologica de anotacoes
FR40: Epic 2 - Daily no historico do projeto
FR41: Epic 2 - Atualizacoes operacionais durante reunioes
FR42: Epic 2 - Historico consolidado do projeto
FR43: Epic 2 - Registro de ultimas atividades concluidas
FR44: Epic 2 - Visualizacao de avancos recentes
FR45: Epic 3 - Cadastro de riscos
FR46: Epic 3 - Cadastro de bloqueios
FR47: Epic 3 - Separacao entre risco e bloqueio
FR48: Epic 3 - Atualizacao de riscos
FR49: Epic 3 - Atualizacao de bloqueios
FR50: Epic 3 - Visualizacao de riscos e bloqueios no projeto
FR51: Epic 3 - Visualizacao consolidada de riscos no portfolio
FR52: Epic 3 - Classificacao de saude por semaforo
FR53: Epic 3 - Regra verde
FR54: Epic 3 - Regra amarela
FR55: Epic 3 - Regra vermelha
FR56: Epic 3 - Identificacao de projetos criticos
FR57: Epic 5 - Status report por projeto
FR58: Epic 5 - Status report consolidado
FR59: Epic 5 - Status geral no report
FR60: Epic 5 - Semaforo no report
FR61: Epic 5 - Ultimas entregas no report
FR62: Epic 5 - Riscos no report
FR63: Epic 5 - Bloqueios no report
FR64: Epic 5 - Proximos marcos no report
FR65: Epic 5 - Observacoes gerais no report
FR66: Epic 5 - Revisao e ajuste do report
FR67: Epic 5 - Layout pronto para apresentacao
FR68: Epic 5 - Tela pronta para print
FR69: Epic 5 - Texto de to-dos para Teams
FR70: Epic 5 - Texto de pendencias por projeto
FR71: Epic 5 - Texto consolidado de pendencias
FR72: Epic 5 - Inclusao de tarefa, responsavel e data
FR73: Epic 5 - Copia do conteudo formatado
FR74: Epic 5 - Fonte principal de comunicacao operacional e executiva
FR75: Epic 1 - Inicializacao local por script
FR76: Epic 1 - Operacao offline
FR77: Epic 1 - Persistencia local
FR78: Epic 1 - Persistencia entre sessoes
FR79: Epic 1 - Armazenamento relacional local
FR80: Epic 1 - Base local para evolucao futura de contexto

## Epic List

### Epic 1: Bootstrap Local e Cadastro Base do Portfolio
Entregar uma aplicacao local utilizavel, com inicializacao sem privilegios administrativos e capacidade de cadastrar a estrutura base do portfolio em `Fabricas` e `Projetos`.
**FRs covered:** FR1, FR2, FR3, FR4, FR11, FR12, FR13, FR14, FR15, FR16, FR75, FR76, FR77, FR78, FR79, FR80

### Epic 2: Operacao do Projeto no Dia a Dia
Permitir acompanhar e atualizar o trabalho operacional de cada projeto por meio de tarefas, backlog, anotacoes de daily, historico e visao 360 do projeto.
**FRs covered:** FR17, FR18, FR21, FR22, FR23, FR24, FR25, FR27, FR28, FR29, FR30, FR31, FR32, FR33, FR34, FR35, FR36, FR37, FR38, FR39, FR40, FR41, FR42, FR43, FR44

### Epic 3: Riscos, Bloqueios e Saude do Projeto
Dar ao usuario capacidade de registrar riscos e bloqueios, acompanhar marcos atrasados e visualizar a saude do projeto por semaforo.
**FRs covered:** FR26, FR45, FR46, FR47, FR48, FR49, FR50, FR51, FR52, FR53, FR54, FR55, FR56

### Epic 4: Cockpit de Portfolio e Visoes Consolidadas
Entregar a experiencia principal de leitura gerencial do portfolio, com dashboard inicial, filtros, agrupamentos e identificacao rapida de prioridades e excecoes.
**FRs covered:** FR5, FR6, FR7, FR8, FR9, FR10, FR19, FR20

### Epic 5: Reporting Executivo e Compartilhamento de Acoes
Permitir gerar status reports por projeto ou conjuntos de projetos e produzir saidas prontas para comunicacao executiva e operacional, incluindo `to-dos` para `Teams`.
**FRs covered:** FR57, FR58, FR59, FR60, FR61, FR62, FR63, FR64, FR65, FR66, FR67, FR68, FR69, FR70, FR71, FR72, FR73, FR74

<!-- Repeat for each epic in epics_list (N = 1, 2, 3...) -->

## Epic 1: Bootstrap Local e Cadastro Base do Portfolio

Entregar uma aplicacao local utilizavel, com inicializacao sem privilegios administrativos e capacidade de cadastrar a estrutura base do portfolio em `Fabricas` e `Projetos`.

### Story 1.1: Bootstrap do Repositorio e Stack Local

As a gerente de projetos,
I want inicializar o repositorio com frontend, backend e scripts locais,
So that eu possa executar a aplicacao no meu ambiente sem privilegios administrativos.

**Acceptance Criteria:**

**Given** um workspace vazio do projeto
**When** eu executar a story de bootstrap
**Then** devem existir as pastas `frontend/`, `backend/` e os scripts locais `.bat` definidos na arquitetura
**And** a inicializacao deve usar somente dependencias instaladas em espaco de usuario.

**Given** o backend inicializado
**When** a configuracao Python for criada
**Then** deve existir um ambiente virtual local para o backend
**And** o backend deve poder iniciar sem exigir privilegios administrativos.

### Story 1.2: Persistencia Local e Schema Inicial

As a gerente de projetos,
I want ter persistencia local inicial configurada com `SQLite`,
So that meus dados de portfolio possam ser armazenados entre sessoes.

**Acceptance Criteria:**

**Given** o backend inicializado
**When** a camada de banco for configurada
**Then** o sistema deve criar ou conectar a um arquivo `SQLite` local
**And** o banco deve funcionar sem dependencia de servicos externos.

**Given** a modelagem inicial do dominio
**When** a primeira migracao for aplicada
**Then** devem existir estruturas persistentes para fabricas e projetos
**And** a estrategia de migracao deve permanecer compativel com execucao local.

### Story 1.3: Cadastro e Listagem de Fabricas

As a gerente de projetos,
I want cadastrar, editar e visualizar fabricas,
So that eu possa organizar meu portfolio por agrupamentos de negocio.

**Acceptance Criteria:**

**Given** a aplicacao em funcionamento
**When** eu cadastrar uma fabrica com os campos obrigatorios
**Then** a fabrica deve ser persistida localmente
**And** deve aparecer na listagem de fabricas.

**Given** uma fabrica existente
**When** eu editar suas informacoes
**Then** as alteracoes devem ser salvas
**And** a listagem deve refletir o estado atualizado.

### Story 1.4: Cadastro e Edicao de Projetos

As a gerente de projetos,
I want cadastrar, editar e encerrar projetos vinculados a fabricas,
So that eu possa estruturar o portfolio com contexto minimo de gestao.

**Acceptance Criteria:**

**Given** uma fabrica cadastrada
**When** eu criar um projeto com nome, tipo, prioridade, prazo macro e status
**Then** o projeto deve ser vinculado a uma fabrica
**And** deve ser salvo com seus dados principais.

**Given** um projeto existente
**When** eu editar ou encerrar esse projeto
**Then** o sistema deve persistir a alteracao
**And** o projeto deve aparecer corretamente como ativo ou encerrado.

### Story 1.5: Navegacao Base do Portfolio para Projetos

As a gerente de projetos,
I want visualizar projetos agrupados por fabrica e navegar ate um projeto,
So that eu possa acessar rapidamente o contexto operacional de cada item do portfolio.

**Acceptance Criteria:**

**Given** fabricas e projetos cadastrados
**When** eu abrir a visao base do portfolio
**Then** devo ver projetos agrupados por fabrica
**And** devo conseguir abrir o detalhe de um projeto a partir dessa listagem.

## Epic 2: Operacao do Projeto no Dia a Dia

Permitir acompanhar e atualizar o trabalho operacional de cada projeto por meio de tarefas, backlog, anotacoes de daily, historico e visao 360 do projeto.

### Story 2.1: Registro e Atualizacao de Tarefas

As a gerente de projetos,
I want cadastrar e editar tarefas de um projeto,
So that eu possa acompanhar backlog e execucao operacional.

**Acceptance Criteria:**

**Given** um projeto existente
**When** eu cadastrar uma tarefa com titulo, responsavel, data alvo, prioridade e status
**Then** a tarefa deve ser vinculada ao projeto
**And** deve ser exibida na lista operacional do projeto.

**Given** uma tarefa existente
**When** eu editar seu status, prazo ou responsavel
**Then** o sistema deve salvar as alteracoes
**And** a tarefa deve refletir o novo estado na consulta do projeto.

### Story 2.2: Backlog Operacional e Pendencias por Projeto

As a gerente de projetos,
I want visualizar tarefas pendentes, em andamento, concluidas e atrasadas,
So that eu possa entender rapidamente o trabalho operacional do projeto.

**Acceptance Criteria:**

**Given** um projeto com tarefas em diferentes estados
**When** eu abrir a lista operacional do projeto
**Then** devo ver backlog e pendencias em uma unica visao
**And** devo identificar tarefas atrasadas e prioritarias.

**Given** uma tarefa concluida
**When** eu marcar sua conclusao
**Then** ela deve mudar de estado corretamente
**And** continuar disponivel para consulta historica.

### Story 2.3: Marcos e Cronograma Macro do Projeto

As a gerente de projetos,
I want registrar marcos padrao e suas datas,
So that eu possa acompanhar o cronograma macro e o proximo passo real do projeto.

**Acceptance Criteria:**

**Given** um projeto existente
**When** eu definir as datas dos marcos padrao
**Then** o sistema deve persistir os marcos `Mapeamento`, `Solucao`, `SP0`, `Desenvolvimento`, `Testes`, `Homologacao` e `Rollout`
**And** deve exibir o proximo marco e sua data.

**Given** um projeto com marcos definidos
**When** eu consultar o cronograma macro
**Then** devo visualizar a sequencia dos marcos
**And** o proximo passo deve estar associado ao proximo marco planejado.

### Story 2.4: Anotacoes de Daily e Historico Cronologico

As a gerente de projetos,
I want registrar anotacoes datadas de daily e atualizacoes rapidas,
So that eu possa manter um historico vivo do projeto durante as reunioes.

**Acceptance Criteria:**

**Given** um projeto existente
**When** eu registrar uma anotacao de daily com data e conteudo
**Then** a anotacao deve ser salva no projeto
**And** deve aparecer em ordem cronologica.

**Given** varias anotacoes e atualizacoes operacionais
**When** eu consultar o historico do projeto
**Then** devo ver dailies e eventos recentes em uma mesma linha do tempo
**And** o historico deve apoiar leitura rapida do que mudou.

### Story 2.5: Visao 360 do Projeto

As a gerente de projetos,
I want visualizar uma tela 360 do projeto,
So that eu possa entender em um unico lugar o estado operacional e contextual do trabalho.

**Acceptance Criteria:**

**Given** um projeto com tarefas, marcos e anotacoes
**When** eu abrir a visao 360 do projeto
**Then** devo ver tarefas, marcos, historico, ultimas atividades e observacoes relevantes
**And** a tela deve consolidar o contexto sem exigir navegacao excessiva.

**Given** atividades concluidas recentemente
**When** eu consultar a visao 360
**Then** devo identificar rapidamente o que avancou
**And** devo conseguir relacionar esses avancos ao estado atual do projeto.

## Epic 3: Riscos, Bloqueios e Saude do Projeto

Dar ao usuario capacidade de registrar riscos e bloqueios, acompanhar marcos atrasados e visualizar a saude do projeto por semaforo.

### Story 3.1: Cadastro e Gestao de Riscos

As a gerente de projetos,
I want cadastrar e atualizar riscos por projeto,
So that eu possa acompanhar ameacas antes que se convertam em problema real.

**Acceptance Criteria:**

**Given** um projeto existente
**When** eu registrar um risco com descricao e estado
**Then** o risco deve ser salvo e vinculado ao projeto
**And** deve aparecer na visao do projeto e do portfolio.

**Given** um risco existente
**When** eu atualizar seu estado
**Then** a mudanca deve ser persistida
**And** as leituras consolidadas devem refletir o risco atualizado.

### Story 3.2: Cadastro e Gestao de Bloqueios

As a gerente de projetos,
I want cadastrar e atualizar bloqueios separadamente de riscos,
So that eu possa distinguir o que e ameaca do que ja esta impedindo a execucao.

**Acceptance Criteria:**

**Given** um projeto existente
**When** eu registrar um bloqueio
**Then** ele deve ser salvo como registro distinto de risco
**And** deve aparecer como impedimento ativo do projeto.

**Given** um bloqueio existente
**When** eu alterar seu estado
**Then** o sistema deve atualizar o bloqueio corretamente
**And** a visao do projeto deve refletir o novo estado.

### Story 3.3: Regras de Saude e Semaforo do Projeto

As a gerente de projetos,
I want que o sistema classifique a saude do projeto por semaforo,
So that eu possa identificar rapidamente projetos sob controle ou em risco.

**Acceptance Criteria:**

**Given** um projeto sem risco ativo e sem atraso de marco
**When** a saude do projeto for calculada
**Then** o projeto deve ser classificado como `verde`
**And** essa classificacao deve ser exibida de forma consistente.

**Given** um projeto com risco ativo ou atencao relevante
**When** a saude do projeto for calculada
**Then** o projeto deve ser classificado como `amarelo`
**And** a regra deve ser aplicada no backend.

**Given** um projeto com marco atrasado ou bloqueio critico
**When** a saude do projeto for calculada
**Then** o projeto deve ser classificado como `vermelho`
**And** a classificacao deve ser reutilizada nas visoes de portfolio e report.

### Story 3.4: Leitura Consolidada de Riscos e Projetos Criticos

As a gerente de projetos,
I want visualizar riscos ativos e projetos criticos de forma consolidada,
So that eu possa priorizar atencao no portfolio.

**Acceptance Criteria:**

**Given** projetos com riscos, bloqueios ou atrasos
**When** eu consultar a leitura consolidada de risco
**Then** devo ver os riscos ativos por projeto
**And** devo identificar rapidamente projetos que exigem atencao imediata.

## Epic 4: Cockpit de Portfolio e Visoes Consolidadas

Entregar a experiencia principal de leitura gerencial do portfolio, com dashboard inicial, filtros, agrupamentos e identificacao rapida de prioridades e excecoes.

### Story 4.1: Dashboard Inicial com Pendencias e Riscos

As a gerente de projetos,
I want abrir a aplicacao e ver pendencias e riscos do portfolio,
So that eu possa iniciar o dia entendendo o que precisa de atencao.

**Acceptance Criteria:**

**Given** projetos com tarefas e riscos cadastrados
**When** eu abrir a tela inicial
**Then** devo ver uma visao consolidada de `to-dos` pendentes
**And** abaixo dela devo ver os riscos ativos do portfolio.

### Story 4.2: Portfolio Agrupado, Filtros e Navegacao

As a gerente de projetos,
I want filtrar e agrupar o portfolio por criterios de gestao,
So that eu possa focar rapidamente nos projetos relevantes para cada contexto.

**Acceptance Criteria:**

**Given** um portfolio com varios projetos
**When** eu aplicar filtros por fabrica, area de negocio, status ou saude
**Then** a listagem deve refletir os criterios selecionados
**And** devo poder navegar para o projeto detalhado a partir do resultado filtrado.

### Story 4.3: Indicadores de Excecao no Portfolio

As a gerente de projetos,
I want visualizar proximos marcos e projetos sem atualizacao recente,
So that eu possa identificar excecoes e antecipar desvios.

**Acceptance Criteria:**

**Given** projetos com marcos e historico registrados
**When** eu consultar o cockpit de portfolio
**Then** devo identificar proximos marcos e respectivas datas
**And** devo ver quais projetos estao sem atualizacao recente.

### Story 4.4: Selecao Multipla para Analise Executiva

As a gerente de projetos,
I want selecionar multiplos projetos a partir do portfolio,
So that eu possa preparar analises e reports executivos conjuntos.

**Acceptance Criteria:**

**Given** uma lista de projetos no portfolio
**When** eu selecionar mais de um projeto
**Then** o sistema deve manter essa selecao para uso em visoes consolidadas
**And** a selecao deve ser reutilizavel no contexto de reporting.

## Epic 5: Reporting Executivo e Compartilhamento de Acoes

Permitir gerar status reports por projeto ou conjuntos de projetos e produzir saidas prontas para comunicacao executiva e operacional, incluindo `to-dos` para `Teams`.

### Story 5.1: Status Report por Projeto

As a gerente de projetos,
I want gerar uma visao de status report por projeto,
So that eu possa comunicar o estado do trabalho sem reconstruir informacoes manualmente.

**Acceptance Criteria:**

**Given** um projeto com dados operacionais cadastrados
**When** eu abrir a visao de report do projeto
**Then** devo ver status geral, semaforo, ultimas entregas, riscos, bloqueios, proximos marcos e observacoes gerais
**And** a tela deve estar organizada para leitura executiva.

### Story 5.2: Status Report Consolidado de Projetos Selecionados

As a gerente de projetos,
I want gerar uma visao consolidada de multiplos projetos,
So that eu possa reportar grupos de projetos por fabrica ou contexto de negocio.

**Acceptance Criteria:**

**Given** multiplos projetos selecionados no portfolio
**When** eu acessar a visao consolidada de report
**Then** o sistema deve apresentar uma leitura executiva conjunta dos projetos selecionados
**And** a consolidacao deve respeitar a selecao feita no portfolio.

### Story 5.3: Ajuste Manual e Layout Pronto para Print

As a gerente de projetos,
I want revisar o conteudo do report e usar uma tela pronta para print,
So that eu possa finalizar a comunicacao executiva com pouco esforco adicional.

**Acceptance Criteria:**

**Given** uma visao de report gerada
**When** eu revisar o conteudo
**Then** devo poder ajustar o report antes do uso
**And** a tela deve estar pronta para captura por `print`.

### Story 5.4: Texto de Pendencias para Teams

As a gerente de projetos,
I want gerar texto formatado de pendencias para `Teams`,
So that eu possa compartilhar acoes de forma rapida em comunicacoes operacionais.

**Acceptance Criteria:**

**Given** tarefas pendentes de um ou mais projetos
**When** eu solicitar a geracao de texto para `Teams`
**Then** o sistema deve produzir uma saida formatada com tarefa, responsavel e data
**And** eu devo conseguir copiar esse conteudo para uso externo.
