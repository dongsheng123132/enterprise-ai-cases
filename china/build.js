'use strict';
const fs=require('node:fs');
const data=require('./data.json'),groups=require('./industries.json');
const {csv}=require('../engine'),{artwork}=require('../art');
const read=f=>fs.readFileSync(__dirname+'/'+f,'utf8');
const write=(f,text)=>fs.writeFileSync(__dirname+'/'+f,text.trimEnd()+'\n');
const link=(position,slug='ai-business-consulting-process')=>'https://blog.hequbing.com/post?slug='+slug+'&utm_source=github&utm_medium=referral&utm_campaign=enterprise-ai-cases-cn&utm_content='+position;
const all=g=>data.filter(c=>c.industry===g.id);
const notes=[
 '按项目收录 100 例。61 条广东案例涉及本地企业或应用，含全国门店试点。20 条广东方案方记录以建设或服务团队归类，未限定客户厂址。另有 19 条其他地区项目。广东制造精选 30 例来自第一组，覆盖设计、生产、检测与维护。',
 '33 份公开资料中，一份可记载多个项目。清单只证明项目入选和公开的用途，试点与量产分别按原文表述。国内卷含外资在华工厂和中国企业的出海业务。部分机构按项目简称列示。',
 '资料核对日期为 2026-12-29。摘要依据公开披露，效果未经独立审计。试点、验收题和示意图由贺去病整理，所列机构与本库无委托或背书关系。请用脱敏历史数据离线验证。'
];
const notice='https://gxj.gz.gov.cn/yw/tzgg/content/post_10620000.html';
const ref=c=>c.publisher+' · '+c.locator;
const groupLine=c=>[c.region,c.city,c.focus].filter(Boolean).join('　/　');
const md=c=>'['+ref(c)+']('+c.source+')';
const asList=c=>'- '+c.id.toUpperCase()+' **'+c.organization+'** · '+c.title+' · '+md(c);
module.exports=function build({esc,image}){
  for(const dir of ['art','industries'])fs.mkdirSync(__dirname+'/'+dir,{recursive:true});
  const list=['# 国内企业 AI 落地案例 · 100 例',...notes,'[广东制造精选](guangdong.md) · [试点咨询]('+link('catalog')+'#contact) · [来源索引](sources.md)'];
  const grid=['# 中国企业 AI 落地案例库','**100 例 · 10 个行业 · 33 份公开资料**　[广东制造精选 30 例](guangdong.md) · [目录](library.md) · [出处索引](sources.md) · [CSV](cases.csv) · [JSON](data.json)',
    '[下载可搜索的离线版](https://github.com/dongsheng123132/enterprise-ai-cases/releases/latest/download/enterprise-ai-cases-china.html) · [企业试点与报价]('+link('readme')+'#contact) · [国际卷](../library.md)'];
  grid.push('| 行业图册 | 从一个问题开始 |\n|:---:|:---|\n'+groups.map(s=>'| [![专题](art/'+s.id+'.svg)](industries/'+s.id+'.md) | **['+s.num+' · '+s.name+'　'+all(s).length+' 例](industries/'+s.id+'.md)**<br>'+s.question+' |').join('\n'));
  write('README.md',[...grid,'## 选样口径',...notes].join('\n\n'));
  const picks=['# 广东制造 · 30 个可从工序开始的试点','从一个现场问题出发，先找可比样本，再约定谁来裁定分歧。下列试点为编辑建议。','[完整图册](README.md) · [与贺去病讨论试点]('+link('guangdong')+'#contact)'];
  for(const focus of new Set(data.map(c=>c.focus).filter(Boolean))){
    const items=data.filter(c=>c.focus===focus);
    picks.push('## '+focus+' · '+items.length+' 例','![工序](art/'+items[0].industry+'.svg)');
    for(const c of items)picks.push('### '+c.city+' · '+c.organization+' · '+c.title,c.record+'　'+md(c),'**试点**　'+c.pilot+'　**验收**　'+c.check);
  }
  write('guangdong.md',picks.join('\n\n'));
  const sources=['# 来源与原文定位', '可用浏览器页内查找定位关键词。广州案例集若无法跳页，从[市工信局通知]('+notice+')打开附件 2，按 PDF 文件页码查找。若网站限制访问，可按发布方与标题检索。'];
  const docs=Object.groupBy(data,c=>c.source.split('#')[0]);
  for(const [url,items] of Object.entries(docs)){
    const first=items[0];
    sources.push('## '+first.publisher+' · ['+first.sourceTitle.split('典型案例集 · ')[0]+(first.kind==='官方案例集'?'典型案例集':'')+']('+url+')',
      items.map(c=>'- '+c.id.toUpperCase()+' '+c.organization+' · ['+c.locator+']('+c.source+')').join('\n'));
  }
  write('sources.md',sources.join('\n\n'));
  function chapter(s){
    const items=all(s);
    write('art/'+s.id+'.svg',artwork(s));
    list.push('## ['+s.num+' · '+s.name+'](industries/'+s.id+'.md)',items.map(asList).join('\n'));
    const page=['# '+s.num+' · '+s.name+' AI 落地案例','![专题](../art/'+s.id+'.svg)','## '+s.question,s.insight,'**建议试点**　'+s.exercise+'　**复盘指标**　'+s.metrics,'[贺去病实务手记]('+link('topic-'+s.id,s.slug)+') · [来源说明](../sources.md) · [返回图册](../README.md)','首段为公开资料摘要。试点及验收问题由贺去病拟定。'];
    for(const c of items)page.push('## '+c.id.toUpperCase()+' · '+c.organization+' · '+c.title,groupLine(c),c.record,'**试点**　'+c.pilot,'**验收**　'+c.check,md(c)+'　'+c.sourceTitle);
    page.push('[讨论试点与报价]('+link('review-'+s.id)+'#contact) · [广东制造精选](../guangdong.md)');
    write('industries/'+s.id+'.md',page.join('\n\n'));
    return `<section class="chapter" id="group-${s.id}">
<div class="opener">${image(s)}<div><small>${s.num}　 /　${esc(s.en.toUpperCase())}</small>
<h2>${esc(s.name)}</h2><b>${esc(s.question)}</b><p>${esc(s.insight)}</p></div></div>
<div class="lab"><div><b>试点设计　</b>${esc(s.exercise)}</div><span>${esc(s.metrics)}</span></div>
<div class="cards">${items.map(c=>`<article id="case-${c.id}">
<small>${c.id.toUpperCase()}　 /　${esc(c.organization)}</small><h3>${esc(c.title)}</h3>
<span class="region">${esc(groupLine(c))}</span><p>${esc(c.record)}</p>
<p><b>试点　</b>${esc(c.pilot)}</p><p><b>验收　</b>${esc(c.check)}</p>
<div class="evidence">${esc(c.kind)} · ${esc(c.sourceTitle)}<br>${esc(c.locator)}${c.kind==='官方案例集'?'　<a href="'+notice+'">附件入口</a>':''}</div>
<div class="actions"><a class="source" href="${esc(c.source)}" rel="noopener noreferrer" target="_blank">${esc(c.publisher)}原文 ↗</a><button>导出试点单 ↓</button></div>
</article>`).join('\n')}</div>
<div class="actions"><a class="context" href="${esc(link('chapter-'+s.id,s.slug))}">延伸阅读 · 贺去病实务手记 ↗</a><a href="#directory">行业目录 ↑</a></div>
</section>`;
  }
  const pieces={
    CSS:'<style>'+read('../style.css')+read('style.css')+'</style>',
    JS:'<script id="records" type="application/json">'+JSON.stringify(data).replace(/</g,'\\u003c')+'</script>\n<script>\n'+read('../engine.js')+read('../app.js')+'</script>',
    mosaic:[0,1,2,3].map(i=>image(groups[i])).join(''),
    options:groups.map(s=>'<option value="'+s.id+'">'+s.name+'</option>').join(''),
    kinds:[...new Set(data.map(c=>c.kind))].map(k=>'<option>'+k+'</option>').join(''),
    directory:groups.map(s=>'<a href="#group-'+s.id+'"><small>'+s.num+'</small>'+s.name+'</a>').join('\n'),
    chapters:groups.map(chapter).join('\n'),
    notes:notes.map(t=>'<p>'+t+'</p>').join('\n')
  };
  write('index.html',read('page.html').replace(/<!-- (\w+) -->/g,(_,k)=>pieces[k]));
  write('library.md',list.join('\n\n'));
  fs.writeFileSync(__dirname+'/cases.csv',csv(data).replaceAll('\r\n','\n'));
};
