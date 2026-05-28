---
stepsCompleted:
  - step-01-init
  - step-02-discovery
  - step-02b-vision
  - step-02c-executive-summary
  - step-03-success
  - step-04-journeys
  - step-05-domain
  - step-06-innovation
  - step-07-project-type
  - step-08-scoping
  - step-09-functional
  - step-10-nonfunctional
  - step-11-polish
  - step-12-complete
inputDocuments: []
documentCounts:
  briefCount: 0
  researchCount: 0
  brainstormingCount: 0
  projectDocsCount: 0
classification:
  projectType: web_app
  domain: general
  complexity: medium
  projectContext: greenfield
workflowType: 'prd'
releaseMode: phased
---

# Product Requirements Document - 17 - Status Report

**Author:** Rafael
**Date:** 2026-04-29

## Executive Summary

Esta aplicacao e um `web app` local de uso pessoal para gestao de portfolio de projetos de `RPA` e `IA`, voltado a um gerente de projetos que precisa equilibrar operacao diaria e reporte executivo sem depender de informacoes espalhadas em multiplas fontes. O produto centraliza a gestao em uma estrutura `Fabricas > Projetos > Tarefas`, consolidando status, bloqueios, marcos, cronograma macro, ultimas atividades concluidas, proximos passos, backlog, riscos e anotacoes de dailies em uma unica visao por projeto.

O problema principal que o produto resolve e a fragmentacao do contexto de gestao. Hoje, para entender o cenario real de um projeto, e necessario buscar anotacoes, datas, tarefas e sinais de risco em lugares diferentes, o que consome tempo, reduz a clareza do status e dificulta a antecipacao de atrasos e impedimentos. A aplicacao propoe um cockpit unico de acompanhamento, onde a situacao atual do projeto pode ser entendida rapidamente e convertida em acao ou comunicacao executiva.

O resultado esperado e reduzir o esforco de consolidacao manual e aumentar a qualidade da leitura gerencial do portfolio. Quando estiver funcionando bem, a ferramenta permitira entrar em reunioes com visao completa do projeto, identificar rapidamente onde ha bloqueios, entender os proximos passos com clareza e preparar status reports com muito menos friccao.

### What Makes This Special

O diferencial do produto nao esta em substituir ferramentas genericas de tarefas, mas em consolidar, cruzar e apresentar contexto de gestao de forma imediatamente util para um gerente de projetos. Em vez de operar como um backlog isolado ou uma planilha de acompanhamento, a aplicacao conecta tarefas, marcos, riscos, dailies, ultimas entregas e proximos passos em um unico ponto de consulta.

A proposta de valor e funcionar como um `oraculo para gestao do portfolio`: uma fonte confiavel e rapida para entender onde cada projeto esta, o que avancou, o que esta travado e o que precisa acontecer a seguir. Essa visao integrada tambem alimenta um report pronto ou quase pronto por projeto, reduzindo o esforco de preparacao para comunicacoes executivas e operacionais.

O insight central do produto e que o problema real nao e falta de ferramenta para cadastrar atividades, mas falta de um cockpit que transforme dados dispersos em entendimento gerencial acionavel. O usuario nao quer apenas registrar trabalho; quer compreender o estado do projeto e agir com antecedencia sobre riscos, atrasos e prioridades.

## Project Classification

- **Project Type:** `web_app`
- **Domain:** `general`, com foco em gestao de portfolio e status reporting para projetos internos de `RPA` e `IA`
- **Complexity:** `medium`
- **Project Context:** `greenfield`

## Success Criteria

### User Success

A ferramenta sera bem-sucedida para o usuario quando permitir compreender o cenario de um projeto em menos de `2 minutos`, com clareza sobre status, bloqueios, historico recente e proximos passos. O valor central esta em reduzir o tempo de reconstrucao mental do contexto do projeto antes de uma reuniao, de uma daily ou da preparacao de um status report.

O momento de sucesso percebido acontece quando todas as principais informacoes do projeto estao organizadas em uma unica tela ou fluxo de consulta: historico facil de acessar, `to-dos` com datas e responsaveis, marcos principais, riscos, tarefas e proximos passos visiveis sem esforco adicional de consolidacao.

