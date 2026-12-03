#!/bin/bash
# runq.sh <look|stats> <arguments of look.py or stats.py>
# Runs the tool through the CPU lock in the background and waits for it, up to 9.5 minutes in one call.
# If it prints "STILL RUNNING", run the SAME command again to keep waiting (the job keeps its place in the queue).
# Run it inside your working copy. Set the timeout of the Bash tool to 600000 ms.
tool=$1; shift
case "$tool" in look|stats) ;; *) echo "usage: runq.sh <look|stats> <arguments>"; exit 2;; esac
mkdir -p shots; key=$(echo "$tool $*" | md5sum | cut -c1-10); log=shots/.runq_$key.log; pidf=shots/.runq_$key.pid
if [ ! -f "$pidf" ] || ! kill -0 "$(cat "$pidf")" 2>/dev/null; then
  if [ -f "$log" ] && grep -q "^RUNQ DONE" "$log"; then grep -v "^RUNQ DONE\|^\[slot" "$log" | tail -14; rm -f "$log" "$pidf"; exit 0; fi
  nohup bash -c "python3 /home/claude/lvl6/qlock.py timeout 420 python3 /home/claude/lvl6/$tool.py $* ; echo RUNQ DONE" > "$log" 2>&1 &
  echo $! > "$pidf"
fi
for i in $(seq 1 114); do
  if grep -q "^RUNQ DONE" "$log" 2>/dev/null; then grep -v "^RUNQ DONE\|^\[slot" "$log" | tail -14; rm -f "$log" "$pidf"; exit 0; fi
  sleep 5
done
echo "STILL RUNNING (it waits for a free CPU). Run the SAME command again to keep waiting."
