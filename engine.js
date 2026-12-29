'use strict';
function filterCases(data,query,category,kind) {
  const terms=query.toLowerCase().trim().split(/\s+/);
  return data.filter(c=>(!category||category===c.category)&&(!kind||kind===c.kind)&&
    terms.every(term=>[c.title,c.category,c.organization,c.record,c.pilot,c.check].join(' ').toLowerCase().includes(term)));
}
function brief(c) {
  return [c.title,c.kind+' · '+c.organization,c.record,c.source,'','试点建议',c.pilot,'验收问题',c.check,
    '负责人 ______　样本版本 ______　复核日期 ______','原流程用时 ______　试点用时（含复核）______','失败样例 ______　上线前置条件 ______　回退办法 ______'].join('\n');
}
if(typeof module!=='undefined')module.exports={filterCases,brief};
