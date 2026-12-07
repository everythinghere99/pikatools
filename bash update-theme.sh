#!/usr/bin/env bash
set -e
​Add theme.js to root legal HTML files
​for file in privacy.html terms.html; do
if [ -f "$file" ] && ! grep -q "theme.js" "$file"; then
sed -i 's|</head>|    <script src="theme.js?v=1"></script>\n</head>|' "$file"
echo "Updated $file"
fi
done
​Add ../theme.js to all 17 tool HTML files inside tools/
​for file in tools/*.html; do
if [ -f "$file" ] && ! grep -q "theme.js" "$file"; then
sed -i 's|</head>|    <script src="../theme.js?v=1"></script>\n</head>|' "$file"
echo "Updated $file"
fi
done
​echo "Done! All HTML pages now support Day/Night mode."