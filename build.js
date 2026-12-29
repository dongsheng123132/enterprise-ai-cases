'use strict';
const fs=require('node:fs');
const read=f=>fs.readFileSync(__dirname+'/'+f,'utf8');
const data=fs.existsSync(__dirname+'/data.json')?JSON.parse(read('data.json')):{example:read('example.html')};
const script=read('engine.js')+'\nconst data='+JSON.stringify(data).replace(/</g,'\\u003c')+';\n'+read('app.js');
const page=read('page.html').replace('<!-- CSS -->',()=>'<style>\n'+read('style.css')+'</style>')
  .replace('<!-- JS -->',()=>'<script>\n'+script+'</script>');
fs.writeFileSync(__dirname+'/index.html',page);
const library=data.map(c=>[
  '## '+c.id,'### '+c.title,c.organization+' · '+c.kind+' · '+c.category,
  c.record,'**建议试点**　'+c.pilot,'**验收问题**　'+c.check,
  '[核对原文]('+c.source+(c.source.includes('blog.hequbing.com')?'&utm_source=github&utm_medium=referral&utm_campaign=enterprise-ai-cases&utm_content=library':'')+')'
].join('\n\n')).join('\n\n');
fs.writeFileSync(__dirname+'/library.md','# 企业 AI 落地案例与试点清单\n\n公开案例为资料摘要，试点和验收问题由本库提出。\n\n'+library+'\n');
