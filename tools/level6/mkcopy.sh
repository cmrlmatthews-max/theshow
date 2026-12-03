#!/bin/bash
# mkcopy.sh <name> [<name> ...]: makes /home/claude/w6/<name> as a fresh copy of the project (/home/claude/theshow).
set -e
for n in "$@"; do
  d=/home/claude/w6/$n; rm -rf "$d"; mkdir -p "$d"
  (cd /home/claude/theshow && tar cf - --exclude=./node_modules --exclude=./shots --exclude='./*.py' --exclude=./data/raw .) | (cd "$d" && tar xf -)
  ln -s /home/claude/theshow/node_modules "$d/node_modules"; mkdir -p "$d/shots"
done
echo "made: $*"
