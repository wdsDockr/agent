#!/bin/sh
# Start the HTTP healthcheck responder in the background and run the
# monitor agent in the foreground (as PID 1 via exec).
# Abasthan runs the Start Command without a shell, so `&` in the Start
# Command itself does not work; this script is the shell wrapper.
node healthcheck.js &
exec ./monitor-agent
