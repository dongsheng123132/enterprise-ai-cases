'use strict';
const fs=require('node:fs');
const data=require('./data.json'),groups=require('./industries.json'),extras=require('./appendix.json');
const {artwork}=require('./art'),{csv}=require('./engine');
const read=f=>fs.readFileSync(__dirname+'/'+f,'utf8');
const write=(f,text)=>fs.writeFileSync(__dirname+'/'+f,text.trimEnd()+'\n');
const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const tracking=(slug,position)=>'https://blog.hequbing.com/post?slug='+slug+'&utm_source=github&utm_medium=referral&utm_campaign=enterprise-ai-cases&utm_content='+position;
const consult=position=>tracking('ai-business-consulting-process',position)+'#contact';
const image=s=>'<img width="700" height="440" alt="'+s.name+'行业插图" src="data:image/svg+xml;base64,'+Buffer.from(artwork(s)).toString('base64')+'">';
const all=s=>data.filter(c=>c.industry===s.id);
const count=(n)=>String(n).padStart(3,'0');
const key=c=>count(data.indexOf(c)+1);
for(const dir of ['art','industries'])fs.mkdirSync(__dirname+'/'+dir,{recursive:true});
function chapter(s){
  const items=all(s);
  if(items.length!==10)throw Error('Expected 10 organizations in '+s.id);
  write('art/'+s.id+'.svg',artwork(s));
  const page=['# '+s.num+' · '+s.name+' AI 落地案例','![行业专题](../art/'+s.id+'.svg)',
    '## '+s.question,s.insight,'**试点建议**　'+s.exercise,'**复盘指标**　'+s.metrics,
    '[相关实务文章 ↗]('+tracking(s.slug,'topic-'+s.id)+') · [返回案例总目录](../library.md)',
    '以下摘要来自模型厂商公开的客户案例和访谈，未经独立审计。试点建议与验收问题由贺去病整理。'];
  for(const c of items)page.push('## '+key(c)+'　'+c.organization+' · '+c.title,c.record,'**试点建议**　'+c.pilot,
    '**如何验收**　'+c.check,'['+c.kind+' 原文 · '+c.sourceTitle.replace(/[\[\]]/g,'')+']('+c.source+')');
  page.push('---','[讨论企业试点 ↗]('+consult('review-'+s.id)+') · [企业 AI 回本计算器](https://github.com/dongsheng123132/ai-workflow-roi) · [返回全部专题](../library.md)');
  write('industries/'+s.id+'.md',page.join('\n\n'));
  return `<section class="chapter" id="group-${s.id}">
<div class="opener">${image(s)}<div><small>${s.num}　 /　${esc(s.en.toUpperCase())}</small>
<h2>${esc(s.name)}</h2><b>${s.question}</b><p>${s.insight}</p></div></div>
<div class="lab"><div><b>试点设计　</b>${s.exercise}</div><span>${s.metrics}</span></div>
<div class="cards">${items.map(c=>`<article id="case-${c.id}">
<small>${key(c)}　 /　${esc(c.organization)}</small><h3>${esc(c.title)}</h3>
<p>${esc(c.record)}</p><p><b>试点　</b>${esc(c.pilot)}</p><p><b>验收　</b>${esc(c.check)}</p>
<div class="actions"><a class="source" href="${esc(c.source)}" title="${esc(c.sourceTitle)}" rel="noopener noreferrer" target="_blank">${c.kind} 原文 ↗</a><button>导出试点单 ↓</button></div>
</article>`).join('\n')}</div>
<div class="actions"><a class="context" href="${esc(tracking(s.slug,'chapter-'+s.id))}">延伸阅读 · 贺去病实务手记 ↗</a><a href="#directory">行业目录 ↑</a></div>
</section>`;
}
function build(){
  const chapters=groups.map(chapter).join('\n');
  const directory=groups.map(s=>`<a href="#group-${s.id}"><small>${s.num}</small>${s.name}</a>`).join('\n');
  const source=read('page.html').replace('<!-- CSS -->',()=>'<style>\n'+read('style.css')+'</style>')
    .replace('<!-- JS -->',()=>'<script id="records" type="application/json">'+JSON.stringify(data).replace(/</g,'\\u003c')+'</script>\n<script>\n'+read('engine.js')+read('app.js')+'</script>')
    .replace('<!-- mosaic -->',()=>[0,2,5,7].map(i=>image(groups[i])).join(''))
    .replace('<!-- options -->',()=>groups.map(s=>'<option value="'+s.id+'">'+s.name+'</option>').join(''))
    .replace('<!-- directory -->',()=>directory)
    .replace('<!-- chapters -->',()=>chapters);
  write('index.html',source);
  fs.writeFileSync(__dirname+'/cases.csv',csv(data).replaceAll('\r\n','\n'));
  const list=['# 企业 AI 落地案例总目录','100 家机构 · 十个行业 · [完整 CSV](cases.csv) · [试点咨询]('+consult('catalog')+')'];
  for(const s of groups){
    list.push('## ['+s.num+' · '+s.name+'](industries/'+s.id+'.md)',s.question,
      all(s).map(c=>'- '+key(c)+' **'+c.organization+'** · '+c.title+' · [原文]('+c.source+')').join('\n'));
  }
  list.push('## 附录 · 自有记录与方法示例','以下六篇不计入 100 家机构。',
    extras.map(c=>'- ['+c.title+']('+c.source+'&utm_source=github&utm_medium=referral&utm_campaign=enterprise-ai-cases&utm_content=appendix) · '+c.record).join('\n'));
  write('library.md',list.join('\n\n'));
  const grid=groups.map(s=>'| [![主题插图](art/'+s.id+'.svg)](industries/'+s.id+'.md) | **['+s.num+' · '+s.name+'](industries/'+s.id+'.md)**<br>'+s.question+'<br>'+all(s).map(c=>c.organization).slice(0,3).join(' · ')+' 等 |').join('\n');
  write('README.md',read('README.template.md').replace('<!-- grid -->',()=>grid));
}
build();
require('./china/build')({esc,image});
