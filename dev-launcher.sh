#!/usr/bin/env bash
# Launcher de dezvoltare Sellbit: oprește întâi ce ascultă pe porturile aplicației, apoi o pornește.
#   ./dev-launcher.sh            backend (Spring Boot, 8081) + frontend (Vite, 3000), în această ordine
#   ./dev-launcher.sh backend    doar backend-ul
#   ./dev-launcher.sh frontend   doar frontend-ul
set -Eeuo pipefail

PROJECT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
FRONTEND_PORT=3000
BACKEND_PORT=8081
MODE="${1:-all}"
CHILD_PIDS=()

case "$MODE" in
  all|backend|frontend) ;;
  *)
    printf '[launcher] Mod invalid: %s (folosește all, backend sau frontend).\n' "$MODE" >&2
    exit 2
    ;;
esac

listener_pids() {
  { lsof -nP -tiTCP:"$1" -sTCP:LISTEN 2>/dev/null
    ss -ltnpH "sport = :$1" 2>/dev/null | grep -o 'pid=[0-9]*' | cut -d= -f2; } | sort -u || true
}

stop_port() {
  local port="$1"
  local -a pids=()
  mapfile -t pids < <(listener_pids "$port")
  if ((${#pids[@]} == 0)); then
    printf '[launcher] Portul %s este liber.\n' "$port"
    return
  fi

  printf '[launcher] Oprire procese pe portul %s: %s\n' "$port" "${pids[*]}"
  kill -TERM "${pids[@]}" 2>/dev/null || true

  for _ in {1..50}; do
    mapfile -t pids < <(listener_pids "$port")
    ((${#pids[@]} == 0)) && return
    sleep 0.1
  done

  printf '[launcher] Procesele nu s-au oprit controlat; trimit SIGKILL pe portul %s.\n' "$port"
  kill -KILL "${pids[@]}" 2>/dev/null || true
  sleep 0.2
  mapfile -t pids < <(listener_pids "$port")
  if ((${#pids[@]} > 0)); then
    printf '[launcher] Eroare: portul %s este încă ocupat de PID: %s\n' "$port" "${pids[*]}" >&2
    exit 1
  fi
}

# shellcheck disable=SC2329 # funcția este apelată de trap
cleanup() {
  trap - EXIT INT TERM
  if ((${#CHILD_PIDS[@]} > 0)); then
    printf '\n[launcher] Oprire backend și frontend...\n'
    local pid
    for pid in "${CHILD_PIDS[@]}"; do
      kill -TERM -- "-$pid" 2>/dev/null || true
    done
    sleep 0.3
    for pid in "${CHILD_PIDS[@]}"; do
      kill -KILL -- "-$pid" 2>/dev/null || true
    done
  fi
}

wait_for_port() {
  local port="$1"
  local service="$2"
  for _ in {1..900}; do
    if [[ -n "$(listener_pids "$port")" ]]; then
      printf '[launcher] %s este gata pe portul %s.\n' "$service" "$port"
      return
    fi
    local pid
    for pid in "${CHILD_PIDS[@]}"; do
      if ! kill -0 "$pid" 2>/dev/null; then
        printf '[launcher] Eroare: un proces s-a închis înainte ca %s să pornească.\n' "$service" >&2
        exit 1
      fi
    done
    sleep 0.1
  done
  printf '[launcher] Eroare: %s nu a deschis portul %s în 90 de secunde.\n' "$service" "$port" >&2
  exit 1
}

# Comenzile de pornire; rulează în folderele lor, cu .env-ul backend-ului încărcat doar pentru backend.
run_backend() {
  cd "$PROJECT_DIR/backend"
  set -a
  # shellcheck disable=SC1091
  source ./.env
  set +a
  exec env SERVER_PORT="$BACKEND_PORT" mvn -B spring-boot:run
}

run_frontend() {
  if [[ ! -d "$PROJECT_DIR/frontend/node_modules" ]]; then
    npm --prefix "$PROJECT_DIR/frontend" ci
  fi
  exec npm --prefix "$PROJECT_DIR/frontend" run dev -- --clearScreen false
}

command -v lsof >/dev/null 2>&1 || { printf '[launcher] Este necesar utilitarul lsof.\n' >&2; exit 1; }

if [[ "$MODE" == "frontend" ]]; then
  command -v npm >/dev/null 2>&1 || { printf '[launcher] npm nu este instalat.\n' >&2; exit 1; }
  stop_port "$FRONTEND_PORT"
  printf '[launcher] Pornesc frontend-ul pe http://localhost:%s\n' "$FRONTEND_PORT"
  run_frontend
fi

command -v mvn >/dev/null 2>&1 || { printf '[launcher] Maven nu este instalat.\n' >&2; exit 1; }
[[ -f "$PROJECT_DIR/backend/.env" ]] || { printf '[launcher] Lipsește backend/.env.\n' >&2; exit 1; }

if [[ "$MODE" == "backend" ]]; then
  stop_port "$BACKEND_PORT"
  printf '[launcher] Pornesc backend-ul Spring Boot pe http://localhost:%s\n' "$BACKEND_PORT"
  run_backend
fi

command -v setsid >/dev/null 2>&1 || { printf '[launcher] Este necesar utilitarul setsid.\n' >&2; exit 1; }
command -v npm >/dev/null 2>&1 || { printf '[launcher] npm nu este instalat.\n' >&2; exit 1; }

# modul „all": întâi se opresc ambele porturi, abia apoi pornește aplicația
stop_port "$FRONTEND_PORT"
stop_port "$BACKEND_PORT"

trap cleanup EXIT
trap 'exit 130' INT TERM

printf '[launcher] Pornesc backend-ul Spring Boot pe http://localhost:%s\n' "$BACKEND_PORT"
setsid bash -c "$(declare -f run_backend); PROJECT_DIR='$PROJECT_DIR' BACKEND_PORT='$BACKEND_PORT'; run_backend" &
CHILD_PIDS+=("$!")
wait_for_port "$BACKEND_PORT" "Backend-ul"

printf '[launcher] Pornesc frontend-ul pe http://localhost:%s\n' "$FRONTEND_PORT"
setsid bash -c "$(declare -f run_frontend); PROJECT_DIR='$PROJECT_DIR'; run_frontend" &
CHILD_PIDS+=("$!")
wait_for_port "$FRONTEND_PORT" "Frontend-ul"

printf '\n[launcher] Aplicația este pornită: http://localhost:%s\n' "$FRONTEND_PORT"
printf '[launcher] Ctrl+C oprește ambele procese.\n\n'
set +e
wait -n "${CHILD_PIDS[@]}"
STATUS=$?
set -e
printf '\n[launcher] Un proces s-a închis cu statusul %s. Oprire completă.\n' "$STATUS"
exit "$STATUS"
