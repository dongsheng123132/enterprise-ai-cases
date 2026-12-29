const $=id=>document.getElementById(id);
const data=JSON.parse($('records').textContent);
function save(name,text){
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));
  a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);
}
const filters=['area','kind','region'].filter(id=>$(id));
let found=[];
function render(){
  found=filterCases(data,$('search').value,$('area').value,$('kind').value,$('region')?.value);
  const ids=new Set(found.map(c=>c.id));
  for(const c of data) $('case-'+c.id).hidden=!ids.has(c.id);
  for(const block of document.querySelectorAll('.chapter')){
    block.hidden=!block.querySelector('article:not([hidden])');
  }
  $('empty').hidden=!!found.length;
  $('export').disabled=!found.length;
  $('count').textContent='符合 '+found.length+' / '+data.length+' 条';
}
function clearFilters(){
  for(const id of [...filters,'search'])$(id).value='';
  render();
}
for(const id of filters)$(id).onchange=render;
$('search').oninput=render;
$('clear').onclick=clearFilters;
$('export').onclick=()=>save($('region')?'china-cases.csv':'enterprise-ai-cases.csv',csv(found));
for(const c of data){
  $('case-'+c.id).querySelector('button').onclick=()=>save(c.id+'-pilot.txt',brief(c));
}
function follow(){
  const id=location.hash.slice(1);
  if(id==='factories'&&$('region')){
    clearFilters();
    $('region').value='focus';
    render();
    $('find').scrollIntoView();
    return;
  }
  if(id.startsWith('case-')||id.startsWith('group-')){
    const target=$(id);
    if(target){clearFilters();target.scrollIntoView();}
  }
}
$('directory').addEventListener('click',clearFilters);
$('focusLink')?.addEventListener('click',()=>{if(location.hash==='#factories')follow()});
window.addEventListener('hashchange',follow);
render();follow();
