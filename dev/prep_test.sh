#!/bin/bash
# Prépare une copie du jeu pour les tests hors écran (sans Firebase), puis : python dev/hors_ecran.py <dossier> script.js [--tel]
# usage : bash dev/prep_test.sh [dossier]   (par défaut : $TMPDIR/nova-test ; three.min.js téléchargé une fois avec npm)
N=$(cd "$(dirname "$0")/.." && pwd); T=${1:-${TMPDIR:-/tmp}/nova-test}
mkdir -p "$T"
if [ ! -f "$T/three.min.js" ]; then (cd "$T" && npm i three@0.149.0 --silent >/dev/null 2>&1 && cp node_modules/three/build/three.min.js .); fi
bash "$N/dev/sync.sh" "$N" "$T" >/dev/null
mkdir -p "$T/photos" "$T/sons"; cp -r "$N/photos/." "$T/photos/" 2>/dev/null; cp -r "$N/sons/." "$T/sons/" 2>/dev/null
python - "$T/compte.js" <<'PY'
import sys
p=sys.argv[1];s=open(p,encoding='utf-8',newline='').read()
i=s.index('const FIREBASE_CONFIG=');j=s.index('};',i)+2
open(p,'w',encoding='utf-8',newline='').write(s[:i]+'const FIREBASE_CONFIG=null;'+s[j:])
PY
for f in "$N"/*.js; do node --check "$f" >/dev/null 2>&1 || echo "SYNTAXE $f"; done
echo "$T"
