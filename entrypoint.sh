#!/bin/sh
set -e

# Forward signals to children
_term() {
  echo "Caught termination signal, shutting down..."
  kill -TERM "$node_pid" 2>/dev/null || true
  kill -TERM "$nginx_pid" 2>/dev/null || true
  exit 0
}

trap _term SIGTERM SIGINT

echo "Starting Next.js standalone server on 127.0.0.1:3000..."
PORT=3000 HOSTNAME=127.0.0.1 node /app/server.js &
node_pid=$!

echo "Starting Nginx reverse proxy on port 80..."
nginx -g "daemon off;" &
nginx_pid=$!

# Wait for Nginx process
wait "$nginx_pid"
