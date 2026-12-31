#!/bin/bash
# 화면 시험을 몫으로 나눠 돌린다 (여러 기계가 한 몫씩 맡으면 전체 시험이 그만큼 빨리 끝난다).
#   tools/regress.sh [k] [n] [P] [dist]
#   k/n: n 몫 가운데 k 번째만 돌린다 (기본 1 1 = 전부). P: 함께 돌릴 수 (기본 3. 더 올리면 시간에 민감한 시험이 흔들린다)
#   dist: 빌드 폴더 (기본 ../dist. 돌리는 동안 다시 빌드할 것이면 복사본을 넘긴다)
#   결과: ../regress/k<k>of<n>/SUMMARY 에 PASS · FAIL · NONE 한 줄씩, 끝에 DONE. 시험마다 <이름>.log 와 o_<이름>/ 캡처
#   실패한 시험은 혼자 다시 돌려 본다: W=390 H=844 DSF=2 OUT=<폴더> PAGE=<dist>/test.html node tools/shot.js tools/<시험>.js
K=${1:-1}; N=${2:-1}; P=${3:-3}
TB=$(cd "$(dirname "$0")/.." && pwd); D=${4:-$TB/../dist}; O=$TB/../regress/k${K}of${N}
rm -rf "$O"; mkdir -p "$O"; : > "$O/SUMMARY"
one() {
  t=${1%%:*}; export PROL_PART= PORT=; n=$(basename "$t" .js); case "$1" in *:*) export PROL_PART=${1##*:} PORT=${1##*:}; n=${n}_$PROL_PART;; esac; cd "$TB"; mkdir -p "$O/o_$n"      # 「파일:a」 = 긴 시험(t_prologue)의 한 묶음
  H=844 OUT="$O/o_$n" PAGE="$D/test.html" timeout 900 node tools/shot.js "$t" > "$O/$n.log" 2>&1
  if grep -qE "FAIL|Error" "$O/$n.log"; then echo "FAIL $n" >> "$O/SUMMARY"
  elif grep -q "^PASS" "$O/$n.log"; then echo "PASS $n" >> "$O/SUMMARY"
  else echo "NONE $n" >> "$O/SUMMARY"; fi
}
export -f one; export TB D O
ls "$TB"/tools/t_*.js | sort | sed -E 's#^(.*/t_prologue\.js)$#\1:a\n\1:b\n\1:c#; s#^(.*/t_portrait\.js)$#\1:a\n\1:b\n\1:c\n\1:d#; s#^(.*/t_afterstroke\.js)$#\1:a\n\1:b#' | awk -v k="$K" -v n="$N" '(NR - 1) % n == k - 1' | xargs -P "$P" -I{} bash -c 'one {}'
echo DONE >> "$O/SUMMARY"
echo "$(grep -c '^PASS' "$O/SUMMARY") pass, $(grep -cE '^(FAIL|NONE)' "$O/SUMMARY") not passed"; ! grep -E '^(FAIL|NONE)' "$O/SUMMARY"      # 떨어진 것이 있으면 이름을 보이고 1, 없으면 0 으로 끝난다
