'use strict';
module.exports=(page,shot,L)=>require('./test-bait')(page,shot,L,{
  hero:'donkey',state:'echo',
  rest:{count:3,late:2,first:.2,last:.6},
  awake:{count:9,late:3,first:.15,last:.75}
});
