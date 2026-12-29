'use strict';
function filterCases(data,query='',category='',kind=''){
  const terms=query.toLowerCase().trim().split(/\s+/);
  return data.filter(c=>(!category||category===c.industry||category===c.category)&&(!kind||kind===c.kind)&&
    terms.every(term=>[c.title,c.category,c.organization,c.record,c.pilot,c.check,c.sourceTitle,c.id].join(' ').toLowerCase().includes(term)));
}
function brief(c) {
  return [c.organization+' · '+c.title,c.category,c.record,c.kind+' · '+c.sourceTitle,c.source,'核对日期 '+c.verified,
    '','贺去病 · 本地试点建议',c.pilot,'验收问题',c.check,
    '负责人 ______　样本版本 ______　复核日期 ______','原流程用时 ______　试点用时（含复核）______',
    '失败样例 ______　上线前置条件 ______　回退办法 ______'].join('\n');
}
function csv(rows){
  const quote=x=>'"'+String(x).replaceAll('"','""')+'"';
  const fields=['organization','category','title','record','pilot','check','kind','sourceTitle','source','verified'];
  return '\uFEFF'+[['机构','行业','任务','原文摘要','建议试点','验收问题','发布方','原文标题','来源','核对日期'],...rows.map(c=>fields.map(f=>c[f]))]
    .map(r=>r.map(quote).join(',')).join('\r\n')+'\r\n';
}
if(typeof module!=='undefined')module.exports={filterCases,brief,csv};
