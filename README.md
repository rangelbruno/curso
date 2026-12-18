# Plataforma de Cursos em Engenharia de Software e Ciência da Computação (PT-BR)

Este repositório reúne **dez trilhas completas** em Português do Brasil com módulos teóricos em Markdown, diagramas arquiteturais, laboratórios interativos, simuladores e templates práticos em uma plataforma web única (React + Vite + TypeScript).

**Acesse online:** [curso.rangelbruno.org](https://curso.rangelbruno.org) (não precisa instalar nada).

> A geração de aula com o OpenMAIC só funciona rodando o projeto na sua máquina. No site online, o resto do curso funciona normalmente.

---

## Trilha 1 — Repensando as Melhores Práticas do Claude Code

> Recriado e expandido a partir da palestra **"Rethinking Claude Code Best Practices"**, ministrada por **Lydia Hallie** (*Member of Technical Staff* na Anthropic, time do Claude Code) no **AI Engineer CODE 2026**.

| Responsabilidade Antiga (Humano no Loop) | Onde Fica Agora |
| :--- | :--- |
| **Direcionar** o agente passo a passo | **Modelo** (ex.: Opus 5.5 / Fable 5.2) |
| **Aprovar** cada comando manualmente | **Auto Mode** (classificador + regras) |
| **Restringir / Dizer não** ao que não pode ocorrer | **Deny Rules** (harness) + **Sandbox / Nuvem** (ambiente) |
| **Verificar** o resultado linha a linha | **Testes, Hooks e CI** |
| **Iniciar e acompanhar** cada sessão | **Orquestrador** (ex.: *Claude Code Projects*) |

### Módulos — Claude Code (`modulos/`)
1. [Módulo 01 — O Novo Modelo Mental: Saindo do Loop com Segurança](modulos/01-introducao-e-novo-modelo-mental.md)
2. [Módulo 02 — Enxugando o `CLAUDE.md` e Auditando Prompts](modulos/02-enxugando-o-claudemd-e-prompt-audit.md)
3. [Módulo 03 — Auto Mode vs. Deny Rules: Classificação não é Garantia](modulos/03-auto-mode-vs-deny-rules.md)
4. [Módulo 04 — Sandbox no SO e Sessões na Nuvem](modulos/04-sandbox-e-sessoes-na-nuvem.md)
5. [Módulo 05 — Verificação em Checkpoints e Hooks (`exit 2`)](modulos/05-verificacao-checkpoints-e-hooks.md)
6. [Módulo 06 — CI Compartilhado, Revisão em Camadas e Orquestração](modulos/06-ci-revisao-e-orquestracao.md)
7. [Módulo 07 — Plano Prático de Adoção em 4 Passos](modulos/07-guia-pratico-de-adocao.md)

### Templates Prontos (`templates/`)
- [`templates/CLAUDE.md.exemplo`](templates/CLAUDE.md.exemplo)
- [`templates/settings.json.exemplo`](templates/settings.json.exemplo)
- [`templates/hooks-settings.json.exemplo`](templates/hooks-settings.json.exemplo)
- [`templates/hooks/check-tests-exit2.sh`](templates/hooks/check-tests-exit2.sh)

---

## Trilha 2 — System Design (Roadmap HLD)

> Traduzido, adaptado e transformado em plataforma interativa a partir de **[One-stop System Design Resource](https://github.com/abhishekgoyal17/one-stop-system-design-resource)** por **Engineering Atlas** ([engineering-atlas.in](https://engineering-atlas.in/)) sob licença **[CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)** (uso educacional não comercial com atribuição).

### Módulos — Roadmap HLD (`modulos/system-design/`)
1. [Parte I — Fundamentos de Engenharia (Caps. 01 a 06)](modulos/system-design/01-fundamentos-de-engenharia.md)
2. [Parte II — Princípios Centrais e Estimativas (Caps. 07 a 13b)](modulos/system-design/02-principios-e-estimativas.md)
3. [Parte III — Building Blocks Essenciais (Caps. 14 a 24b)](modulos/system-design/03-blocos-de-construcao.md)
4. [Parte IV — Engenharia de Sistemas Distribuídos (Caps. 25 a 34)](modulos/system-design/04-sistemas-distribuidos.md)
5. [Parte V — Resiliência, Recuperação e Produção (Caps. 35 a 46)](modulos/system-design/05-resiliencia-e-producao.md)
6. [Parte VI — Padrões de Arquitetura (Caps. 47 a 53)](modulos/system-design/06-padroes-de-arquitetura.md)
7. [Parte VII — 76 Problemas Clássicos & Soluções](modulos/system-design/07-problemas-e-solucoes.md)
8. [Parte VIII — Preparação para Entrevistas, Planos e Números](modulos/system-design/08-preparacao-entrevistas-e-referencia.md)

---

## Trilha 3 — 28 Casos Práticos (System Design Notes)

> Adaptado a partir de **[liquidslr/system-design-notes](https://github.com/liquidslr/system-design-notes)** (notas de estudo baseadas em *System Design Interview — Vol. 1 & 2*).

### Módulos — 28 Capítulos (`modulos/system-design-notes/`)
1. [Caps. 01–03 — Escala (0 a Milhões), Estimativas e Framework](modulos/system-design-notes/01-escala-estimativas-e-framework.md)
2. [Caps. 04–07 — Rate Limiter, Consistent Hashing, KV Store & Snowflake](modulos/system-design-notes/02-blocos-centrais.md)
3. [Caps. 08–11 — URL Shortener, Web Crawler, Notificações & News Feed](modulos/system-design-notes/03-sistemas-web-classicos.md)
4. [Caps. 12–15 — Chat, Autocomplete, YouTube & Google Drive](modulos/system-design-notes/04-tempo-real-busca-e-midia.md)
5. [Caps. 16–19 — Proximity, Nearby Friends, Google Maps & Kafka](modulos/system-design-notes/05-geo-e-mensageria.md)
6. [Caps. 20–24 — Métricas, Ad Clicks, Hotel, Email & S3](modulos/system-design-notes/06-observabilidade-dados-reservas-s3.md)
7. [Caps. 25–28 — Leaderboard, Pagamentos, Carteira Digital & Bolsa](modulos/system-design-notes/07-reservas-storage-e-fintech.md)

---

## Trilha 4 — Ciência da Computação (OSSU CS BR / Universidade Brasileira Livre)

> Integrado a partir de **[ossu/computer-science-br](https://github.com/ossu/computer-science-br)** e **[Universidade-Livre/ciencia-da-computacao](https://github.com/Universidade-Livre/ciencia-da-computacao)** sob licença **MIT** (diretrizes SBC e UFRGS).

### Módulos — Currículo Completo (`modulos/ossu-cs-br/`)
0. [Guia Inicial — Ciência da Computação Autodidata, Método de Estudo & Git](modulos/ossu-cs-br/00-fundamentos-e-metodo-de-estudo.md)
1. [1ª Etapa — Bases de Hardware, Matemática Discreta, Linguagens e Python I](modulos/ossu-cs-br/01-etapa-01-bases-computacao-e-matematica.md)
2. [2ª Etapa — Cálculo I, Álgebra Linear I, Estruturas de Dados, Python II e POO](modulos/ossu-cs-br/02-etapa-02-calculo-estruturas-e-poo.md)
3. [3ª Etapa — Algoritmos em Grafos, Arquitetura I, Estatística, Cálculo II e Haskell](modulos/ossu-cs-br/03-etapa-03-grafos-arquitetura-e-paradigma-funcional.md)
4. [4ª Etapa — Análise de Algoritmos, Métodos Numéricos, Banco de Dados, Arquitetura II e Prolog](modulos/ossu-cs-br/04-etapa-04-algoritmos-bd-arquitetura-e-logica.md)
5. [5ª Etapa — Redes, Engenharia de Software, Sistemas Operacionais, Otimização e Gráfica](modulos/ossu-cs-br/05-etapa-05-redes-engenharia-so-e-grafica.md)
6. [6ª Etapa — Linguagens Formais, IA, Sistemas Distribuídos, Teoria dos Grafos e Cálculo III](modulos/ossu-cs-br/06-etapa-06-automatos-ia-distribuidos-e-calculo-iii.md)
7. [7ª Etapa — Teoria da Computação, Deep Learning, Compiladores, Quântica e Pesquisa](modulos/ossu-cs-br/07-etapa-07-teoria-deep-learning-compiladores-e-quantica.md)
8. [Especializações, Eletivas, Cursos Extras e Próximos Passos](modulos/ossu-cs-br/08-especializacoes-eletivas-e-proximo-passo.md)

---

## Trilha 5 — Fundamentos de IA em 9 Janelas (Calendário da IA)

> Adaptado para Português do Brasil a partir da ideia do **[AI Advent Calendar](https://ai-advent-calendar.replit.app/)**, trazendo a **Casa das 9 Janelas** interativa, diagramas visuais e um **Laboratório de IA** prático (Tokenizador, Janela de Contexto, Busca Semântica e Tool Calling + MCP).

### Módulos — Calendário da IA (`modulos/ai-advent/`)
1. [Janela 01 — RAG: Busca + Geração](modulos/ai-advent/01-rag.md)
2. [Janela 02 — Inferência: O Momento de Fazer Sentido](modulos/ai-advent/02-inference.md)
3. [Janela 03 — Embeddings: Significado com Coordenadas](modulos/ai-advent/03-embeddings.md)
4. [Janela 04 — Janela de Contexto: A Mesa de Trabalho do Modelo](modulos/ai-advent/04-context-window.md)
5. [Janela 05 — Tokens: Os Pequenos Blocos de Construção](modulos/ai-advent/05-tokens.md)
6. [Janela 06 — Busca Semântica: Buscar pelo que Você Quer Dizer](modulos/ai-advent/06-semantic-search.md)
7. [Janela 07 — MCP: Uma Tomada Comum para Ferramentas de IA](modulos/ai-advent/07-mcp.md)
8. [Janela 08 — Modelos: Diferentes Tipos de Mentes](modulos/ai-advent/08-models.md)
9. [Janela 09 — Tool Calling: Quando a IA Dá um Passo](modulos/ai-advent/09-tool-calling.md)

### Recursos Interativos na Plataforma Web
- **35 diagramas SVG** (Engineering Atlas) + **27 diagramas arquiteturais** dos 28 casos práticos
- **Calculadoras Back-of-the-Envelope & Disponibilidade** + **Simuladores de Decisões** (Claude Code e System Design)
- **Catálogo filtrável dos 76 Problemas** + **Explorador detalhado dos 28 Capítulos** (APIs, schemas, deep dives e referências)
- **Planos de Estudo (2 / 6 / 12 semanas)**, **Apêndice de Números** e **Glossário pesquisável**
- **Integração com OpenMAIC (`openmaic/`)**: gere salas de aula interativas multi-agente (professor + colegas IA, quadro branco e quiz) a partir de qualquer módulo diretamente na plataforma (**OpenMAIC Studio** ou botão dentro de cada módulo)

---

## Trilha 6 — 11 Conceitos de System Design (básico → avançado)

> Baseada em **Designing Data-Intensive Applications, 2ª ed.** (Martin Kleppmann e Chris Riccomini, O'Reilly, 2026). Páginas citadas da edição em português, *Projetando Aplicações com Uso Intensivo de Dados* (Novatec). Texto, diagramas e simuladores são material original.

### Módulos — 11 Conceitos (`modulos/sd-11-conceitos/`)
Os `.md` são gerados a partir de `src/data/sd11Data.ts` com `node scripts/gerar-md-sd11.ts`. Edite o arquivo de dados, não os `.md`.

| Nível | Conceitos |
| :--- | :--- |
| Básico | 01 Todo sistema segue o mesmo diagrama • 02 Confiabilidade, escalabilidade e manutenibilidade • 03 Por que os sistemas falham |
| Intermediário | 04 Entregar sem quebrar produção • 05 Escalar horizontalmente • 06 SQL ou NoSQL? Conte os JOINs • 07 Transações: o caixa eletrônico |
| Avançado | 08 Índices • 09 Árvores LSM × árvores B • 10 O banco certo para cada pergunta • 11 Como os serviços se comunicam |

- [Plano e mapa de referências](modulos/sd-11-conceitos/00-referencias-e-plano.md)
- [Índice dos módulos](modulos/sd-11-conceitos/README.md)

### Na plataforma
- **Mapa da trilha** com os 3 níveis
- **11 diagramas** (um por conceito) e **quiz** em cada módulo
- **Laboratório com 11 simuladores**: derrubar peças, percentis, retentativas, deploy canário, escala, JOINs, caixa eletrônico passo a passo, índice, LSM × B-tree, banco certo, cadeia síncrona × fila e idempotência
- **Bibliografia comentada** (33 referências, filtro por conceito e por grátis)

---

## Trilha 7 — Como Falar (Patrick Winston, MIT)

> Baseada na aula **[How To Speak](https://ocw.mit.edu/courses/res-tll-005-how-to-speak-january-iap-2018/)**, de **Patrick Winston**, publicada pelo **MIT OpenCourseWare** sob licença **[CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)**. Texto próprio em PT-BR, com citações traduzidas da transcrição.

### Módulos — A aula (`modulos/como-falar/`)
Os `.md` são gerados a partir de `src/data/howToSpeakData.ts` com `node scripts/gerar-md-como-falar.ts`. Edite o arquivo de dados, não os `.md`.

1. [A fórmula e como começar](modulos/como-falar/01-a-formula-e-como-comecar.md)
2. [Quatro heurísticas](modulos/como-falar/02-quatro-heuristicas.md)
3. [Hora, lugar, quadro e objetos](modulos/como-falar/03-hora-lugar-quadro-e-objetos.md)
4. [Os crimes dos slides](modulos/como-falar/04-os-crimes-dos-slides.md)
5. [Informar e inspirar](modulos/como-falar/05-informar-e-inspirar.md)
6. [Persuadir e ser lembrado](modulos/como-falar/06-persuadir-e-ser-lembrado.md)
7. [Como terminar](modulos/como-falar/07-como-terminar.md)

### Na plataforma
- **Quiz** em cada módulo
- **Checklist do Palestrante** (19 itens, cada um ligado ao módulo de origem) e **estrela de Winston** para preencher com a sua ideia

---

## Trilha 8 — OverTheWire Wargames (PT-BR)

> Guia de estudo em Português do Brasil baseado em **[OverTheWire: Wargames](https://overthewire.org/wargames/)**. Respeitando as [regras da comunidade](https://overthewire.org/rules/), não publicamos senhas de níveis nem spoilers diretos.

### Módulos — OverTheWire (`modulos/overthewire/`)
Os `.md` são gerados a partir de `src/data/overTheWireData.ts` com `node scripts/gerar-md-overthewire.ts`. Edite o arquivo de dados, não os `.md`.

1. [Mapa, Regras e SSH](modulos/overthewire/01-mapa-regras-e-ssh.md)
2. [Bandit 0–13: Arquivos e Pipes](modulos/overthewire/02-bandit-0-13-arquivos-e-pipes.md)
3. [Bandit 14–25: Redes, SetUID e Cron](modulos/overthewire/03-bandit-14-25-redes-setuid-e-cron.md)
4. [Bandit 26–33: Escapes e Git](modulos/overthewire/04-bandit-26-33-escapes-e-git.md)
5. [Natas: Segurança Web](modulos/overthewire/05-natas-seguranca-web.md)
6. [Krypton: Criptoanálise](modulos/overthewire/06-krypton-criptoanalise.md)
7. [Leviathan & Binários](modulos/overthewire/07-leviathan-binarios.md)
8. [Avançados & Arquivo HES](modulos/overthewire/08-avancados-arquivo-hes.md)

### Na plataforma
- **Explorador de Wargames** com roteiro oficial interativo, filtros por categoria, busca instantânea, gerador de comando SSH/URL por nível e rastreador local de progresso
- **Bancada Prática & Cifras**: construtor SSH (com suporte a `-i`, `IPQoS` e `-t /bin/sh`), decodificador Base64, César/ROT13 com força bruta de 26 rotações, Vigenère, Hex ↔ Texto, analisador de frequência (Krypton) e guia rápido de comandos
- **4 diagramas SVG** e **quiz** em cada módulo

---

## Trilha 9 — Introdução a Large Language Models (Google Skills, PT-BR)

> Baseada no curso **[Introduction to Large Language Models](https://www.skills.google/paths/118/course_templates/539)** do **Google Skills** (trilha *Beginner: Introduction to Generative AI*). Texto didático, diagramas, exemplos e laboratório desenvolvidos em Português do Brasil.

### Módulos — Introdução a LLMs (`modulos/google-llm/`)
Os `.md` são gerados a partir de `src/data/googleLlmData.ts` com `node scripts/gerar-md-google-llm.ts`. Edite o arquivo de dados, não os `.md`.

1. [O que são LLMs](modulos/google-llm/01-o-que-sao-llms.md)
2. [Pré-treino e Fine-tuning](modulos/google-llm/02-pre-treino-e-fine-tuning.md)
3. [Casos de Uso Práticos](modulos/google-llm/03-casos-de-uso-praticos.md)
4. [Prompt Design e Parâmetros](modulos/google-llm/04-prompt-design-e-parametros.md)
5. [Prompt Tuning e PETM](modulos/google-llm/05-prompt-tuning-e-petm.md)
6. [Google Cloud e Vertex AI](modulos/google-llm/06-google-cloud-e-vertex-ai.md)

### Na plataforma
- **Laboratório de Prompts & Ajuste**: bancada interativa para comparar Zero-Shot, One-Shot e Few-Shot com variação de Temperature, Top-P e Top-K (incluindo snippet equivalente do Google GenAI SDK), comparador de cenários (**Prompt Design × Prompt Tuning × Fine-Tuning**) e glossário filtrável de 12 termos
- **6 diagramas SVG** e **quiz** em cada módulo

---

## Trilha 10 — Playbook de Habilidades em IA (Google Cloud, PT-BR)

> Baseada no guia **[The AI skills playbook](https://services.google.com/fh/files/misc/the-ai-skills-playbook.pdf)** (*Your guide to building an AI-ready workforce*) do **Google Cloud**. Texto didático, diagramas, diagnóstico interativo e catálogo dos 10 cursos desenvolvidos em Português do Brasil.

### Módulos — AI Skills Playbook (`modulos/ai-skills/`)
Os `.md` são gerados a partir de `src/data/aiSkillsData.ts` com `node scripts/gerar-md-ai-skills.ts`. Edite o arquivo de dados, não os `.md`.

1. [Estratégia e Panorama](modulos/ai-skills/01-estrategia-e-panorama.md)
2. [Passo 01: Linha de Base](modulos/ai-skills/02-passo-01-linha-de-base.md)
3. [Passo 02: IA no Fluxo](modulos/ai-skills/03-passo-02-ia-no-fluxo.md)
4. [Passo 03: Confiança](modulos/ai-skills/04-passo-03-confianca.md)
5. [Passo 04: Ensino Flexível](modulos/ai-skills/05-passo-04-ensino-flexivel.md)
6. [Passo 05: Marcos e Badges](modulos/ai-skills/06-passo-05-marcos-e-badges.md)

### Na plataforma
- **Laboratório de Estratégia & Adoção em IA**: simulador de prontidão (Baseline) com geração automática de plano 30–60–90 dias copiável em Markdown, catálogo filtrável dos 10 cursos oficiais do playbook (Google Skills e Grow with Google), checklist persistente dos 10 lembretes (*Remember to*) e tabela de benchmarks de pesquisa
- **6 diagramas SVG** e **quiz** em cada módulo

---

## Integração com OpenMAIC (`openmaic/`)

O [THU-MAIC/OpenMAIC](https://github.com/THU-MAIC/OpenMAIC) é **opcional** e **não faz parte deste repositório** (a pasta `openmaic/` está no `.gitignore`). Sem ele, a plataforma funciona normalmente; só os botões de "Gerar Aula Multi-Agente" ficam indisponíveis.

Para usar a integração, clone o OpenMAIC dentro da pasta do projeto e siga a instalação dele:

```bash
git clone https://github.com/THU-MAIC/OpenMAIC.git openmaic
```

- **Plataforma de Cursos (Vite)**: `http://localhost:5173` (proxy `/openmaic-api` → `http://127.0.0.1:3200/api`; mude com a variável `VITE_OPENMAIC_PROXY_TARGET`)
- **OpenMAIC**: `http://localhost:3200`
- **Modelos de IA**: configure na interface do OpenMAIC (**Settings → Model Services**) ou no `.env.local` dele. Nunca versione esse arquivo.

---

## Como Rodar a Plataforma Web

Para subir a plataforma (e o OpenMAIC, se ele estiver clonado em `openmaic/` com um script `start-openmaic.sh`):

```bash
./start.sh
```

Ou apenas o frontend Vite:

```bash
npm install
npm run dev
```

Para gerar a versão de produção:

```bash
npm run build
npm run preview
```

---

## Deploy em uma VPS (Nginx)

A plataforma é um site estático. O build gera a pasta `dist/`, e o Nginx serve esses arquivos. A VPS não precisa de Node.

A versão online ([curso.rangelbruno.org](https://curso.rangelbruno.org)) roda assim. Nos exemplos abaixo, troque `usuario@seu-servidor` e `curso.seudominio.com` pelos seus valores.

### 1. DNS

Crie um registro `A` com o nome do subdomínio apontando para o IP da VPS. Exemplo: `curso` → `203.0.113.10`.

### 2. Primeiro deploy

1. Gere o build na sua máquina:

   ```bash
   npm install
   npm run build
   ```

2. Crie a pasta na VPS e envie os arquivos:

   ```bash
   ssh usuario@seu-servidor 'sudo mkdir -p /var/www/curso && sudo chown $USER /var/www/curso'
   rsync -az --delete dist/ usuario@seu-servidor:/var/www/curso/
   ```

3. Crie `/etc/nginx/sites-available/curso` na VPS:

   ```nginx
   server {
       listen 80;
       listen [::]:80;
       server_name curso.seudominio.com;

       root /var/www/curso;
       index index.html;

       # SPA: rota desconhecida volta para o index.html
       location / {
           try_files $uri $uri/ /index.html;
       }

       # index.html sem cache, para o navegador pegar o build novo
       location = /index.html {
           add_header Cache-Control "no-cache";
       }

       # arquivos com hash no nome: cache longo
       location /assets/ {
           expires 1y;
           add_header Cache-Control "public, immutable";
           try_files $uri =404;
       }

       # o OpenMAIC só existe no ambiente local
       location /openmaic-api/ {
           return 404;
       }
   }
   ```

4. Ative o site e recarregue o Nginx:

   ```bash
   sudo ln -s /etc/nginx/sites-available/curso /etc/nginx/sites-enabled/curso
   sudo nginx -t && sudo systemctl reload nginx
   ```

5. Ative o HTTPS com o [Certbot](https://certbot.eff.org/). Ele também renova o certificado sozinho:

   ```bash
   sudo certbot --nginx -d curso.seudominio.com --redirect
   ```

### 3. Atualizar o site

Depois do primeiro deploy, não precisa mexer no Nginx. Basta gerar o build e enviar de novo:

```bash
npm run build
rsync -az --delete dist/ usuario@seu-servidor:/var/www/curso/
```

> A geração de aula com o OpenMAIC não funciona na VPS. Ela depende de um serviço local na porta 3200 (veja [Integração com OpenMAIC](#integração-com-openmaic-openmaic)).

---

## Licença

- **Código** (`src/`, `scripts/`, configurações): [MIT](LICENSE).
- **Conteúdo** (textos, diagramas e módulos em `modulos/`): veja [LICENSE-CONTENT.md](LICENSE-CONTENT.md). O conteúdo original usa CC BY-SA 4.0. A Trilha 2 mantém CC BY-NC-SA 4.0, herdada da fonte. As trilhas adaptadas creditam os autores originais.
