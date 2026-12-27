#!/bin/sh
# Crea un nuovo progetto video con motore, caratteri e strumenti. Uso: nuovo.sh <progetto> (dalla radice del repo)
set -e; P=$1; S=zb-detective-stipendio; Z=zf-benzina-videogioco
[ -n "$P" ] && [ ! -e "$P/film.js" ] || { echo "nome mancante o progetto gia esistente"; exit 1; }
mkdir -p "$P/audio"; for f in index.html caps.js common.js flat.js fx.js kit.js shots.js tkcap.js img.js more.js mix.py mux_local.sh duo.js pro.js genere.js; do cp "$S/$f" "$P/"; done; cp "$Z/pro.js" "$Z/flat.js" "$Z/genere.js" "$Z/stili.js" "$P/"; cp -r "$S/fonts" "$P/"
grep -qx "$P/out/video.mp4" .gitignore || echo "$P/out/video.mp4" >> .gitignore; echo "creato $P"
