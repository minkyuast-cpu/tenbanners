// 실제 등록된 기본·각성 두 벌을 영웅별 작업 기록과 대조한다. 배포 여부는 공개판과 따로 확인한다.
'use strict';
const A = require('node:assert/strict'), D = require('./load')({checkKinds:true});
const log = require('../docs/sk2/redesign.json');
const roster = Object.keys(D.sk2.HERO), done = new Set(), versions = new Set();
A.equal(roster.length, 390);
A.deepEqual(roster.slice().sort(), Object.keys(D.WI).sort());
for (const release of log.releases) {
  A.match(release.version, /^\d+\.\d+\.\d+$/);
  A.ok(!versions.has(release.version) && release.heroes.length, release.version);
  versions.add(release.version);
  for (const {id, base, awakened} of release.heroes) {
    A.ok(roster.includes(id) && !done.has(id), '명단 밖이거나 중복된 영웅 ' + id);
    A.ok(base && awakened && base !== awakened, id + ' 기본과 각성 변경 기록');
    for (const big of [false, true]) {
      const key = D.wiUlt(id, big);
      A.equal(D.SKILLS[key].wi, id);
      A.equal(D.SKFX[key].guest, id);
    }
    done.add(id);
  }
}
const left = roster.filter(id => !done.has(id));
if (process.argv.includes('--list')) {
  const classes = {};
  for (const id of left) (classes[D.WI[id].cls] ||= []).push(id);
  for (const [cls, ids] of Object.entries(classes)) console.log(cls, ids.join(' '));
}
console.log('PASS 개별 연출 기록 ' + done.size + '/' + roster.length + ' · 남은 위인 ' + left.length);
