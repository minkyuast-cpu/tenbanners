// 새로 지은 필살기 5번 몫의 화면 시험 (몸통은 tools/sk2-check.js). ID=이름,… 이면 그 영웅만
'use strict';
module.exports = require('./sk2-check')(require('../docs/sk2/roster-5.json').map(h => h.id));
