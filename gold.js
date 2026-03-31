#!/usr/bin/env bash
set -Eeuo pipefail

<h1>My First music app git_class</h1>

readonly APP_NAME="${APP_NAME:-musicplayer}"
readonly BASE_DIR="/opt/${APP_NAME}"
readonly APP_DIR="${BASE_DIR}/app"
readonly VENV_DIR="${BASE_DIR}/venv"
readonly LOG_DIR="/var/log/${APP_NAME}"
readonly SERVICE_FILE="/etc/systemd/system/${APP_NAME}.service"

readonly SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
readonly SCRIPT_OWNER="$(stat -c '%U' "${SCRIPT_DIR}")"

APP_USER="${DEPLOY_AS_USER:-${SUDO_USER:-musicplayer}}"
APP_GROUP="${DEPLOY_AS_GROUP:-${APP_USER}}"

readonly PYTHON_BIN="${PYTHON_BIN:-python3}"
readonly APP_ENTRYPOINT="${APP_ENTRYPOINT:-app.py}"
readonly APP_PORT="${APP_PORT:-8000}"
readonly HEALTHCHECK_URL="${HEALTHCHECK_URL:-http://127.0.0.1:${APP_PORT}/}"
readonly ENV_FILE="${ENV_FILE:-${BASE_DIR}/.env}"

log() {
  printf '[deploy] %s\n' "$*"
}

warn() {
  printf '[deploy] WARNING: %s\n' "$*" >&2
}

fail() {
  printf '[deploy] ERROR: %s\n' "$*" >&2
  exit 1
