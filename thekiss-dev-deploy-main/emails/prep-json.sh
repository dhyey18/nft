#!/bin/bash
html=$(sed -e "s/\"/\\\\\\\\\"/g" $1 | perl -pe 's/^\s+//g' | perl -pe 's/[\n|\r|\t]//g')
filename=$(echo "$1" | sed 's/\.[^.]*$//')

sed -e "s|###HTML###|$html|g" $filename.json > .tmp.json
