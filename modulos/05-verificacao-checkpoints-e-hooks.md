# Módulo 05 — Verificação em Checkpoints e Hooks (`exit 2`)

## 1. O Problema de Verificar Só no Final

Quando você estava no loop, aprovando cada passo, sabia intuitivamente que a direção fazia sentido. Em uma sessão autônoma que trabalha por horas na nuvem, isso desaparece — e ninguém quer revisar 40 arquivos alterados do zero só para descobrir no fim que a premissa estava errada.

Considere o exemplo dado por Lydia Hallie:

> *"Migre nossa autenticação para a nova API."*

Mesmo um modelo brilhante precisa tomar dezenas de microdecisões ao longo do caminho. Com **exatamente o mesmo prompt**, três execuções diferentes podem produzir:

1. Migra para a nova API, mas **deixa a API antiga ativa**.
2. Migra apenas para **novos logins**.
3. Migra tudo, mas **desloga todos os usuários com sessão ativa**.

Todas as três entregas parecem progresso razoável. Se você não definir verificações intermediárias, o agente só descobre que seguiu o caminho indesejado tarde demais — ou pior, você descobre na revisão do PR.

---

## 2. Transformando Expectativas em Checkpoints Pass/Fail

A solução é transformar o comportamento esperado em **checagens binárias (passa ou falha)** ao longo da execução — testes, builds, linters ou screenshots.

No exemplo da autenticação, um teste garantindo que **sessões existentes permanecem válidas** impede o agente de avançar se ele acidentalmente deslogar os usuários. Ele bate na verificação cedo e busca outra abordagem.

### Camada 1: No Prompt (Leve, mas sem garantia absoluta)
- Deixe explícito **o que significa "pronto"** (*what done looks like*).
- Peça para dividir o trabalho em **tarefas menores**, cada uma com seu próprio teste.
- Peça para **mostrar a saída real** dos testes/comandos no resumo final, já que você não estava assistindo à execução.

### Camada 2: Nos Hooks (Garantia Determinística)
Prompt é um pedido; **Hook** é uma garantia programática executada pelo harness do Claude Code em pontos fixos do ciclo de vida.

---

## 3. Os 3 Pontos de Verificação com Hooks

No slide apresentado na palestra, a verificação é distribuída em três momentos estratégicos:

| Momento do Ciclo | Evento do Hook | O que executar | Objetivo |
| :--- | :--- | :--- | :--- |
| **A cada edição de arquivo** | `PostToolUse` | **Linter / Typecheck rápido** | Corrigir sintaxe e estilo na hora |
| **A cada tarefa concluída** | `TaskCompleted` | **Testes da área alterada** (ex.: `auth.test.ts`) | Validar o comportamento daquela etapa antes de seguir |
| **Ao finalizar a sessão** | `Stop` | **Toda a suíte de testes** | Garantir que nada quebrou no restante do sistema |

Dessa forma, em vez de revisar centenas de linhas cegamente, você revisa **evidências objetivas nos checkpoints**.

---

## 4. A Pegadinha Crítica: `exit 1` vs. `exit 2`

Este é o detalhe técnico mais importante da palestra sobre hooks no Claude Code:

- Quase toda ferramenta de CLI, linter ou runner de testes retorna **`exit code 1`** quando falha.
- **No Claude Code, um hook que termina com `exit code 1` NÃO bloqueia o agente** — a tarefa ou parada continua e pode ser marcada como concluída mesmo com o teste quebrado!
- Para enviar uma resposta bloqueante ao harness e **forçar o Claude a voltar e corrigir o problema**, o script do hook precisa sair explicitamente com **`exit code 2`** (escrevendo o motivo no `stderr`).

### Exemplo de Wrapper para Hook

```bash
#!/usr/bin/env bash
# Wrapper de hook para garantir exit code 2 em caso de falha

OUTPUT=$(npm test 2>&1)
STATUS=$?

if [ $STATUS -ne 0 ]; then
  echo "Os testes falharam. Corrija antes de concluir:" >&2
  echo "$OUTPUT" >&2
  exit 2
fi

exit 0
```

Sem converter a falha para `exit 2`, você cria uma falsa sensação de segurança onde os hooks rodam, falham silenciosamente para o fluxo de controle e deixam o agente encerrar a tarefa.

Veja os arquivos completos em [`templates/hooks-settings.json.exemplo`](../templates/hooks-settings.json.exemplo) e [`templates/hooks/check-tests-exit2.sh`](../templates/hooks/check-tests-exit2.sh).