### Business Success

Mesmo sendo uma aplicacao de uso pessoal, o sucesso de produto sera medido pela mudanca de comportamento operacional. O principal indicador e a ferramenta passar a ser sua fonte principal para entender o estado dos projetos e preparar interacoes de gestao.

O produto estara funcionando bem quando reduzir a dependencia de anotacoes dispersas, documentos paralelos e memoria operacional. O sucesso tambem se manifesta quando a preparacao para reunioes e status reports deixa de exigir busca manual em multiplos lugares.

### Technical Success

A solucao precisa ter inicializacao simples e confiavel, acionada por `.bat` ou script local, sem friccao operacional. Os dados devem ser persistidos localmente de forma estavel, com armazenamento confiavel em `SQLite`.

Do ponto de vista tecnico, o produto so sera considerado bem-sucedido se for suficientemente simples para abrir, usar e manter como ferramenta cotidiana. A robustez pratica importa mais do que sofisticacao arquitetural neste estagio inicial.

### Measurable Outcomes

- abrir um projeto e entender seu cenario em menos de `2 minutos`
- usar a ferramenta como fonte principal de acompanhamento do portfolio apos algumas semanas de uso
- reduzir a necessidade de consultar multiplas anotacoes, mensagens e registros externos para montar o status do projeto
- manter proximos passos, responsaveis e datas visiveis e organizados em um unico ponto
- preparar reunioes e reports com menos esforco de consolidacao manual

## Product Scope

### MVP - Minimum Viable Product

- cadastro de `Fabricas`, `Projetos` e `Tarefas`
- visao 360 por projeto
- marcos padrao com datas:
  - `Mapeamento`
  - `Solucao`
  - `SP0`
  - `Desenvolvimento`
  - `Testes`
  - `Homologacao`
  - `Rollout`
- registro de riscos e bloqueios
- anotacoes de daily
- historico de ultimas atividades e avancos
- status report hibrido
- geracao de texto de `to-dos` para copiar e colar no `Teams`
- execucao local com inicializacao simples
- persistencia de dados local

### Growth Features (Post-MVP)

- dashboards mais avancados para leitura de portfolio
- visoes analiticas adicionais por fabrica, projeto, prazo e risco
- melhorias de navegacao e filtros para consulta rapida
- relatorios mais ricos e comparativos entre periodos

### Vision (Future)

- IA atuando como copiloto de gestao
- sugestoes automaticas de riscos, atrasos e pontos de atencao
- apoio a geracao de status reports mais inteligentes
- leitura assistida de proximos passos e prioridades
- recomendacoes baseadas no historico dos projetos

## User Journeys

### Jornada 1: Visao Rapida do Portfolio no Inicio do Dia

Rafael abre a ferramenta no inicio do dia ou pouco antes de uma reuniao e nao quer navegar por varias telas para reconstruir o contexto. O que ele precisa primeiro nao e uma lista extensa de projetos, mas um painel que o coloque imediatamente no centro da operacao: `to-dos` pendentes e riscos ativos.

Na abertura, ele encontra uma visao consolidada com todos os afazeres pendentes e, logo abaixo, os riscos dos projetos. Essa ordem importa porque ela responde as duas perguntas mais urgentes da gestao: `o que preciso atacar agora?` e `onde posso ter problema?`. A partir dessa leitura, ele identifica rapidamente quais projetos precisam de atencao e decide onde aprofundar.

O momento de valor acontece quando, em poucos segundos, ele sai do estado de incerteza para o estado de controle. Em vez de buscar anotacoes espalhadas, ele ja comeca o dia com uma leitura priorizada da carteira.

Capacidades reveladas por essa jornada:
- dashboard inicial com `to-dos` pendentes
- secao consolidada de riscos do portfolio
- priorizacao visual
- navegacao rapida do portfolio para o projeto

### Jornada 2: Operacao Ao Vivo Durante a Daily

