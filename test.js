const {test}=require('node:test'),assert=require('node:assert/strict');
const {filterCases,brief}=require('./engine'),data=require('./data.json');
test('sources, scope and exports',()=>{
  assert.equal(new Set(data.map(c=>c.source)).size,16);
  for(const c of data){assert.equal(new URL(c.source).protocol,'https:');assert.ok(brief(c).includes(c.check));}
  assert.equal(filterCases(data,'','','厂商案例').length,10);
});
test('combined filters and no match',()=>{
  assert.equal(filterCases(data,'CAD 190','工程交付','自有记录').length,1);
  assert.equal(filterCases(data,'Stripe','','方法示例').length,0);
});
