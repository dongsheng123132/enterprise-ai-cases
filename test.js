'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs');
const {filterCases,brief,csv}=require('./engine'),data=require('./data.json'),groups=require('./industries.json');
const read=f=>fs.readFileSync(__dirname+'/'+f,'utf8');
const html=read('index.html');
test('100 distinct institutions and first-party publisher stories',()=>{
  assert.equal(data.length,100);
  for(const field of ['organization','id','source','record','pilot','check']){
    assert.equal(new Set(data.map(c=>c[field].toLowerCase().trim())).size,100,field);
  }
  for (const c of data){
    assert.equal(c.source,c.kind==='Anthropic'?'https://claude.com/customers/'+c.id:'https://openai.com/index/'+c.id+'/');
    assert.ok(c.sourceTitle&&c.verified&&c.title);
    assert.ok(brief(c).includes(c.check)&&brief(c).includes(c.source));
  }
  assert.equal(filterCases(data,'','','Anthropic').length,81);
  assert.equal(filterCases(data,'','','OpenAI').length,19);
});
test('Every sector is illustrated and has 10 records in both formats',()=>{
  assert.equal(groups.length,10);
  for(const s of groups){
    const items=filterCases(data,'',s.id);
    assert.equal(items.length,10);
    const md=read('industries/'+s.id+'.md'),svg=read('art/'+s.id+'.svg');
    assert.ok(md.includes('../art/'+s.id+'.svg'));
    assert.ok(svg.includes('<svg')&&!/NaN|undefined|<script/.test(svg));
    for(const item of items){
      assert.ok(md.includes(item.source)&&md.includes(item.check));
      assert.ok(html.includes('id="case-'+item.id+'"')&&html.includes('href="'+item.source+'"'));
    }
  }
  assert.equal((html.match(/<article id="case-/g)||[]).length,100);
  assert.equal(require('./appendix.json').filter(x=>data.some(c=>x.id===c.id)).length,0);
});
test('Combined filters, no match, CSV and embedded data',()=>{
  assert.equal(filterCases(data,'Stripe 开发','payments','OpenAI').length,1);
  assert.equal(filterCases(data,'Stripe','learning').length,0);
  assert.equal(read('cases.csv'),csv(data).replaceAll('\r\n','\n'));
  assert.deepEqual(JSON.parse(html.match(/<script id="records" type="application\/json">(.+?)<\/script>/)[1]),data);
  assert.equal(csv(data).trim().split('\n').length,101);
  assert.ok(!html.includes('<script src'));
});
