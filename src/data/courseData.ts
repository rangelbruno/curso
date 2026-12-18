export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ModuleSection {
  title: string;
  paragraphs: string[];
  bullets?: { label?: string; text: string }[];
  table?: {
    headers: string[];
    rows: string[][];
  };
  diagramImage?: {
    src: string;
    alt: string;
    caption: string;
  };
  callout?: {
    tone: 'warn' | 'danger' | 'ok';
    title: string;
    text: string;
  };
}

export interface CourseModule {
  id: string;
  number: string;
  shortTitle: string;
  title: string;
  duration: string;
  timestamp: string;
  sourceLabel?: string;
  lead: string;
  quote?: { text: string; author: string };
  diagram?:
    | 'responsibility'
    | 'claudemd'
    | 'study'
    | 'sandbox'
    | 'hooks'
    | 'orchestration'
    | 'checklist'
    | 'ai-rag'
    | 'ai-inference'
    | 'ai-embeddings'
    | 'ai-context'
    | 'ai-tokens'
    | 'ai-search'
    | 'ai-mcp'
    | 'ai-models'
    | 'ai-tool-calling'
    | `sd11-${string}`
    | `otw-${string}`
    | `llm-${string}`
    | `uh-${string}`
    | `ais-${string}`;
  heroDiagram?: {
    src: string;
    alt: string;
    caption: string;
  };
  sections: ModuleSection[];
  quiz: QuizQuestion;
}

