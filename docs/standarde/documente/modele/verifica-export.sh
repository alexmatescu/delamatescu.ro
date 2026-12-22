#!/bin/sh
# V5.2: exportul PDF al modelelor editabile respectă V2.2–V2.4 (cadru/verifica.py).
# LibreOffice rulează cu un profil temporar în care stau fonturile standardului, deci nu se instalează nimic
# în sistem. Are nevoie de LibreOffice (soffice) și de pypdf.
#   sh verifica-export.sh [dosar de lucru]
set -eu
HERE=$(cd "$(dirname "$0")" && pwd)
WORK=${1:-$(mktemp -d)}
SOFFICE=${SOFFICE:-/Applications/LibreOffice.app/Contents/MacOS/soffice}
command -v "$SOFFICE" >/dev/null 2>&1 || SOFFICE=soffice
mkdir -p "$WORK/lo/user/fonts" "$WORK/in" "$WORK/pdf"
cp "$HERE"/../fonts/*.ttf "$WORK/lo/user/fonts/"
node "$HERE/genereaza.mjs" --out "$WORK/out" >/dev/null
# Nume distincte pe format: model-x.docx și model-x.xlsx ar da același PDF.
for f in "$WORK"/out/*; do
  b=$(basename "$f"); cp "$f" "$WORK/in/${b%.*}-${b##*.}.${b##*.}"
done
"$SOFFICE" -env:UserInstallation="file://$WORK/lo" --headless --convert-to pdf --outdir "$WORK/pdf" "$WORK"/in/* >/dev/null 2>&1
python3 "$HERE/../cadru/verifica.py" "$WORK/pdf"
