# Módulo 06 — CI Compartilhado, Revisão em Camadas e Orquestração

## 1. Escalando para Múltiplas Sessões na Nuvem

Quando uma sessão isolada com *deny rules*, ambiente na nuvem e *hooks* já funciona bem sem supervisão constante, o próximo passo natural é iniciar **várias sessões em paralelo**.

Como cada sessão na nuvem roda em sua própria máquina descartável com uma cópia limpa do repositório:
- Elas não disputam a mesma pasta local.
- Você não precisa ficar gerenciando `git worktrees` manualmente.

---

## 2. CI: O Padrão Único Entre Todas as Sessões

Independentemente de qual prompt iniciou a sessão, de qual máquina rodou ou dos desvios que o agente tenha tomado no meio, **todas as sessões convergem no Pull Request e passam pelo mesmo CI**.

### CI Auto-Fix
Com o **CI Auto-Fix** ativado, quando algum check do CI falha no PR, o próprio Claude observa a falha, investiga o log e retorna para corrigir automaticamente. Isso evita que revisores humanos desperdicem tempo apontando erros de lint, tipagem ou testes quebrados que a automação já detectou.

---

## 3. Revisão em Camadas Proporcional ao Risco

Na equipe da Anthropic, o fluxo de revisão combina automação com contexto limpo e esforço humano calibrado ao impacto da mudança:

### Camada A — Revisão Automatizada com Contexto Limpo
- Todo PR é revisado **primeiro pelo Claude** — mas **nunca pela mesma sessão que escreveu o código**.
- Ele entra com **contexto limpo** (sem o viés das decisões tomadas durante a implementação).
- Um grupo separado de agentes faz *double-check* em cada possível bug encontrado antes de reportar.

### Camada B — Revisão Humana Proporcional ao Risco

| Tipo de Alteração | Revisores Humanos | Política de Merge |
| :--- | :--- | :--- |
| **Documentação / Copy / Baixo risco** | **0 pessoas** | *Merge when ready* automático após checks verdes |
| **Mudanças comuns de produto** | **1 revisor** | Aprovação humana após checks verdes e revisão do Claude |
| **Mudanças críticas / Alto risco** | **2 revisores** | Revisão reforçada antes do merge |

> *Observação importante:* automação verde embasa a política de merge, mas não significa ligar merge automático cegamente para qualquer arquivo do sistema.

---

## 4. Orquestração: De 8 Sessões para 1 Ponto de Contato (*Claude Code Projects*)

Mesmo com sessões autônomas e CI, iniciar e acompanhar 8 sessões manualmente impõe um custo alto de **troca de contexto** para humanos.

O estágio seguinte — já adotado na Anthropic e disponível em recursos como o **Claude Code Projects** (em beta) — é delegar também a coordenação:

1. Você conversa apenas com **uma sessão principal (Orquestradora)**.
2. Você informa o objetivo macro.
3. A orquestradora **divide o trabalho**, inicia novas sessões trabalhadoras (*threads*) para cada subtarefa e acompanha o retorno.
4. A orquestradora **não escreve o código diretamente** — ela avalia o que volta das *threads* e **devolve o trabalho** se ele ainda não atender aos critérios.

### Separação de Modelos por Papel

Uma vantagem direta dessa arquitetura é configurar modelos distintos conforme a natureza cognitiva de cada papel:

- **Sessão Principal (Orquestradora)**: precisa raciocinar bem sobre planejamento e julgar entregas com rigor → **Fable** (ex.: *Fable 5.2*).
- **Threads / Workers (Execução)**: precisam implementar código com rapidez, precisão e ótimo domínio do codebase → **Opus 5.5**.

### Fim da Gestão Manual de Contexto
No *Claude Code Projects*, o gerenciamento de janela de contexto entre threads e orquestrador passa a ser automático — você deixa de se preocupar manualmente com quando rodar `/compact` ou `/clear`.