export const COURSE_MODULES: CourseModule[] = [
  {
    id: 'modulo-01',
    number: '01',
    shortTitle: 'O Novo Modelo Mental',
    title: 'O Novo Modelo Mental: Saindo do Loop com Segurança',
    duration: '6 min',
    timestamp: '00:00 — 03:04',
    lead: 'Uma configuração construída em torno de um modelo mais antigo pode se tornar um obstáculo para um modelo mais novo.',
    quote: {
      text: 'Quase tudo o que nós mesmos fazíamos antes agora está no modelo, no harness ou no ambiente. Nós estamos aqui apenas para iniciar a primeira sessão e revisar o que sai.',
      author: 'Lydia Hallie — Anthropic (AI Engineer CODE 2026)',
    },
    diagram: 'responsibility',
    sections: [
      {
        title: 'De operador no loop para gestor de sessões paralelas',
        paragraphs: [
          'No início do ano, sessões típicas usavam modelos como o Opus 4.5: paravam mais cedo, exigiam correções constantes no meio do caminho, acumulavam avisos enfáticos no CLAUDE.md e dependiam de aprovação manual para cada comando — ou do extremo arriscado com --dangerously-skip-permissions.',
          'Com modelos mais recentes como o Opus 5.5 (o "daily driver" da Lydia) e o Fable 5.2 (excelente em tarefas longas, entendimento do codebase e verificação do próprio trabalho), a equipe da Anthropic passou a rodar dezenas de sessões em paralelo por horas — saltando de cerca de 2.500 alterações por dia em maio para mais de 30.000 alterações por dia em setembro.',
        ],
      },
      {
        title: 'As responsabilidades não somem — elas mudam de lugar',
        paragraphs: [
          'Sair do loop humano ficou fácil usando os novos padrões (modelo atualizado + Auto Mode como padrão desde agosto). Porém, toda tarefa de controle que o desenvolvedor fazia manualmente precisa ser assumida explicitamente por uma de três camadas:',
        ],
        bullets: [
          {
            label: 'Modelo',
            text: 'Assume o direcionamento (steering) porque entende intenção e arquitetura sem microgerenciamento.',
          },
          {
            label: 'Harness (Arcabouço)',
            text: 'Assume aprovações (Auto Mode), proibições garantidas (Deny Rules), checkpoints (Hooks) e orquestração.',
          },
          {
            label: 'Ambiente',
            text: 'Assume contenção de efeitos colaterais (Sandbox do SO, Cloud Sessions, rede restrita, secrets e CI).',
          },
        ],
      },
    ],
    quiz: {
      id: 'q1',
      question:
        'Segundo Lydia Hallie, o que acontece quando você sai do loop humano de aprovação e direcionamento?',
      options: [
        'As preocupações com qualidade e segurança deixam de ser necessárias porque o modelo novo não erra.',
        'Cada responsabilidade que era sua migra para o modelo, para o harness ou para o ambiente de execução.',
        'Você deve aumentar a quantidade de avisos em caixa alta no CLAUDE.md para compensar sua ausência.',
      ],
      correctIndex: 1,
      explanation:
        'A responsabilidade não desaparece: ela precisa ser explicitamente atribuída ao modelo, ao harness (deny rules, auto mode, hooks) ou ao ambiente (sandbox, nuvem, CI).',
    },
  },
  {
    id: 'modulo-02',
    number: '02',
    shortTitle: 'Enxugando o CLAUDE.md',
    title: 'Removendo Instruções que Compensam Modelos Antigos',
    duration: '5 min',
    timestamp: '03:04 — 04:15',
    lead: 'Regras enfáticas criadas para corrigir modelos antigos atrapalham modelos capazes como Opus 5.5 e Fable 5.2.',
    diagram: 'claudemd',
    sections: [
      {
        title: 'Por que excesso de regras piora modelos modernos',
        paragraphs: [
          'Instruções cheias de "IMPORTANT!", "NEVER DO THIS!" e guias detalhando onde cada pasta fica foram úteis para modelos que se perdiam facilmente.',
          'Em modelos mais capazes, esse excesso de restrições artificiais pode empurrar o agente para caminhos improdutivos, gerar chamadas de ferramentas (tool calls) desnecessárias e produzir resultados piores.',
        ],
      },
      {
        title: 'O filtro prático: o que manter e o que remover',
        paragraphs: [
          'A regra não é apagar toda documentação do projeto, e sim aplicar um filtro claro de visibilidade:',
        ],
        bullets: [
          {
            label: 'MANTER',
            text: 'Tudo o que o Claude NÃO consegue descobrir lendo o código — por exemplo, um serviço que ainda depende de uma fonte legada sem referência direta no repositório.',
          },
          {
            label: 'REMOVER',
            text: 'Descrição óbvia da stack, estrutura visível de diretórios e lembretes repetitivos para compensar limitações passadas.',
          },
          {
            label: 'AUDITAR',
            text: 'Use o comando /doctor prompt-audit para analisar seu CLAUDE.md e suas skills visando o modelo selecionado (ex.: Opus 5.5) e identificar o que deixou de ser necessário.',
          },
        ],
      },
    ],
    quiz: {
      id: 'q2',
      question: 'Qual é o critério recomendado para decidir o que deve ficar no CLAUDE.md?',
      options: [
        'Listar toda a stack, versões de pacotes e estrutura de pastas para economizar leitura de arquivos.',
        'Manter apenas o que o modelo não consegue descobrir diretamente ao inspecionar o código.',
        'Colocar todas as regras de segurança com "NEVER!" em maiúsculas no topo do arquivo.',
      ],
      correctIndex: 1,
      explanation:
        'O modelo descobre stack e estrutura lendo o código. O CLAUDE.md deve concentrar contexto oculto (ex.: dependências legadas externas), enquanto proibições críticas pertencem a deny rules.',
    },
  },
  {
    id: 'modulo-03',
    number: '03',
    shortTitle: 'Auto Mode vs. Deny Rules',
    title: 'Classificação de Permissões vs. Garantia Determinística',
    duration: '7 min',
    timestamp: '04:15 — 07:10',
    lead: 'O classificador do Auto Mode supera humanos na detecção de risco, mas classificação probabilística não é garantia.',
    diagram: 'study',
    sections: [
      {
        title: 'Configurando o Auto Mode sem voltar ao loop',
        paragraphs: [
          'O Auto Mode roda um classificador separado sobre quase tudo que vai além de ler ou editar arquivos do projeto. Ele libera testes e instalação de dependências, mas bloqueia ações fora do escopo confiável — por padrão, apenas a pasta e o repositório atuais.',
          'Se você pedir um deploy para staging em outro repositório e o Auto Mode bloquear, não desligue o modo: configure em linguagem natural no settings.json quais repositórios, buckets e domínios são confiáveis e o que deve ser permitido ou bloqueado.',
        ],
      },
      {
        title: 'A linha divisória da reversibilidade',
        paragraphs: [
          'No estudo publicado pela Anthropic em agosto, apenas ~14% dos humanos no loop barraram um comando claramente perigoso; o Auto Mode bloqueou 89%. Ainda assim, cerca de 1 em cada 10 comandos perigosos passou pelo classificador.',
          'Para decidir entre confiar no modelo/classificador ou criar uma deny rule rígida no harness, aplique a pergunta da reversibilidade: "Se o Claude errar isso uma única vez, consigo desfazer?"',
        ],
        bullets: [
          {
            label: 'Reversível → Modelo',
            text: 'Código com bug ou abordagem ruim pode ser revertido com git. Não engesse com regras.',
          },
          {
            label: 'Irreversível → Deny Rule',
            text: 'Ler um arquivo .env (o segredo entra no transcript) ou jogar fora alterações não comitadas não pode ser desfeito.',
          },
          {
            label: 'Ordem de execução',
            text: 'As deny rules são avaliadas ANTES do classificador do Auto Mode; se houver match, o classificador nem vê a chamada.',
          },
        ],
      },
    ],
    quiz: {
      id: 'q3',
      question:
        'Por que "não ler o arquivo .env" deve ser uma Deny Rule no settings.json em vez de apenas uma instrução no prompt?',
      options: [
        'Porque o Auto Mode bloqueia 100% das tentativas de leitura de .env por padrão.',
        'Porque tanto o modelo quanto o classificador do Auto Mode são falíveis (~89% de bloqueio), e o vazamento de um segredo para o transcript é irreversível.',
        'Porque deny rules economizam tokens de contexto do CLAUDE.md apenas.',
      ],
      correctIndex: 1,
      explanation:
        'Deny rules são aplicadas deterministicamente pelo harness antes mesmo do classificador do Auto Mode rodar, garantindo 100% de bloqueio para ações irreversíveis.',
    },
  },
  {
    id: 'modulo-04',
    number: '04',
    shortTitle: 'Sandbox e Sessões na Nuvem',
    title: 'Comandos Inofensivos, Sandbox no SO e Sessões na Nuvem',
    duration: '8 min',
    timestamp: '07:10 — 10:54',
    lead: 'Uma permissão vê apenas a chamada inicial (npm test), nunca o código de terceiros que ela executará em seguida.',
    diagram: 'sandbox',
    sections: [
      {
        title: 'O risco oculto dentro de um comando rotineiro',
        paragraphs: [
          'Mesmo com deny rule para .env, o harness vê apenas "Bash npm test" antes da execução. Dentro desse comando rodam vitest, seus testes e código dentro de node_modules que você não escreveu — ou scripts temporários criados durante a sessão.',
          'Uma dependência comprometida poderia tentar ler .env, ~/.ssh ou enviar dados para um servidor externo como collector.example. E um humano no loop também clicaria em "Permitir" para npm test.',
        ],
      },
      {
        title: 'Sandbox local vs. Sessão na Nuvem',
        paragraphs: [
          'Habilitar o Sandbox ("sandbox": { "enabled": true } ou /sandbox) repassa as restrições ao sistema operacional, controlando quais arquivos o comando e seus processos filhos podem ler, em quais pastas podem escrever e quais hosts podem acessar.',
          'Porém, o sandbox local cobre apenas comandos shell: arquivos do Claude, servidores MCP e hooks continuam na sua máquina. A Sessão na Nuvem resolve isso rodando tudo em uma máquina descartável com clone limpo do repositório — sem seu .env local, sem suas chaves SSH e com rede restrita por padrão a registros de pacotes e GitHub.',
        ],
        callout: {
          tone: 'warn',
          title: 'Máquina descartável não torna ações externas descartáveis',
          text: 'Um commit enviado com git push ou uma mensagem disparada por um conector permanece fora da VM. Por isso, mantenha Auto Mode e Deny Rules versionados dentro do repositório.',
        },
      },
    ],
    quiz: {
      id: 'q4',
      question:
        'Mesmo rodando em uma Sessão na Nuvem (máquina descartável), por que devemos manter Auto Mode e Deny Rules no repositório?',
      options: [
        'Porque sem deny rules a sessão na nuvem não consegue instalar pacotes do npm.',
        'Porque os efeitos que saem da máquina (como um push forçado, segredo em commit ou mensagem via conector) são permanentes.',
        'Porque a sessão na nuvem copia automaticamente seu arquivo ~/.ssh para a VM.',
      ],
      correctIndex: 1,
      explanation:
        'A VM é descartável, mas commits enviados ao remoto e ações em integrações externas persistem. Harness e ambiente trabalham em camadas complementares.',
    },
  },
  {
    id: 'modulo-05',
    number: '05',
    shortTitle: 'Checkpoints e Hooks (exit 2)',
    title: 'Verificação em Checkpoints Intermediários e Hooks',
    duration: '8 min',
    timestamp: '10:54 — 13:38',
    lead: 'Não espere horas de trabalho terminarem para descobrir que o agente tomou uma microdecisão silenciosa indesejada.',
    diagram: 'hooks',
    sections: [
      {
        title: 'O dilema da migração de autenticação',
        paragraphs: [
          'Quando você pede "migre nossa autenticação para a nova API", o mesmo prompt admite caminhos muito distintos: manter a API antiga funcionando, migrar apenas novos logins ou migrar tudo e deslogar todos os usuários ativos.',
          'Se você transformar o comportamento crítico em uma checagem objetiva (passa ou falha) — como um teste garantindo que sessões existentes permanecem válidas —, o agente bate nessa barreira cedo e corrige a rota sozinho.',
        ],
      },
      {
        title: 'Do prompt para os Hooks no ciclo de vida',
        paragraphs: [
          'No prompt, você pode definir o que significa "pronto", dividir em subtarefas com testes e pedir a saída real dos comandos. Mas prompt não garante execução. Para verificações obrigatórias, use Hooks em três pontos:',
        ],
        bullets: [
          {
            label: 'PostToolUse (a cada edição)',
            text: 'Roda o linter imediatamente após edições de arquivo.',
          },
          {
            label: 'TaskCompleted (a cada tarefa)',
            text: 'Roda os testes específicos da área alterada (ex.: testes de auth).',
          },
          {
            label: 'Stop (ao finalizar sessão)',
            text: 'Roda a suíte completa de testes antes de encerrar.',
          },
        ],
        callout: {
          tone: 'danger',
          title: 'Atenção crítica: exit code 1 vs. exit code 2',
          text: 'Ferramentas de teste e lint saem com código 1 quando falham, mas no Claude Code um hook com exit 1 deixa a tarefa ser marcada como concluída! Seu script precisa retornar exit code 2 para bloquear e mandar o Claude corrigir.',
        },
      },
    ],
    quiz: {
      id: 'q5',
      question:
        'O que acontece no Claude Code se o script de um hook TaskCompleted ou Stop falhar retornando o código de saída padrão 1?',
      options: [
        'O Claude Code bloqueia automaticamente a tarefa e corrige os testes.',
        'O Claude Code ainda pode marcar a tarefa como concluída; é necessário retornar exit code 2 para forçar a correção.',
        'O Claude Code apaga o repositório local por segurança.',
      ],
      correctIndex: 1,
      explanation:
        'No protocolo de hooks demonstrado por Lydia Hallie, exit code 1 não bloqueia o fluxo — o script precisa converter a falha para exit code 2.',
    },
  },
  {
    id: 'modulo-06',
    number: '06',
    shortTitle: 'CI, Revisão e Orquestração',
    title: 'CI Compartilhado, Revisão em Camadas e Claude Code Projects',
    duration: '7 min',
    timestamp: '13:38 — 16:40',
    lead: 'Quando múltiplas sessões rodam em paralelo na nuvem, o CI unifica o padrão de qualidade e um orquestrador elimina a troca de contexto.',
    diagram: 'orchestration',
    sections: [
      {
        title: 'CI como checkpoint único e CI Auto-Fix',
        paragraphs: [
          'Com sessões na nuvem em máquinas independentes, você não precisa gerenciar git worktrees manualmente. Todas convergem abrindo Pull Requests contra o mesmo CI.',
          'Ativando o CI Auto-Fix, o próprio Claude detecta quando um check do CI falha e volta para corrigir antes mesmo de gastar tempo de revisão humana.',
        ],
      },
      {
        title: 'Revisão por contexto limpo e risco proporcional',
        paragraphs: [
          'Na Anthropic, todo PR passa primeiro por uma revisão do Claude com contexto limpo (nunca a mesma sessão que escreveu o código), apoiada por agentes extras que validam cada bug apontado.',
          'Em seguida, a revisão humana escala conforme o risco: alterações pequenas de documentação/copy podem ir com merge when ready após checks verdes (0 pessoas); mudanças comuns de produto pedem 1 revisor; alterações arriscadas pedem 2 revisores.',
        ],
      },
      {
        title: 'Orquestração com Claude Code Projects (Fable + Opus 5.5)',
        paragraphs: [
          'Gerenciar 8 sessões simultâneas impõe troca de contexto pesada ao humano. No Claude Code Projects (beta), você conversa com uma única sessão principal (Orquestradora), que divide o trabalho, inicia threads para cada tarefa, verifica resultados e devolve o que não estiver pronto.',
          'Você pode atribuir modelos distintos por papel: Fable na sessão principal (ótimo em planejar e julgar resultados) e Opus 5.5 nas threads (ótimo em executar código). Além disso, o Projects gerencia o contexto automaticamente, eliminando a necessidade de ficar decidindo quando usar /compact ou /clear.',
        ],
      },
    ],
    quiz: {
      id: 'q6',
      question:
        'Na arquitetura do Claude Code Projects descrita na palestra, qual é a divisão recomendada de modelos entre orquestrador e threads?',
      options: [
        'Opus 4.5 no orquestrador para economizar tokens e Opus 4.5 nas threads.',
        'Fable na sessão principal (decidir e julgar o que volta) e Opus 5.5 nas threads (implementar o código).',
        'A mesma sessão deve escrever o código e fazer a revisão final com o histórico completo.',
      ],
      correctIndex: 1,
      explanation:
        'Fable se destaca em planejamento e julgamento de qualidade na sessão orquestradora, enquanto Opus 5.5 atua como executor ágil nas threads; e a revisão de PR usa uma sessão separada com contexto limpo.',
    },
  },
  {
    id: 'modulo-07',
    number: '07',
    shortTitle: 'Plano de Adoção (4 Passos)',
    title: 'Plano Prático de Adoção em 4 Passos',
    duration: '4 min',
    timestamp: '16:40 — 17:31',
    lead: 'Não tente remover o humano de tudo de uma vez: descubra onde suas sessões ainda travam e automatize esse ponto em seguida.',
    diagram: 'checklist',
    sections: [
      {
        title: 'Como começar hoje no seu próprio repositório',
        paragraphs: [
          'Ao encerrar a palestra, Lydia Hallie resume o roteiro exato para sair do estilo antigo de sessões curtas e chegar a fluxos autônomos confiáveis:',
        ],
        bullets: [
          {
            label: '1. Delegue algo bem maior',
            text: 'Pegue uma tarefa muito maior do que você normalmente entregaria ao Claude.',
          },
          {
            label: '2. Fortaleça seu CI',
            text: 'Garanta que o pipeline realmente captura tudo o que importa para o seu produto.',
          },
          {
            label: '3. Configure o ambiente',
            text: 'Dedique tempo ajustando acesso de rede, network secrets, script de setup e deny rules no repo.',
          },
          {
            label: '4. Rode na nuvem e observe os travamentos',
            text: 'Veja exatamente onde a sessão trava ou exige sua volta ao loop — essa é a próxima capacidade a passar para o Claude.',
          },
        ],
      },
    ],
    quiz: {
      id: 'q7',
      question:
        'Depois de configurar CI e ambiente e iniciar uma sessão na nuvem, como você sabe qual deve ser sua próxima melhoria?',
      options: [
        'Adicionando mais regras "IMPORTANT!" no CLAUDE.md antes de qualquer problema acontecer.',
        'Observando onde a sessão trava ou onde você ainda precisa voltar para o loop — esse é o próximo item a entregar para o sistema.',
        'Desativando hooks e testes para a sessão rodar mais rápido.',
      ],
      correctIndex: 1,
      explanation:
        'Cada intervenção manual necessária em uma sessão autônoma aponta exatamente qual verificação, permissão, secret ou hook deve ser automatizado a seguir.',
    },
  },
];

