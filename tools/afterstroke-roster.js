// 도감에서 회전해 보고 전당 양쪽에서도 남은 효과를 확인할 위인들.
// 이전에 넣은 들판과 계승 시험도 같은 명단에서 고른다.
const progress=require('../docs/ultimate-progress.json');
const turns=new Set(['8.7.30','8.7.31','8.7.32','8.7.33','8.7.34','8.7.35','8.7.36','8.7.37','8.7.38','8.7.39','8.7.40','8.7.41','8.7.42','8.7.43','8.7.44','8.7.45','8.7.46','8.7.47','8.7.48','8.7.49','8.7.50','8.7.51','8.7.52','8.7.53','8.7.57','8.7.58']);
const field=['8.7.25','8.7.27','8.7.28'];
module.exports=progress.filter(o=>turns.has(o.version)||field.includes(o.version))
  .map(o=>({...o,after:turns.has(o.version)}));
