#!/bin/bash
# 📱 렌더링한 영상 → 휴대폰에서 받기 좋은 MP4(소리 -14 LUFS · 최고 -1dB 아래, 바로 재생): tools/finish.sh out/raw.mp4 out/완성.mp4 [maxrate]
ffmpeg -v error -y -i "$1" -c:v libx264 -preset medium -crf 20 -maxrate ${3:-6500k} -bufsize 13M -profile:v high -level 4.1 -pix_fmt yuv420p -af "loudnorm=I=-14:TP=-2:LRA=11,aresample=48000" -c:a aac -b:a 192k -t "$(ffprobe -v error -select_streams v -show_entries stream=duration -of csv=p=0 "$1")" -movflags +faststart "$2"
