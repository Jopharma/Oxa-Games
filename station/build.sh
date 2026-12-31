#!/bin/sh
# محطة الصحراوي: بيجمع اللعبة بملف station.js. الناس والسيارات والخامات من محرك معلّم (../m3allem/src)
cd "$(dirname "$0")" || exit 1
M=../m3allem/src
{ echo '/* محطة الصحراوي - OXA GAMES. ملف مبني من station/src، لا تعدّل هون */'; echo '(()=>{"use strict";const M3PH=[];'
for f in $M/3-kit.js $M/3b-people.js $M/3c-place.js $M/3d-post.js $M/4c-cars.js; do cat $f; echo; done | sed "s/const FT='[^']*'/const FT='Changa,Tajawal,\"Segoe UI\",Tahoma,sans-serif'/; s/كبسة//g"
sed -n '/^const M3A=/,/^return{init,resume/p' $M/6-ui.js; grep '^const M3I=\|^const m3i=' $M/6-ui.js
for f in src/0-ui.js src/1-data.js src/2-sim.js src/3-art.js src/4-world.js src/5-game.js; do sed '/^if(typeof module/d' $f; echo; done
echo 'window.STN=SG;})();'; } > station.js
cp src/style.css station.css
[ -f font-ar.woff2 ] || cp ../lobby/art/changa-arabic-800-normal.woff2 font-ar.woff2
[ -f font-la.woff2 ] || cp ../lobby/art/changa-latin-800-normal.woff2 font-la.woff2
for b in m3people.bin m3place.bin; do cmp -s ../$b $b || cp ../$b $b; done
node --check station.js && V=$(cat station.js station.css | md5sum | cut -c1-8) && sed -i "s/station\.\(js\|css\)?v=[0-9a-z]*/station.\1?v=$V/g; " index.html && sed -i "s/const V='[^']*'/const V='$V'/" sw.js && wc -c station.js
