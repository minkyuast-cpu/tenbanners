// 8.7.30부터는 결투가 끝나면 남은 효과도 사라지는지 검사한다.
// 그보다 앞서 넣은 들판과 계승 시험도 유지한다.
const progress=require('../docs/ultimate-progress.json');
const start=progress.findIndex(o=>o.version==='8.7.30');
if(start<0)throw Error('남은 효과 시험의 첫 판을 찾을 수 없어요.');
const field=['8.7.25','8.7.27','8.7.28'];
module.exports=progress.map((o,i)=>({...o,after:i>=start}))
  .filter(o=>o.after||field.includes(o.version));
