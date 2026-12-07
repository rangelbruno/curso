#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "${BASH_SOURCE[0]}")"

OPENMAIC_PORT="${OPENMAIC_PORT:-3200}"
OPENMAIC_PID=""

cleanup() {
  if [ -n "${OPENMAIC_PID}" ] && kill -0 "${OPENMAIC_PID}" 2>/dev/null; then
    echo ""
    echo "Encerrando OpenMAIC (PID ${OPENMAIC_PID})..."
    kill "${OPENMAIC_PID}" 2>/dev/null || true
  fi
}
trap cleanup EXIT INT TERM

if [ ! -d "node_modules" ]; then
  echo "Instalando dependências da plataforma de cursos..."
  npm install
fi

if ! curl -fsS "http://127.0.0.1:${OPENMAIC_PORT}/api/health" >/dev/null 2>&1; then
  if [ -x "./openmaic/start-openmaic.sh" ]; then
    echo "Iniciando OpenMAIC em segundo plano na porta ${OPENMAIC_PORT}..."
    ./openmaic/start-openmaic.sh > ./openmaic/openmaic.log 2>&1 &
    OPENMAIC_PID=$!
  fi
else
  echo "OpenMAIC já está ativo em http://127.0.0.1:${OPENMAIC_PORT}."
fi

echo "Iniciando a plataforma do curso..."
npm run dev -- "$@"
