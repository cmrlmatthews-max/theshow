#!/bin/bash
# Make /home/claude/w5/<ID> copies from merged theshow (run after the tools merge)
set -e
IDS="BAL BOS TBR TOR CWS CLE DET KC MIN ATH HOU LAA SEA TEX MIA NYM PHI WSH CHC CIN MIL PIT STL ARI COL LAD SD ATL NYY SF H-ebbets-field H-polo-grounds H-forbes-field H-tiger-stadium-detroit H-yankee-stadium-1923 H-crosley-field H-shibe-park H-comiskey-park H-sportsmans-park H-griffith-stadium H-shea-stadium H-astrodome"
for i in $IDS; do
  d=/home/claude/w5/$i; rm -rf "$d"; mkdir -p "$d"
  (cd /home/claude/theshow && tar cf - --exclude=./node_modules --exclude=./shots .) | (cd "$d" && tar xf -)
  ln -s /home/claude/theshow/node_modules "$d/node_modules"
  sed -i "s|/home/claude/theshow/dist|$d/dist|" "$d/test_all.py"
done
echo made $(echo $IDS | wc -w)