Durante a `daily`, Rafael mantem a ferramenta aberta como ponto central de registro operacional. Em vez de anotar temporariamente em outro lugar para organizar depois, ele quer capturar o contexto no momento em que ele surge.

Enquanto conversa com o time, ele registra anotacoes com data, cria ou ajusta tarefas, aponta bloqueios, adiciona riscos e mantem o historico do projeto vivo. O proximo passo nao e tratado como um campo solto de texto, mas como o proximo marco e sua data, o que mantem a gestao orientada por progresso real.

O ponto critico dessa jornada e fluidez. Se registrar uma informacao for lento, a ferramenta perde espaco para anotacoes externas. Se for simples e natural, ela passa a ser o lugar oficial do acompanhamento diario.

Capacidades reveladas por essa jornada:
- area de notas de daily por projeto
- registro datado de observacoes
- criacao e atualizacao rapida de tarefas
- cadastro de riscos e bloqueios
- associacao de proximo passo ao proximo marco com data
- historico cronologico de atualizacoes

### Jornada 3: Preparacao de Status Report Executivo

Quando Rafael precisa reportar status, ele nao quer reconstruir manualmente um `PPT` a partir de fontes dispersas. Hoje esse trabalho exige selecionar projetos por area de negocio, montar apresentacao, exportar em `PDF` e enviar por email. A nova ferramenta deve reduzir drasticamente esse esforco.

Ele seleciona uma ou mais fabricas, como `A`, `B` e `C`, por exemplo as vinculadas ao `B2B`, e espera que a ferramenta gere uma visao pronta para apresentacao. Essa visao precisa reunir status, riscos, marcos, atrasos, ultimos avancos e demais informacoes relevantes em um layout que possa ser mostrado, printado ou exportado sem depender de refazer slides a cada ciclo.

O momento de valor acontece quando o sistema entrega um artefato visual pronto ou quase pronto para consumo executivo. O produto deixa de ser apenas um repositorio de dados e passa a ser um gerador de comunicacao gerencial.

Capacidades reveladas por essa jornada:
- filtro por fabrica ou area de negocio
- selecao multipla de projetos
- layout executivo pronto para apresentacao
- visao preparada para print
- exportacao pratica para compartilhamento
- consolidacao automatica de status e marcos

### Jornada 4: Identificacao de Desvio e Atencao Imediata

Nem todo projeto sai do trilho de forma explicita. Rafael precisa perceber rapidamente quando algo merece intervencao antes que o problema escale. Para isso, a ferramenta deve traduzir complexidade de acompanhamento em um sinal visual simples.

Ao olhar o projeto ou o portfolio, ele encontra uma luz de status:
- `verde`: tudo dentro do esperado
- `amarelo`: existe risco ou atencao relevante
- `vermelho`: projeto atrasado ou fora do trilho

Essa leitura precisa refletir a realidade operacional sem exigir analise longa. O sistema funciona como radar gerencial: destaca projetos com risco, atraso ou necessidade de acao e ajuda Rafael a priorizar atencao antes da proxima reuniao ou escalada.

Capacidades reveladas por essa jornada:
- semaforo de saude do projeto
- regras de classificacao por risco e atraso
- destaque visual de itens criticos
- leitura rapida de portfolio por excecao

### Journey Requirements Summary

As jornadas acima revelam que o produto precisa priorizar quatro blocos de capacidade:

- `Cockpit inicial de gestao`: dashboard com pendencias e riscos como primeira experiencia
- `Operacao em tempo real`: registro rapido de daily, tarefas, bloqueios, riscos e historico
- `Reporting executivo visual`: geracao de layout pronto para apresentar, printar ou exportar
- `Sinalizacao de saude`: semaforo simples e confiavel para leitura imediata do estado dos projetos

## Domain-Specific Requirements

### Compliance & Regulatory

Neste estagio inicial, nao ha necessidade de requisitos formais de compliance, autenticacao local ou controles regulatorios adicionais. A aplicacao sera de uso pessoal, com execucao local e sem exposicao publica planejada no MVP.

### Technical Constraints

A solucao deve operar integralmente em ambiente local, com inicializacao simples por `.bat` ou script. A persistencia de dados deve ser local e confiavel, usando `SQLite`, sem depender de servicos externos ou conectividade com internet.

