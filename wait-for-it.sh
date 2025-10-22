#!/usr/bin/env bash
#   Use this script to test if a given TCP host/port are available
#   Example:
#     ./wait-for-it.sh localhost:5432 -- echo "Postgres is up"

set -e

TIMEOUT=15
QUIET=0
HOST=""
PORT=""

print_usage() {
  echo "Usage: $0 host:port [-t timeout] [-- command args]"
  echo "  -t TIMEOUT  Timeout in seconds (default: 15)"
  echo "  -- QUIET    Suppress output"
  exit 1
}

while [[ $# -gt 0 ]]; do
  case "$1" in
    -t)
      TIMEOUT="$2"
      shift 2
      ;;
    --quiet)
      QUIET=1
      shift
      ;;
    --)
      shift
      break
      ;;
    *)
      if [[ "$1" == *:* ]]; then
        HOST="${1%%:*}"
        PORT="${1##*:}"
        shift
      else
        print_usage
      fi
      ;;
  esac
done

if [ -z "$HOST" ] || [ -z "$PORT" ]; then
  print_usage
fi

start_ts=$(date +%s)

while :
do
  if nc -z "$HOST" "$PORT" >/dev/null 2>&1; then
    if [ $QUIET -ne 1 ]; then
      echo "Connection to $HOST:$PORT succeeded"
    fi
    break
  fi
  now_ts=$(date +%s)
  elapsed=$((now_ts - start_ts))
  if [ "$elapsed" -ge "$TIMEOUT" ]; then
    echo "Timeout occurred after $TIMEOUT seconds waiting for $HOST:$PORT"
    exit 1
  fi
  sleep 1
done

# Execute the passed command
exec "$@"
