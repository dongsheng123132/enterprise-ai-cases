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

const china=require('./china/data.json'),topics=require('./china/industries.json');
test('China edition: 100 traceable cases, 33 documents, independent pilots',()=>{
  const book=read('china/index.html'),sources=read('china/sources.md');
  assert.deepEqual(JSON.parse(book.match(/<script id="records" type="application\/json">(.+?)<\/script>/)[1]),china);
  assert.equal(china.length,100);
  for(const field of ['id','organization','title','record','pilot','check'])
    assert.equal(new Set(china.map(c=>c[field])).size,100,field);
  assert.equal(new Set(china.map(c=>c.source.split('#')[0])).size,33);
  assert.equal(new Set(china.map(c=>c.source+' '+c.locator)).size,100);
  assert.equal(topics.length,10);
  for(const s of topics){
    const svg=read('china/art/'+s.id+'.svg');
    assert.ok(svg.includes('<svg')&&!/NaN|undefined|<script/.test(svg));
    assert.ok(book.includes(Buffer.from(svg.trim()).toString('base64')));
  }
  for(const c of china){
    assert.equal(topics.find(s=>s.id===c.industry).name,c.category);
    assert.ok(c.publisher&&c.locator&&c.verified&&c.sourceTitle&&c.city);
    assert.equal(new URL(c.source).protocol,'https:');
    const chapter=read('china/industries/'+c.industry+'.md');
    assert.ok(chapter.includes(c.source)&&chapter.includes(c.pilot)&&chapter.includes(c.check));
    assert.ok(sources.includes('['+c.locator+']('+c.source+')'));
    assert.ok(brief(c).includes(c.locator)&&brief(c).includes(c.source));
    if(c.kind==='官方案例集')assert.equal(new URL(c.source).hash,'#page='+c.locator.match(/\d+/)[0]);
  }
  assert.equal(read('china/cases.csv'),csv(china).replaceAll('\r\n','\n'));
});
test('China region, manufacturing, city and source filters',()=>{
  for(const [r,n] of Object.entries({'广东案例':61,'广东方案方':20,'其他地区':19,focus:30}))
    assert.equal(filterCases(china,'','','',r).length,n);
  for(const c of filterCases(china,'','','','focus')){
    assert.equal(c.region,'广东案例');
    assert.ok(read('china/guangdong.md').includes(c.record));
  }
  assert.equal(filterCases(china,'东莞 焊点','electronics','产业报道','focus')[0].id,'cn026');
  assert.equal(filterCases(china,'常德烟机','','','广东案例').length,0);
});
