#!/bin/sh
# livres/index.html = la même page que index.html, servie depuis /livres/ (à relancer après chaque modification)
sed -e 's|<head>|<head><base href="../">|' -e 's|href="manifest.json"|href="livres/manifest.json"|' -e 's|href="icon-192.png"|href="livres/icon-192.png"|' index.html > livres/index.html
