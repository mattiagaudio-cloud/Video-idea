#!/bin/sh
# After tools/render.mjs: foley + the user's voice (untouched, no music) → loudness -14 LUFS → <project>/<project>-nomusica.mp4
set -e
P=$(cd "$1" && pwd); N=$(basename "$P"); T=$(cd "$(dirname "$0")" && pwd)
LIB=$T RAWVOICE=1 NOBGM=1 python3 "$P/mix.py" ${STYLE:-toon}
LUFS=-14 sh "$P/mux_local.sh" "$P/out/video.mp4" "$P/out/mix.wav" "$P/out/tmp.mp4"
ffmpeg -v error -y -i "$P/out/tmp.mp4" -c:v libx264 -crf 23 -maxrate 12M -bufsize 24M -preset medium -pix_fmt yuv420p -c:a copy -movflags +faststart "$P/$N-nomusica.mp4"
rm -f "$P/out/tmp.mp4"; ls -la "$P/$N-nomusica.mp4"
