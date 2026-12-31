#!/bin/sh
# ليل عمّان: بيجمع اللعبة بملف amman.js. عدّة الرسم وسيارات السير من محرك معلّم (../m3allem/src)
cd "$(dirname "$0")" || exit 1
M=../m3allem/src
{ echo '/* ليل عمّان - OXA GAMES. ملف مبني من amman/src، لا تعدّل هون */'; echo '(()=>{"use strict";const M3PH=[];'
for f in $M/3-kit.js $M/4c-cars.js $M/3b-people.js src/0-ui.js src/1-data.js src/2-map.js src/3-sim.js src/4-cars.js src/5-world.js src/5b-show.js src/6-audio.js src/7-game.js; do sed '/^if(typeof module/d' $f; echo; done
echo 'window.ANM=AGm;})();'; } > amman.js
cp src/style.css amman.css
cmp -s ../m3people.bin m3people.bin || cp ../m3people.bin .
cmp -s ../station/three.module.min.js three.module.min.js || cp ../station/three.module.min.js .
node --check amman.js && V=$(cat amman.js amman.css | md5sum | cut -c1-8) && sed -i "s/amman\.\(js\|css\)?v=[0-9a-z]*/amman.\1?v=$V/g" index.html && sed -i "s/const V='[^']*'/const V='$V'/" sw.js && wc -c amman.js
