#!/bin/sh
# גרסה חדשה לפני כל העלאה: V1.0 ← V1.1. אותו מספר גם מרענן את הקבצים בדפדפן. אפשר גם: sh bump.sh 2.0
cd "$(dirname "$0")" && o=$(sed -n 's/.*id="ver">V\([0-9.]*\)<.*/\1/p' index.html) && n=${1:-${o%.*}.$((${o##*.} + 1))} && sed -i "s/id=\"ver\">V$o</id=\"ver\">V$n</; s/?v=$o\"/?v=$n\"/g" index.html && echo "V$n"
