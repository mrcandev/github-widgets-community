'use strict';
const assert = require('node:assert/strict');
const {once} = require('node:events');
const {start} = require('./server');
const {source} = require('./github');
const fs = require('node:fs');

async function test() {
  const demo = require('./preview.json');
  const app = start({load: async () => demo}).listen(0,'127.0.0.1');
  try {
    await once(app,'listening');
    const get = path => fetch('http://127.0.0.1:' + app.address().port + path);
    const page = await (await get('/')).text();
    assert(page.includes('https://github.com/sponsors/mrcandev'));
    assert(page.includes('https://github.com/mrcandev/github-widgets-community'));
    assert(!page.includes('href="https://github.com/SimerayCom/tugra"'));
    assert.equal(await (await get('/agpl.txt')).text(), fs.readFileSync('LICENSE','utf8'));
    assert.equal(await (await get('/notice.txt')).text(), fs.readFileSync('NOTICE','utf8'));
    assert.deepEqual(await (await get('/api/stats')).json(),{enabled:false});
    const data = await (await get('/api/cards?user=mrcandev')).json();
    assert.equal(data.login,'mrcandev');
    const feed = source({request:async () => Response.json({private:true,full_name:'example/internal'})});
    await assert.rejects(feed.load('example','example/internal','project'),{status:404});
    console.log('Source, sponsor, license, API, self-hosting and public repository checks passed');
  } finally { app.close() }
}
test().catch(e=>{console.error(e);process.exitCode=1});
