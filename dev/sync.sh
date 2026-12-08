#!/bin/bash
# usage: bash dev/sync.sh <dossier_projet> <dossier_test>  (le dossier de test contient three.min.js : npm i three@0.149.0 puis cp node_modules/three/build/three.min.js)
N=${1:-.};T=${2:-/tmp/t4}
mkdir -p $T/models $T/music; cp $N/*.js $N/index.html $T/; cp -r $N/models/. $T/models/ 2>/dev/null; cp $N/music/* $T/music/ 2>/dev/null
sed -i 's#https://cdn.jsdelivr.net/npm/three@0.149.0/build/three.min.js#three.min.js#' $T/index.html; sed -i 's/?v=[0-9]*//g' $T/index.html
for f in $N/*.js; do node --check $f || echo "SYNTAX $f"; done
# puis : (cd $T && python3 -m http.server 8765 &) ; python3 dev/run.py script.js 900 600  (run.py ouvre http://localhost:8765/index.html)