export interface DecisionScenario {
  id: string;
  scenario: string;
  answer: 'claudemd' | 'automode' | 'deny' | 'sandbox' | 'hook' | 'remover';
  explanation: string;
}

export const DECISION_SCENARIOS: DecisionScenario[] = [
  {
    id: 's1',
    scenario: 'Impedir terminantemente que o Claude leia o arquivo .env ou chaves em ~/.ssh.',
    answer: 'deny',
    explanation:
      'Acesso a segredos é irreversível (entra no transcript). Deve ser uma Deny Rule explícita no settings.json (avaliada antes do Auto Mode) e reforçada pelo Sandbox/Nuvem.',
  },
  {
    id: 's2',
    scenario: 'Explicar no CLAUDE.md que o projeto usa React 19, Vite e componentes dentro de src/components.',
    answer: 'remover',
    explanation:
      'O modelo descobre isso em segundos lendo package.json e os arquivos do repo. Instruções óbvias atrapalham modelos modernos.',
  },
  {
    id: 's3',
    scenario: 'Avisar que a tabela billing_events_v1 alimenta um ERP legado fora deste repositório.',
    answer: 'claudemd',
    explanation:
      'É exatamente o que deve ficar no CLAUDE.md: uma dependência real que não está visível em nenhum lugar do código.',
  },
  {
    id: 's4',
    scenario: 'Permitir que o agente faça push para o repositório separado de deploy em staging sem pedir confirmação.',
    answer: 'automode',
    explanation:
      'Por padrão o Auto Mode confia só na pasta/repo atual. Adicione o repositório de staging como confiável nas configurações em linguagem natural do Auto Mode.',
  },
  {
    id: 's5',
    scenario: 'Impedir que uma dependência maliciosa dentro de node_modules envie dados para collector.example durante npm test.',
    answer: 'sandbox',
    explanation:
      'Permissões só veem "npm test". Apenas o Sandbox do SO (ou Sessão na Nuvem) controla leitura de arquivos e destinos de rede dos processos filhos.',
  },
  {
    id: 's6',
    scenario: 'Garantir que todos os testes da suíte passem antes que a sessão encerre (devolvendo exit 2 se falhar).',
    answer: 'hook',
    explanation:
      'Verificações obrigatórias de prontidão não devem depender de prompt: configure um Hook de Stop (ou TaskCompleted) retornando exit code 2 em falhas.',
  },
];

