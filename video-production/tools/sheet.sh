#!/bin/bash
# 🔎 영상에서 프레임을 뽑아 한 장으로: tools/sheet.sh 영상.mp4 결과.jpg 시작 끝 초당장수 가로칸 [폭]
ffmpeg -v error -y -ss $3 -to $4 -i "$1" -vf "fps=$5,scale=${7:-480}:-1,tile=$6x$(python3 -c "import math;print(math.ceil(round(($4-$3)*$5)/$6))")" -frames:v 1 -q:v 3 "$2"
