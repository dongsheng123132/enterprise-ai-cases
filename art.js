'use strict';
// Original editorial illustrations. The perspective and gauges are decorative, not data scales.
const themes={red:['#381f1e','#b45e49','#ecc49d'],steel:['#112938','#6995a6','#93bbc8'],amber:['#32291f','#a26943','#e8b47f'],jade:['#0a302f','#448c85','#a1d4bc'],wine:['#302532','#93677d','#dbabbb']};
const times=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const gold='#f6c278',white='#f1eee1',black='#091822';
const rect=(x,y,w,h,c='url(#steel)',r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const line=(x,y,a,b,c=gold,w=1.5)=>`<path d="M${x} ${y}L${a} ${b}" stroke="${c}" stroke-width="${w}"/>`;
const circle=(x,y,r,f='none',s=gold,w=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const path=(d,c='none',s=white,w=1)=>`<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round"/>`;
const point=(x,y,z)=>[Math.round(350+x-y),Math.round(281+.46*(x+y)-z)];
const face=(a,c,s=white)=>path('M'+a.map(v=>point(...v).join(' ')).join('L')+'Z',c,s);
function block(x,y,z,w,d,h,cap='url(#top)',front='url(#steel)',side='url(#dark)'){
  const a=x+w,b=y+d,t=z+h;
  return face([[x,b,z],[a,b,z],[a,b,t],[x,b,t]],front)+
    face([[a,b,z],[a,y,z],[a,y,t],[a,b,t]],side)+
    face([[x,y,t],[a,y,t],[a,b,t],[x,b,t]],cap);
}
const iso=(a,b,c=gold,w=1)=>line(...point(...a),...point(...b),c,w);
function pageArt(id){
  const metal='url(#steel)',brass='url(#gold)',dark='url(#dark)',top='url(#top)';
  const base=block(-143,-105,-19,286,210,16,top,dark,dark);
  const rim=(x,y,r)=>circle(x,y,r,metal,white)+circle(x,y,r-7,black,gold)+circle(x,y,5,brass);
  const windows=(x,y,z,n,m,step=16)=>times(n,i=>times(m,j=>iso([x+i*step,y,z+j*16],[x+i*step+7,y,z+j*16],(i+3*j)%5?black:gold,6)));
  switch(id){
case 'electronics':return base+times(15,i=>{
      const x=-112+16*i;
      return iso([x,95,0],[x,68,0],gold,5)+iso([x,68,0],[x*.55,39,0])+iso([x,-95,0],[x*.47,-46,0],gold,2);
    })+times(2,i=>times(6,j=>block(-125+i*216,-78+j*23,0,35,12,13,brass)))+
      block(-76,-62,1,152,124,26,metal)+times(12,i=>block(-65+11*i,57,1,6,13,10,brass))+
      block(-62,-49,27,124,98,66,dark,metal)+block(-51,-39,94,102,78,8,brass)+
      times(5,i=>times(5,j=>block(-40+i*17,-31+j*13,103,13,10,3,dark)));
    case 'machinery':return base+block(-124,-76,0,248,45,132)+block(-128,-84,133,256,64,30,brass)+
      times(7,i=>block(-97,-17+i*16,0,194,10,13))+
      block(-44,-12,13,85,60,22,brass)+block(-33,-63,121,66,96,56)+
      block(-23,-16,79,46,41,42,metal,dark)+block(-9,-6,48,18,17,31,brass)+
      iso([0,3,48],[0,3,35],gold,3);
    case 'appliance':return rect(138,106,424,228,metal,12)+rect(150,117,296,206,dark,5)+
      circle(298,220,94,black,white,3)+times(5,i=>'<g transform="rotate('+i*72+' 298 220)">'+
      path('M298 220Q228 142 319 139Q366 149 298 220Z',metal)+'</g>')+
      times(6,i=>circle(298,220,27+i*12,'none','#e6ebda',.8))+circle(298,220,19,brass)+
      times(14,i=>rect(463,172+i*10,82,4,black))+rect(462,129,82,25,brass)+
      [181,486].map(x=>rect(x,334,42,12,brass)).join('');
    case 'textile':return base+times(3,i=>{
      const x=206+i*139,y=141+i*26;
      const disc=(h,f)=>'<ellipse cx="'+x+'" cy="'+(y+h)+'" rx="62" ry="23" fill="'+f+'" stroke="'+white+'"/>';
      return disc(125,brass)+rect(x-50,y,100,124,metal)+times(15,j=>disc(108-j*8,i===1?dark:metal))+
        disc(-6,brass)+rect(x-15,y-39,30,32,metal)+disc(-39,black).replace('rx="62"','rx="15"').replace('ry="23"','ry="6"');
    });
    case 'consumer':return rect(118,283,464,54,metal,15)+times(12,i=>rim(141+38*i,310,13))+
      times(5,i=>'<g transform="translate('+(153+i*85)+' 0)">'+
        path('M0 275V170L17 141V113H45V141L62 170V275Z',metal)+rect(15,102,32,16,brass,3)+
        rect(1,185,60,54,dark)+circle(31,211,14,brass)+'</g>')+line(108,232,592,232,gold,3);
    case 'materials':return times(3,i=>{
      const x=185+i*137,y=227+(i===1?48:0);
      return path('M'+(x-54)+' '+(y-54)+'l75 -55a76 76 0 0 1 108 108l-75 55Z',metal)+
        circle(x,y,76,dark,white)+times(9,j=>circle(x,y,32+j*5,'none',j%3?white:gold))+
        circle(x,y,27,black,gold,3);
    });
    case 'energy':return base+times(3,j=>times(4,i=>{
      const x=-116+i*60,y=-76+j*54;
      return block(x,y,0,50,44,106,metal)+block(x+9,y+6,106,31,11,8,brass)+block(x+9,y+26,106,31,11,8,dark);
    }))+path('M355 267L317 312H340L332 337L374 292H350Z',gold);
    case 'automotive':return path('M116 283V229L174 211L259 141H424L493 210L577 231V283Z',metal)+
      path('M202 210L266 153H328V210ZM344 153H418L474 210H344Z',black)+
      rect(121,239,49,13,brass)+rect(531,240,42,13,brass)+line(336,214,336,280,black,3)+
      [220,472].map(x=>rim(x,283,52)+circle(x,283,26,metal)+circle(x,283,14,brass)).join('')+line(99,336,601,336);
    case 'infra':return times(2,i=>rect(219+i*248,95,14,242,metal)+times(7,j=>line(226+i*248,103,116+j*37+i*248,257)))+
      rect(95,257,510,19,metal)+rect(93,276,514,4,brass)+times(4,i=>line(120+i*5,327+i*7,580-i*5,327+i*7,white));
    case 'operations':return times(6,i=>block(-99,-124,i*12,198,248,9,i===5?metal:top))+
      times(9,i=>iso([-73,-52+i*17,70],[i%3?67:29,-52+i*17,70],black,4))+
      block(-82,-105,69,112,29,3,brass)+circle(450,181,54,dark,gold,4)+path('M424 179L443 199L480 159','none',gold,7);
    case 'industry':return base+
      times(2,i=>block(-124+i*53,-63,0,32,33,126+i*51,dark)+
        times(4,j=>block(-126+i*53,-65,101+i*51+j*8,36,37,4,brass)))+
      block(-113,-26,-2,211,107,82)+windows(-102,82,14,12,4)+
      times(3,i=>{
        const a=-113+i*70;
        return face([[a,81,80],[a+70,81,80],[a+70,81,127]],metal)+
        face([[a,81,80],[a,-26,80],[a+70,-26,127],[a+70,81,127]],dark)+
        times(7,j=>iso([a,81-j*16,80],[a+70,81-j*16,127],'#8eb3be'));
      })+block(97,-26,-2,16,107,82,brass);
    case 'retail':return base+block(-80,-65,-2,160,130,81,brass)+
      block(-82,-67,68,164,134,16,brass,dark,dark)+
      block(-82,-67,130,164,134,18,metal,dark,dark)+
      face([[-13,-67,148],[13,-67,148],[13,67,148],[-13,67,148]],brass)+
      face([[-13,67,148],[13,67,148],[13,67,130],[-13,67,130]],brass)+
      times(15,i=>iso([22+i*3,66,14],[22+i*3,66,42],black,i%3?1:2));
    case 'payments':return block(-130,-90,-12,260,180,14)+block(-119,-79,3,238,158,13)+
      block(-106,-63,16,212,106,116,metal,dark,dark)+
      times(6,i=>block(-103+36*i,45,16,22,23,10,brass)+block(-99+36*i,49,26,14,15,93)+
        block(-103+36*i,45,119,22,23,13,brass))+
      block(-116,-80,132,232,157,14)+
      face([[-116,77,146],[116,77,146],[0,77,205]],brass)+
      face([[116,77,146],[116,-80,146],[0,-80,205],[0,77,205]],dark)+
      times(12,i=>iso([116,75-i*13,146],[0,75-i*13,205],white,.7));
    case 'finance':return base+times(5,i=>{
      const h=[40,96,68,132,180][i],x=-123+i*52;
      return block(x,-15,-3,33,60,h,i===4?brass:metal,i===4?brass:dark)+
        times(Math.floor(h/11),j=>iso([x,45,3+j*11],[x+33,45,3+j*11],white,.7));
    })+times(5,i=>circle(...point(-106+i*52,63,[40,96,68,132,180][i]+35),5,gold))+
      path('M'+[40,96,68,132,180].map((z,i)=>point(-106+i*52,63,z+35).join(' ')).join('L'),'none',gold,3);
    case 'mobility':return block(-180,-51,0,346,103,30,metal,dark,dark)+
      block(-178,-51,30,222,103,117,metal,top,dark)+times(21,i=>iso([-171+i*10,52,36],[-171+i*10,52,139],white,1))+
      block(54,-51,30,109,103,86,metal,brass)+face([[73,52,75],[148,52,75],[148,52,108],[73,52,108]],black)+
      face([[163,-45,74],[163,46,74],[163,46,106],[163,-45,106]],black)+
      times(4,i=>iso([163,-38,38+i*6],[163,39,38+i*6],white,2))+
      [-129,-67,114].map(x=>rim(...point(x,52,1),24)).join('');
    case 'learning':return times(3,i=>block(-117,-82,-1+i*24,234,164,17,metal,i===1?brass:dark))+
      block(-11,-82,66,22,164,12,brass)+[-1,1].map(sign=>{
        const p=(x,y)=>[x*sign,y,78+x*.44];
        return face([p(0,-82),p(117,-82),p(117,82),p(0,82)],white)+
        times(11,i=>iso(p(17,65-i*13),p(i===10?70:100,65-i*13),sign===1&&i===5?gold:black,1.8));
      }).join('');
    case 'legal':return rect(267,337,166,17,metal,4)+rect(286,321,128,16,brass,3)+rect(338,94,24,227,metal)+
      times(6,i=>rect(332,119+i*37,36,5,brass))+circle(350,86,22,brass,white)+
      path('M160 134L350 96L540 134L350 119Z',brass)+[-1,1].map(s=>{
        const x=350+s*174;
        return circle(x,134,8,brass)+[-73,0,73].map(a=>line(x,140,x+a,255)).join('')+
          path(`M${x-78} 255h156q-78 97 -156 0Z`,metal)+rect(x-82,251,164,7,brass);
      }).join('');
    case 'media':return rect(194,137,258,165,metal,10)+rect(208,151,230,137,dark,6)+
      path('M452 190L550 144V302L452 256Z',brass)+rect(451,180,14,88,metal)+
      [262,383].map(x=>circle(x,124,58,brass,white)+circle(x,124,51,metal,black)+
        times(6,i=>circle(x+33*Math.cos(i*Math.PI/3),124+33*Math.sin(i*Math.PI/3),12,black,white))+
        circle(x,124,8,brass)).join('')+path('M302 199V255L351 227Z',brass)+
      rect(268,302,112,14,brass)+[-1,0,1].map(i=>line(324,316,324+92*i,376,white,7)).join('');
    case 'business':return base+[[14,-67,199],[-105,-27,127],[31,28,89]].map(([x,y,h],i)=>
      block(x,y,0,80,62,h,i===1?brass:metal,dark)+windows(x+8,y+62,13,5,Math.floor((h-5)/16),14)+
      times(6,k=>iso([x+80,y+5+k*10,6],[x+80,y+5+k*10,h-3],white,.9))).join('');
    case 'code':return base+times(4,i=>block(-108,-70,3+i*48,216,140,35,i===3?metal:top,dark)+
      times(12,j=>iso([-94+j*8,70,12+i*48],[-94+j*8,70,29+i*48],white,2))+
      times(4,j=>circle(...point(41+j*15,71,20+i*48),3,gold)))+
      times(7,i=>iso([-46+i*14,-40,182],[-46+i*14,40,182],black,3));
    default:throw Error(id);
  }
}
function artwork(s){
  const [bg,mid,light]=themes[s.palette];
  const grad=(name,values)=>'<linearGradient id="'+name+'" x2="1" y2=".5">'+values.map((v,i)=>'<stop offset="'+(i/(values.length-1))+'" stop-color="'+v+'"/>').join('')+'</linearGradient>';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="700" height="440" viewBox="0 0 700 440"><title>${s.name} · 主题插画</title>
  <defs>${grad('steel',[mid,light,mid])}${grad('gold',['#b67638','#ffe0a8','#ce914e'])}${grad('dark',[bg,mid])}${grad('top',[light,bg])}
  <pattern id="grid" width="80" height="36" patternUnits="userSpaceOnUse"><path d="M0 0L80 36M0 36L80 0" stroke="${light}" stroke-width=".55" opacity=".18"/></pattern></defs>
  ${rect(0,0,700,440,bg)}${rect(0,0,700,440,'url(#grid)')}
  <g opacity=".55" stroke-dasharray="2 6">${circle(350,220,198,'none',light)}${line(350,0,350,440,light,.7)}${line(18,220,682,220,light,.7)}</g>
  ${[45,655].map(x=>[42,398].map(y=>line(x-8,y,x+8,y,light)+line(x,y-8,x,y+8,light)).join('')).join('')}
  ${pageArt(s.id)}</svg>`;
}
module.exports={artwork};
