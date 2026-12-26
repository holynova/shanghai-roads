import test from 'node:test';
import assert from 'node:assert/strict';
import worker from '../worker.js';
const ASSETS = {fetch:async () => new Response('0123456789', {
  headers:{'Content-Type':'video/mp4', 'Content-Length':'10', 'ETag':'"v1"'}
})};
for (const [value,status,bytes,range] of [
  ['0-1',206,'01','0-1/10'],['2-4',206,'234','2-4/10'],['-2',206,'89','8-9/10'],
  ['8-77',206,'89','8-9/10'],['10-',416,'','*/10'],['0-',206,'0123456789','0-9/10']
]) {
  test('Range bytes='+value, async () => {
    const req = new Request('https://roads.xiaosang.cc/videos/wide.mp4', {headers:{Range:'bytes='+value}});
    const result = await worker.fetch(req,{ASSETS});
    assert.equal(result.status,status);
    assert.equal(result.headers.get('Content-Range'),'bytes '+range);
    assert.equal(await result.text(),bytes);
  });
}
