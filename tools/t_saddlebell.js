'use strict';
module.exports=(page,shot,L)=>require('./test-bait')(page,shot,L,{
  hero:'jessie',state:'saddle',
  rest:{count:2,late:1,first:.05,last:1.05},
  awake:{count:6,late:3,first:.1,last:.9}
});
