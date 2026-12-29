function el(tag,text){const e=document.createElement(tag);if(text!==undefined)e.textContent=text;return e;}
const $=id=>document.getElementById(id);
function save(name,text){
  const a=el('a');a.download=name;
  a.href=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));
  a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);
}
function render(){
  const found=filterCases(data,$('search').value,$('area').value,$('kind').value);
  $('count').textContent='符合 '+found.length+' / '+data.length+' 条';
  $('results').replaceChildren();
  if(!found.length)$('results').append(el('p','没有匹配记录。试试搜索“复核”，或清除筛选。'));
  for(const c of found){
    const card=el('article'),tag=el('small',c.kind+'　/　'+c.organization);
    const link=el('a','核对原文 ↗');
    link.href=c.source+(c.source.startsWith('https://blog.hequbing.com/')?'&utm_source=github&utm_medium=referral&utm_campaign=enterprise-ai-cases&utm_content=case':'');
    link.target='_blank';link.rel='noopener noreferrer';
    const action=el('button','导出试点单 ↓');action.onclick=()=>save(c.id+'.txt',brief(c));
    const actions=el('div');actions.className='actions';actions.append(link,action);
    card.append(tag,el('h2',c.title),el('p',c.record),el('h3','可以怎么试'),el('p',c.pilot),el('b',c.check),actions);
    $('results').append(card);
  }
}
for(const [id,key] of [['area','category'],['kind','kind']]){
  for(const v of new Set(data.map(c=>c[key])))$(id).add(new Option(v,v));
  $(id).onchange=render;
}
$('search').oninput=render;
$('clear').onclick=()=>{for(const id of ['search','area','kind'])$(id).value='';render();};
render();
