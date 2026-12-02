#!/bin/bash
# Merge level-5 modules into /home/claude/theshow (backup in backup_l4 already)
set -e
T=/home/claude/theshow/src/details
CUR="BAL BOS TBR TOR CWS CLE DET KC MIN ATH HOU LAA SEA TEX MIA NYM PHI WSH CHC CIN MIL PIT STL ARI COL LAD SD ATL NYY SF"
HIST="H-ebbets-field H-polo-grounds H-forbes-field H-tiger-stadium-detroit H-yankee-stadium-1923 H-crosley-field H-shibe-park H-comiskey-park H-sportsmans-park H-griffith-stadium H-shea-stadium H-astrodome"
for i in $CUR; do cp /home/claude/w5/$i/src/details/$i.js $T/; done
for i in $HIST; do cp /home/claude/w5/$i/src/details/$i.js $T/; done
{
for i in $CUR; do echo "import $i from './$i.js';"; done
for i in $HIST; do v=$(echo $i | tr '-' '_'); echo "import $v from './$i.js';"; done
printf "export const DETAILS = {\n  "
for i in $CUR; do printf "%s, " $i; done; printf "\n"
for i in $HIST; do v=$(echo $i | tr '-' '_'); printf "  '%s': %s,\n" $i $v; done
echo "};"
} > $T/index.js
echo merged