export const TEMPLATES = [
  {
    id: 'claudemd',
    filename: 'CLAUDE.md',
    subtitle: 'Apenas contexto invisível no código',
    language: 'markdown',
    code: `# Contexto do Projeto

## Dependências Legadas Não Referenciadas no Código
- O módulo \`src/billing/\` alimenta relatórios noturnos do serviço legado \`legacy-erp-sync\` via tabela \`billing_events_v1\`. Não renomeie colunas sem atualizar o contrato externo do ERP.

## Ambiente e Convenções Externas
- Os testes de integração de pagamento exigem \`PAYMENT_SANDBOX_URL\` (configurada como network secret na nuvem).
- Migrações de banco nesta branch precisam manter compatibilidade reversa (backward-compatible).`,
  },
  {
    id: 'settings',
    filename: '.claude/settings.json',
    subtitle: 'Auto Mode, Deny Rules e Sandbox habilitado',
    language: 'json',
    code: `{
  "permissions": {
    "defaultMode": "auto",
    "autoMode": {
      "trusted": [
        "Permitir push para o repositório de deploy de staging (org/app-staging-deploy)",
        "Permitir acesso ao registro interno de pacotes npm da organização"
      ],
      "rules": "Sempre permita testes, linters e builds. Nunca aprove reset destrutivo ou leitura de credenciais pessoais."
    },
    "deny": [
      "Read(.env)",
      "Read(.env.*)",
      "Read(~/.ssh/**)",
      "Bash(cat .env*)",
      "Bash(git push --force*)",
      "Bash(git reset --hard*)"
    ]
  },
  "sandbox": {
    "enabled": true,
    "filesystem": {
      "denyRead": [".env", ".env.*", "~/.ssh"]
    },
    "network": {
      "allowedDomains": ["registry.npmjs.org", "github.com", "api.github.com"]
    }
  }
}`,
  },
  {
    id: 'hooks-json',
    filename: '.claude/settings.json (Hooks)',
    subtitle: 'Checkpoints PostToolUse, TaskCompleted e Stop',
    language: 'json',
    code: `{
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [
          {
            "type": "command",
            "command": "./scripts/claude-check.sh lint"
          }
        ]
      }
    ],
    "TaskCompleted": [
      {
        "hooks": [
          {
            "type": "command",
            "command": "./scripts/claude-check.sh task"
          }
        ]
      }
    ],
    "Stop": [
      {
        "hooks": [
          {
            "type": "command",
            "command": "./scripts/claude-check.sh all"
          }
        ]
      }
    ]
  }
}`,
  },
  {
    id: 'hook-script',
    filename: 'scripts/claude-check.sh',
    subtitle: 'Wrapper obrigatório convertendo falhas para exit code 2',
    language: 'bash',
    code: `#!/usr/bin/env bash
set -uo pipefail

MODE="\${1:-all}"

run_and_enforce_exit2() {
  local label="$1"
  local cmd="$2"
  local output status

  output=$(eval "$cmd" 2>&1)
  status=$?

  if [ $status -ne 0 ]; then
    echo "[$label] Falhou (exit $status). Retornando exit 2 para corrigir:" >&2
    echo "$output" >&2
    exit 2
  fi
  exit 0
}

case "$MODE" in
  lint) run_and_enforce_exit2 "PostToolUse" "npm run lint" ;;
  task) run_and_enforce_exit2 "TaskCompleted" "npm run test:changed" ;;
  all)  run_and_enforce_exit2 "Stop" "npm test" ;;
esac`,
  },
];
