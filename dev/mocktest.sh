#!/bin/bash
# crée test-mock.html (copie d'index.html avec le faux Firebase dev/fbmock.js) pour tester les comptes sans vrai projet ; NE PAS publier ce fichier
N=${1:-.};sed 's#<script src="compte.js#<script src="dev/fbmock.js"></script>\n<script src="compte.js#' $N/index.html > $N/test-mock.html;echo "ouvrir /test-mock.html"