A experiencia precisa privilegiar simplicidade operacional. O produto deve abrir rapidamente, manter os dados acessiveis no proprio ambiente local e evitar complexidade tecnica que aumente a friccao de uso diario.

### Integration Requirements

No MVP, nao ha necessidade de integracoes com sistemas externos. O unico requisito de comunicacao relacionado a ferramentas corporativas e a geracao de texto formatado para copiar e colar no `Teams`.

Tambem nao ha necessidade inicial de integracao com `Outlook`, `Excel`, `Jira` ou `Planner`.

### Risk Mitigations

Para o fluxo executivo, o formato inicial de compartilhamento pode ser simples: a interface deve entregar uma tela pronta para consulta e captura por `print`, sem exigir exportacao nativa para `PDF` no MVP.

Para leitura de saude do projeto, o sistema adotara uma regra inicial de semaforo:
- `verde`: sem risco ativo e sem atraso de marco
- `amarelo`: risco ativo ou atencao relevante
- `vermelho`: marco atrasado ou bloqueio critico

Essa regra serve como base inicial e podera evoluir depois com criterios adicionais.

## Web App Specific Requirements

### Project-Type Overview

O produto sera um `web app` local de uso pessoal, com foco em navegacao fluida e consulta rapida de contexto operacional e executivo. A aplicacao deve privilegiar velocidade de interacao, simplicidade de uso e baixa friccao para atualizacao continua durante o trabalho diario.

A arquitetura de experiencia deve ser orientada a `SPA`, permitindo transicoes rapidas entre visoes de portfolio, projeto, riscos, tarefas, dailies e reporting sem recarregamentos frequentes de pagina.

### Technical Architecture Considerations

A interface deve funcionar de forma confiavel no `Microsoft Edge`, assumido como navegador principal do ambiente corporativo. Nao ha necessidade de suporte ampliado a multiplos navegadores no MVP.

Nao ha requisito de `SEO`, ja que a aplicacao sera local, privada e sem objetivo de indexacao publica. Tambem nao ha necessidade de comportamento `real-time` no MVP; atualizacoes manuais e recarga orientada por acao do usuario sao suficientes, desde que a experiencia permaneca rapida e clara.

### Browser Matrix

- navegador prioritario: `Microsoft Edge`
- contexto de uso: desktop corporativo
- suporte mobile: nao prioritario no MVP
- suporte multiplataforma de navegador: fora do foco inicial

### Responsive Design

Embora o uso principal seja em desktop, a interface deve manter organizacao visual consistente e legivel em diferentes resolucoes de tela. O objetivo nao e priorizar mobile, mas evitar layouts frageis ou quebrados em janelas menores.

### Performance Targets

A experiencia deve ser suficientemente rapida para consulta e atualizacao continua durante reunioes e dailies. A abertura das telas principais, a navegacao entre projetos e o registro de informacoes devem parecer imediatos no uso cotidiano.

### Accessibility Level

No MVP, a acessibilidade deve seguir um nivel basico de boa usabilidade:
- boa legibilidade
- contraste visual adequado
- organizacao clara de informacoes
- interacao simples e previsivel

Nao ha exigencia inicial de conformidade formal, mas a interface nao deve sacrificar clareza nem dificultar o uso prolongado.

### Implementation Considerations

A implementacao deve favorecer simplicidade tecnica e estabilidade local. Como nao ha requisito de `SEO`, multiplos navegadores nem atualizacao em tempo real, o produto pode priorizar um frontend enxuto, focado em produtividade, leitura rapida e manutencao simples.

## Project Scoping & Phased Development

### MVP Strategy & Philosophy

**MVP Approach:** MVP orientado a resolver o problema principal de consolidacao de contexto e reporting com o menor conjunto de capacidades que ja torne a ferramenta util no dia a dia. O foco da primeira fase nao e amplitude funcional, mas utilidade operacional real: abrir a ferramenta, entender rapidamente o cenario, atualizar o projeto durante a `daily` e sair com uma visao pronta para acao e comunicacao.

