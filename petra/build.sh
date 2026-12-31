#!/bin/sh
# تحت البترا: بيجمع اللعبة بملف petra.js. عدّة الرسم والناس من محرك معلّم (../m3allem/src)
cd "$(dirname "$0")" || exit 1
M=../m3allem/src
{ echo '/* تحت البترا - OXA GAMES. ملف مبني من petra/src، لا تعدّل هون */'; echo '(()=>{"use strict";const M3PH=[];'
for f in $M/3-kit.js $M/3b-people.js $M/3d-post.js; do cat $f; echo; done | sed "s/const FT='[^']*'/const FT='\"El Messiri\",Tahoma,sans-serif'/"
for f in src/0-ui.js src/1-data.js src/2-gen.js src/3-sim.js src/4-art.js src/5-world.js src/6-audio.js src/7-game.js; do sed '/^if(typeof module/d' $f; echo; done
echo 'window.PTR=PGm;})();'; } > petra.js
cp src/style.css petra.css
for b in m3people.bin; do cmp -s ../$b $b || cp ../$b $b; done; cmp -s ../station/three.module.min.js three.module.min.js || cp ../station/three.module.min.js .
node --check petra.js && node --check night.js && V=$(cat petra.js petra.css night.js | md5sum | cut -c1-8) && sed -i "s/\(petra\|night\)\.\(js\|css\)?v=[0-9a-z]*/\1.\2?v=$V/g" index.html && sed -i "s/const V='[^']*'/const V='$V'/" sw.js && wc -c petra.js
