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

# Stop the container when either process dies, so Docker's restart policy brings
# both back (otherwise Nginx keeps serving 502 after a Next.js crash).
# Polling, because BusyBox `wait -n` does not return when a child is killed by a signal.
while kill -0 "$node_pid" 2>/dev/null && kill -0 "$nginx_pid" 2>/dev/null; do
  sleep 2 &
  wait $!
done

echo "Next.js or Nginx exited unexpectedly, stopping container..."
kill -TERM "$node_pid" "$nginx_pid" 2>/dev/null || true
exit 1