**Resource Requirements:** implementacao enxuta, adequada a desenvolvimento individual, com stack local baseada em `Python`, `Node` e `SQLite`. O escopo tecnico do MVP deve privilegiar simplicidade de manutencao, rapidez de entrega e baixo custo operacional.

### MVP Feature Set (Phase 1)

**Core User Journeys Supported:**
- visao rapida do portfolio no inicio do dia
- operacao ao vivo durante a `daily`
- preparacao de status report executivo
- identificacao de desvio e atencao imediata

**Must-Have Capabilities:**
- cadastro de `Fabricas`, `Projetos` e `Tarefas`
- dashboard inicial com `to-dos` pendentes e riscos ativos
- visao 360 por projeto
- marcos padrao com datas:
  - `Mapeamento`
  - `Solucao`
  - `SP0`
  - `Desenvolvimento`
  - `Testes`
  - `Homologacao`
  - `Rollout`
- registro de riscos e bloqueios
- semaforo de saude do projeto
- anotacoes de `daily`
- historico de ultimas atividades e atualizacoes
- status report hibrido
- layout executivo pronto para `print`
- geracao de texto de `to-dos` para copiar e colar no `Teams`
- execucao local simples por `.bat` ou script
- persistencia local em `SQLite`

### Post-MVP Features

**Phase 2 (Post-MVP):**
- dashboards mais avancados para leitura de portfolio
- visoes analiticas por fabrica, projeto, prazo e risco
- relatorios comparativos entre periodos
- refinamentos de navegacao e leitura executiva
- melhorias de filtragem e exploracao do portfolio
- sem integracoes externas nesta fase

**Phase 3 (Expansion):**
- `IA` como copiloto de gestao
- sugestoes automaticas de riscos, atrasos e pontos de atencao
- apoio a construcao de status reports
- sugestoes de proximos passos e prioridades
- recomendacoes baseadas no historico dos projetos

### Risk Mitigation Strategy

**Technical Risks:** o principal risco tecnico e ampliar demais o MVP com camadas visuais e operacionais antes de estabilizar o nucleo do produto. A mitigacao e concentrar a primeira fase em fluxo local simples, persistencia confiavel, leitura clara e telas com alto valor imediato.

**Market Risks:** como o produto e de uso pessoal, o principal risco nao e aceitacao de mercado, mas nao virar sua fonte principal de gestao. A mitigacao e garantir que o MVP resolva os momentos mais frequentes e criticos: abrir o dia, conduzir a `daily`, entender bloqueios e preparar o report.

**Resource Risks:** o maior risco de recurso e dispersao de esforco em dashboards sofisticados, integracoes e automacoes cedo demais. A mitigacao e manter a primeira fase centrada no cockpit operacional e no reporting visual, deixando analytics avancado e `IA` para fases posteriores.

## Functional Requirements

### Portfolio Management

- FR1: O usuario pode cadastrar fabricas para organizar o portfolio.
- FR2: O usuario pode editar informacoes de uma fabrica.
- FR3: O usuario pode visualizar a lista de fabricas cadastradas.
- FR4: O usuario pode visualizar projetos agrupados por fabrica.
- FR5: O usuario pode visualizar uma visao inicial do portfolio com `to-dos` pendentes de todos os projetos.
- FR6: O usuario pode visualizar riscos ativos do portfolio em uma visao consolidada.
- FR7: O usuario pode visualizar projetos com indicacao de saude por semaforo.
- FR8: O usuario pode visualizar projetos com proximos marcos e respectivas datas.
- FR9: O usuario pode identificar projetos sem atualizacao recente.
- FR10: O usuario pode navegar da visao de portfolio para a visao detalhada de um projeto.

### Project Management

