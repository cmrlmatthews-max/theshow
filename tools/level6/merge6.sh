#!/bin/bash
# Copies the module of every finished park (REPORT.md exists) from its working copy into the project, then builds.
cd /home/claude/w6; n=0
for d in */; do d=${d%/}; case "$d" in SUN|ENV|BASE_src|sunscratch) continue;; esac
  [ -f "$d/REPORT.md" ] || continue
  cmp -s "$d/src/details/$d.js" "/home/claude/theshow/src/details/$d.js" || { cp "$d/src/details/$d.js" "/home/claude/theshow/src/details/$d.js"; echo "merged $d"; }
  n=$((n+1))
done
echo "finished parks: $n"; cd /home/claude/theshow && node build.mjs 2>&1 | tail -1
