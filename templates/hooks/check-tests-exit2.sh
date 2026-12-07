#!/usr/bin/env bash
# Script de verificação para hooks do Claude Code (PostToolUse / TaskCompleted / Stop)
#
# REGRA CRÍTICA DA PALESTRA (Lydia Hallie):
# Ferramentas de lint/teste normalmente retornam exit code 1 ao falhar.
# No Claude Code, exit code 1 NÃO bloqueia a conclusão da tarefa!
# É obrigatório retornar exit code 2 para devolver o erro ao modelo e fazê-lo corrigir.

set -uo pipefail

MODE="${1:-all}"

run_and_enforce_exit2() {
  local label="$1"
  local cmd="$2"
  local output
  local status

  output=$(eval "$cmd" 2>&1)
  status=$?

  if [ $status -ne 0 ]; then
    echo "[$label] Falha detectada (status original: $status). Retornando exit 2 para o Claude corrigir:" >&2
    echo "$output" >&2
    exit 2
  fi

  echo "[$label] Verificação aprovada."
  exit 0
}

case "$MODE" in
  lint)
    run_and_enforce_exit2 "PostToolUse / Lint" "npm run lint"
    ;;
  task)
    # Em um projeto real, você pode filtrar pelos testes dos arquivos alterados no git diff
    run_and_enforce_exit2 "TaskCompleted / Testes da Tarefa" "npm run test:changed"
    ;;
  all)
    run_and_enforce_exit2 "Stop / Suíte Completa" "npm test"
    ;;
  *)
    echo "Uso: $0 {lint|task|all}" >&2
    exit 2
    ;;
esac