- FR11: O usuario pode cadastrar projetos vinculados a uma fabrica.
- FR12: O usuario pode editar informacoes de um projeto.
- FR13: O usuario pode visualizar projetos ativos e encerrados.
- FR14: O usuario pode arquivar ou encerrar projetos concluidos.
- FR15: O usuario pode registrar informacoes principais do projeto, incluindo nome, sponsor, cliente interno, time, tipo, prioridade e prazo macro.
- FR16: O usuario pode definir o status geral do projeto.
- FR17: O usuario pode visualizar uma visao 360 de cada projeto.
- FR18: O usuario pode consultar ultimas atividades, riscos, bloqueios, tarefas, marcos e observacoes a partir da visao 360.
- FR19: O usuario pode filtrar projetos por fabrica, area de negocio, status ou saude.
- FR20: O usuario pode selecionar um ou mais projetos para analise executiva conjunta.

### Milestones and Timeline

- FR21: O usuario pode registrar os marcos padrao do projeto.
- FR22: O usuario pode definir datas para os marcos `Mapeamento`, `Solucao`, `SP0`, `Desenvolvimento`, `Testes`, `Homologacao` e `Rollout`.
- FR23: O usuario pode atualizar datas de marcos ao longo da execucao.
- FR24: O usuario pode visualizar o proximo marco do projeto e sua data.
- FR25: O usuario pode visualizar o cronograma macro do projeto com base nos marcos.
- FR26: O usuario pode identificar marcos atrasados.
- FR27: O usuario pode relacionar a leitura de proximos passos ao proximo marco planejado.

### Task and Backlog Management

- FR28: O usuario pode cadastrar tarefas vinculadas a um projeto.
- FR29: O usuario pode editar tarefas existentes.
- FR30: O usuario pode registrar, para cada tarefa, ao menos titulo, descricao curta, responsavel, data alvo, prioridade e status.
- FR31: O usuario pode visualizar tarefas pendentes, em andamento e concluidas.
- FR32: O usuario pode consultar todas as tarefas relacionadas a um projeto.
- FR33: O usuario pode identificar tarefas atrasadas.
- FR34: O usuario pode marcar tarefas como concluidas.
- FR35: O usuario pode visualizar backlog e pendencias do projeto em uma unica lista operacional.
- FR36: O usuario pode destacar tarefas prioritarias dentro de um projeto ou do portfolio.

### Daily Notes and Project History

- FR37: O usuario pode registrar anotacoes de daily por projeto.
- FR38: O usuario pode registrar anotacoes com data.
- FR39: O usuario pode consultar anotacoes em ordem cronologica.
- FR40: O usuario pode visualizar anotacoes de daily junto ao historico geral do projeto.
- FR41: O usuario pode registrar atualizacoes operacionais rapidas durante reunioes.
- FR42: O usuario pode consultar um historico consolidado de eventos e atualizacoes do projeto.
- FR43: O usuario pode registrar ultimas atividades concluidas no projeto.
- FR44: O usuario pode visualizar rapidamente o que avancou recentemente em cada projeto.

### Risks, Blockers and Project Health

- FR45: O usuario pode cadastrar riscos de projeto.
- FR46: O usuario pode cadastrar bloqueios de projeto.
- FR47: O usuario pode tratar riscos e bloqueios como registros distintos.
- FR48: O usuario pode atualizar o estado de um risco.
- FR49: O usuario pode atualizar o estado de um bloqueio.
- FR50: O usuario pode visualizar riscos e bloqueios ativos na visao do projeto.
- FR51: O usuario pode visualizar riscos ativos em visao consolidada de portfolio.
- FR52: O sistema pode classificar a saude do projeto com semaforo.
- FR53: O sistema pode classificar um projeto como `verde` quando nao houver risco ativo nem atraso de marco.
- FR54: O sistema pode classificar um projeto como `amarelo` quando houver risco ativo ou atencao relevante.
- FR55: O sistema pode classificar um projeto como `vermelho` quando houver marco atrasado ou bloqueio critico.
- FR56: O usuario pode identificar rapidamente projetos que exigem atencao imediata.

### Executive Reporting

- FR57: O usuario pode gerar uma visao de status report por projeto.
- FR58: O usuario pode gerar uma visao executiva consolidada para multiplos projetos selecionados.
- FR59: O status report pode apresentar status geral do projeto.
- FR60: O status report pode apresentar semaforo de saude do projeto.
- FR61: O status report pode apresentar ultimas entregas ou atividades concluidas.
- FR62: O status report pode apresentar riscos ativos.
- FR63: O status report pode apresentar bloqueios ativos.
- FR64: O status report pode apresentar proximos marcos e datas.
- FR65: O status report pode apresentar observacoes gerais do projeto.
- FR66: O usuario pode revisar e ajustar o conteudo do report antes do uso.
- FR67: O usuario pode visualizar o report em layout pronto para apresentacao.
- FR68: O usuario pode usar a tela de report como base para captura por `print`.

### Communication and Action Sharing

- FR69: O usuario pode gerar texto formatado de `to-dos` para compartilhamento no `Teams`.
- FR70: O usuario pode gerar texto de pendencias a partir de um projeto especifico.
- FR71: O usuario pode gerar texto consolidado de pendencias de multiplos projetos.
- FR72: O texto gerado pode incluir tarefa, responsavel e data.
- FR73: O usuario pode copiar o conteudo formatado para uso externo.
- FR74: O usuario pode usar a ferramenta como fonte principal de comunicacao operacional e executiva, mesmo sem integracao direta com sistemas externos.

### Local Operation and Data Management

- FR75: O usuario pode iniciar a aplicacao localmente por `.bat` ou script.
- FR76: O usuario pode utilizar a aplicacao sem dependencia de internet.
- FR77: O sistema pode persistir dados localmente.
- FR78: O sistema pode manter dados de projetos, tarefas, riscos, bloqueios, marcos e anotacoes entre sessoes.
- FR79: O sistema pode operar com armazenamento relacional local para dados estruturados.
- FR80: O sistema pode manter uma base local para consulta e evolucao futura de contexto textual e historico do projeto.

## Non-Functional Requirements

### Performance

- A aplicacao deve abrir e apresentar a tela inicial sem friccao perceptivel para inicio do trabalho em ambiente local.
- A navegacao entre portfolio, projeto, tarefas, riscos, dailies e report deve responder de forma fluida em ambiente local.
- Operacoes comuns de consulta e atualizacao de dados devem ser concluidas, em condicoes normais de uso, em ate `2 segundos`.
- A geracao da visao de status report para um projeto individual deve ocorrer, em condicoes normais de uso, em ate `3 segundos`.
- A geracao da visao consolidada de multiplos projetos deve permanecer utilizavel para um portfolio pessoal sem degradacao perceptivel.

### Reliability

- A aplicacao deve manter os dados persistidos entre sessoes sem perda de informacoes cadastradas.
- O sistema deve preservar a integridade de projetos, tarefas, marcos, riscos, bloqueios e anotacoes ao encerrar e reabrir a aplicacao.
- Falhas em uma operacao de atualizacao nao devem corromper os dados ja persistidos.
- O sistema deve continuar utilizavel sem dependencia de conectividade externa.

### Security

- Os dados devem permanecer armazenados localmente no ambiente do usuario.
- O MVP nao deve depender de exposicao publica da aplicacao nem de servicos externos para operar.
- A aplicacao nao deve exigir transmissao de dados corporativos para terceiros para entregar suas capacidades centrais.
- O sistema deve limitar sua superficie de risco mantendo execucao local, sem integracoes externas no MVP.

### Accessibility

- A interface deve manter legibilidade adequada para uso prolongado em ambiente corporativo.
- A interface deve utilizar contraste visual suficiente para leitura clara de status, riscos, tarefas e marcos.
- O sistema deve apresentar organizacao visual clara das informacoes prioritarias na tela.
- A navegacao principal deve ser previsivel e consistente entre as visoes do produto.

### Maintainability

- A aplicacao deve poder ser iniciada por `.bat` ou script simples, com processo de uso e manutencao compativel com ambiente local individual.
- A solucao deve manter arquitetura suficientemente simples para evolucao incremental do MVP para dashboards avancados e capacidades futuras de IA.
- O armazenamento estruturado deve permanecer compativel com persistencia local em `SQLite`.
- O produto deve permitir evolucao futura de contexto textual e historico utilizando base vetorial local, sem comprometer o funcionamento do MVP.
