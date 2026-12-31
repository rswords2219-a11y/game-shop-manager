/* Menus (Dec 24): opening screen, start menu, level map, level screen and the "who is out front" picker, one look per shop.
   The pieces (signs, boards, buttons) come from menus-data.js. This file only draws; the game (index.html) passes in the numbers and handles the taps. */
window.MNU=(()=>{
'use strict';
const DT=window.MNUD.shops,PH={"rusty": [[420, 177], [415, 178], [418, 226], [469, 290], [448, 214], [415, 185]], "josie": [[420, 166], [418, 169], [418, 169], [460, 195], [418, 180], [418, 220]], "dee": [[420, 187], [425, 145], [420, 242], [446, 353], [425, 173], [425, 145]], "beto": [[412, 196], [430, 162], [430, 225], [413, 373], [430, 245], [430, 206]], "kenji": [[425, 170], [430, 151], [430, 241], [430, 215], [430, 184], [430, 147]], "bogdan": [[404, 241], [435, 185], [435, 198], [435, 291], [435, 238], [435, 312]], "hank": [[455, 176], [430, 187], [430, 195], [327, 301], [430, 202], [430, 263]], "vic": [[478, 191], [415, 164], [400, 223], [457, 241], [498, 171], [415, 189]], "julian": [[420, 172], [425, 139], [418, 251], [425, 336], [425, 190], [425, 157]], "shanice": [[428, 264], [418, 156], [415, 257], [426, 200], [418, 199], [418, 260]], "winston": [[425, 193], [430, 144], [430, 198], [430, 172], [430, 216], [430, 179]], "eleanor": [[405, 185], [415, 139], [412, 178], [448, 301], [415, 144], [415, 139]], "danny": [[335, 174], [430, 141], [430, 242], [452, 265], [464, 198], [430, 184]], "marco": [[420, 197], [425, 184], [425, 325], [404, 209], [425, 193], [425, 218]], "lou": [[418, 241], [420, 206], [420, 272], [437, 326], [420, 231], [420, 289]], "thiago": [[500, 213], [428, 160], [428, 260], [407, 258], [449, 239], [428, 162]], "tash": [[500, 329], [405, 147], [405, 264], [429, 324], [405, 210], [405, 181]], "reggie": [[420, 161], [425, 156], [425, 288], [446, 196], [446, 209], [425, 180]], "camron": [[505, 197], [428, 148], [428, 255], [360, 361], [479, 206], [428, 182]], "earl": [[450, 222], [450, 208], [450, 356], [477, 317], [450, 231], [450, 234]], "smitty": [[420, 154], [425, 145], [425, 271], [468, 232], [434, 183], [425, 252]], "mo": [[490, 218], [425, 163], [425, 167], [446, 197], [425, 181], [425, 173]]};
/* crew and shop bosses. t = trade, b = one line about them */
const WHO={
 rusty:{n:'Rusty'},josie:{n:'Josie',t:'body',b:'Small, and the strongest one in the shop.'},dee:{n:'Dee',t:'paint',b:'Paint on her clothes, never on your glass.'},beto:{n:'Beto',t:'paint',b:'The candy paint man. Smooth in everything he does.'},
 kenji:{n:'Kenji',t:'parts',b:'If it is glass, he can see what is wrong with it.'},bogdan:{n:'Bogdan',t:'body',b:'Says little. Lifts a lot. Likes his tea.'},hank:{n:'Hank'},vic:{n:'Vic'},julian:{n:'Julian'},
 shanice:{n:'Shanice',t:'parts',b:'Knows where every part is, and when it lands.'},danny:{n:'Danny',t:'paint',b:'Color match perfectionist. Slow and careful.'},marco:{n:'Marco',t:'body',b:'Has never met a dent he did not like.'},
 lou:{n:'Lou',t:'parts',b:'Measures twice, laughs once, fits it right.'},thiago:{n:'Thiago',t:'parts',b:'Always on the phone, always gets the part.'},tash:{n:'Tasha',t:'detail',b:'Makes a wash bay look like fun.'},reggie:{n:'Reggie',t:'detail',b:'He will find the speck you missed.'},
 camron:{n:'Camron',t:'detail',b:'On summer break. Knows everything. Just ask him.'},earl:{n:'Big Earl',t:'body',b:'A gentle giant. The shop cat follows him around.'},smitty:{n:'Smitty',t:'paint',b:'Old-school lacquer man. Mixes by eye.'},mo:{n:'Mo',t:'detail',b:'Headphones on, dirt gone.'},
 winston:{n:'Winston'},eleanor:{n:'Eleanor'}};
const RUNS={rusty:'rusty',main:'josie',own:'dee',ocean:'beto',glass:'kenji',dunmore:'bogdan',cordell:'hank',paddock:'vic',marchmont:'julian',hall:'shanice'};
/* bg: file, share of the picture from the top to the sign's middle, where that lands on the screen, base width, sign text style */
const BG={
 rusty:[.2394,146,1180,"46px 'Lilita One';letter-spacing:2px;color:#c8242f;text-shadow:0 2px 0 #fff8","RUSTY'S GARAGE"],main:[.25,114,1180,'',''],
 own:[.2044,135,1180,"46px 'Lilita One';letter-spacing:2px;color:#fff3cf;text-shadow:0 0 6px #ffb03a,0 0 18px #ff8a1f,0 3px 0 #0d2b1a",'@'],
 ocean:[.3072,140,1230,'60px Pacifico;color:#ff3f8e;text-shadow:0 0 1px #ff3f8e,0 3px 0 #ffd0e3','Ocean Drive'],
 glass:[.2415,116,1180,"40px 'Lilita One';letter-spacing:5px;color:#eafff5;text-shadow:0 0 4px #fff8,0 0 12px #19e08c,0 0 26px #14e08a",'THE GLASSHOUSE'],
 dunmore:[.3218,120,1340,"30px 'Lilita One';letter-spacing:4px;color:#fff;text-shadow:0 2px 0 #0008",'DUNMORE YARD'],
 cordell:[.276,125,1200,'36px Pacifico;color:#fff;text-shadow:0 0 4px #fff,0 0 12px #ff4a5a,0 0 26px #ff1f38','Cordell Works'],
 paddock:[.2958,144,1200,"34px 'Lilita One';letter-spacing:6px;color:#fff;text-shadow:0 2px 0 #0008",'PADDOCK 9'],
 marchmont:[.2479,114,1180,'34px Pacifico;color:#ffe9a6;text-shadow:0 2px 0 #0a123f','Marchmont'],
 hall:[.2689,116,1204,"32px 'Lilita One';letter-spacing:6px;color:#ffe9a6;text-shadow:0 2px 0 #1c0d02",'THE HALL']};
/* the bulldog off the bumper, on open ground */
const FWD={rusty:134,main:128,own:122,ocean:130,glass:130,dunmore:124,cordell:132,marchmont:134};
const DARK={rusty:'#23293e',main:'#14204c',own:'#0d2b1a',ocean:'#0f3b56',glass:'#12332a',dunmore:'#14233d',cordell:'#4a0710',paddock:'#0a0c10',marchmont:'#5c3d05',hall:'#351b05'};
const TIP={rusty:'Slow is smooth, kid. Smooth is fast.',main:'Nice street, kid. Everybody is watching.',own:"Your name's on the wall now, kid. Keep 'em moving.",ocean:"Mind your overlap, kid. Candy don't forgive.",glass:'Fancy place. Wipe your boots, kid.',
 dunmore:'Those vans leave on time, kid. With or without paint.',cordell:'Now this is my kind of music, kid.',paddock:"Blink and you'll miss it, kid.",marchmont:"Don't touch anything, kid. I mean it.",hall:'We started with one old garage, kid. Look at you now.'};
const A='art/menu/';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fill=(h,o)=>h.replace(/\{\{(\w+)\}\}/g,(_,k)=>o[k]==null?'':o[k]);
const im=(f,x,y,w,h,st='')=>`<img class="ma" src="${f}" alt="" style="left:${x}px;top:${y}px;${w?`width:${w}px;`:''}${h?`height:${h}px;`:''}${st}">`;
/* a piece drawn at its own size around (x0,y0), placed at (X,Y) and scaled */
const pc=(h,x0,y0,X,Y,s=1,act='',cls='',lab='')=>`<div class="pc ${cls}" ${act?`data-act="${act}" role="button" tabindex="0"`:''} ${lab?`aria-label="${lab}"`:''} style="left:${X}px;top:${Y}px;${s!==1?`transform:scale(${s})`:''}"><div class="ma" style="left:${-x0}px;top:${-y0}px">${h}</div></div>`;
const shad=(x,y,w,h=22,o='0007')=>`<div class="ma" style="left:${x-w/2}px;top:${y-h/2}px;width:${w}px;height:${h}px;border-radius:50%;background:#${o};filter:blur(6px);pointer-events:none"></div>`;
const dogSrc=d=>d==='own'?'art/own/items/my-dog.webp?v=1224':`${A}d-${d}.webp`;
const LOCK='<div class="mlk"><svg width="18" height="20" viewBox="0 0 18 20"><path d="M4 9V6a5 5 0 0110 0v3" fill="none" stroke="#ffd45a" stroke-width="3"/><rect x="1" y="8" width="16" height="12" rx="3" fill="#ffd45a"/></svg></div>';
let G={P:false,W:1180,H:820,s:1,m:0};
function geo(minP){
 const r=document.createElement('div');r.style.cssText='position:fixed;top:env(safe-area-inset-top);right:env(safe-area-inset-right);bottom:env(safe-area-inset-bottom);left:env(safe-area-inset-left);visibility:hidden;pointer-events:none';document.body.appendChild(r);const b=r.getBoundingClientRect();r.remove();
 const a=Math.max(.3,b.width/Math.max(1,b.height)),P=a<1;let H,W;if(P){H=Math.max(minP,620/a);W=H*a}else{H=Math.max(820,1180/a);W=H*a}
 const s=b.height/H;G={P,W,H,s,x:b.left,y:b.top,m:Math.max(b.left,b.top,innerWidth-b.right,innerHeight-b.bottom)/s+4};return G}
const stage=(k,cls,h)=>`<div class="mz ${cls} ${G.P?'tall':'wide'} mz-${k}"><div class="mst" style="left:${G.x}px;top:${G.y}px;width:${G.W}px;height:${G.H}px;transform:scale(${G.s})">${h}</div></div>`;
function bg(k,ty,o={}){
 const [sy,,bw,fs,tx]=BG[k],{P,W,H,m}=G,h0=Math.max(bw*.8*(o.z||1),(ty+m)/sy,(H+m-ty)/(1-sy)),full=(W+2*m)*.8,
  /* very wide screens (a phone on its side): keep the whole shop and its ground in view, and carry the street on past both edges with a flipped copy */
  h=P?Math.max(h0,full):Math.max(h0,Math.min(full,bw*.8*1.13)),w=h/.8,f=w/bw,t=tx==='@'?esc(o.own||''):tx,F=`${A}${o.soft?'bgs':'bg'}-${k}.webp`;
 return (w<W+2*m?[-1,1].map(q=>im(F,W/2-w/2+q*(w-1),ty-sy*h,w,h,'max-width:none;transform:scaleX(-1)')).join(''):'')+im(`${A}${o.soft?'bgs':'bg'}-${k}.webp`,W/2-w/2,ty-sy*h,w,h,'max-width:none')+(t&&!o.soft?`<div class="ma mc msign notr" style="left:${W/2-w*.18}px;width:${w*.36}px;top:${ty}px;transform:translateY(-50%) scale(${f});${''}"><span class="mfit1" style="font:400 ${fs.replace('px ','px/1.35 ')};white-space:nowrap">${t}</span></div>`:'')}
const tag=(ic,t,w,act='',extra='')=>`<div class="mf mtag" ${act?`data-act="${act}" role="button" tabindex="0"`:''} style="width:${w}px"><img src="${ic}" alt="">${t}${extra}</div>`;
const tags=(c,L)=>{const cs=c.cash.length>8?Math.max(0,(c.cash.length-8)*15):0;return `<div class="mf mtags">${L.includes('c')?tag('art/ui/coin.webp',`<b>${c.cash}</b>`,206+cs):''}${L.includes('g')?tag('art/ui/gem.webp',`<b>${c.gems}</b>`,142+Math.max(0,String(c.gems).length-3)*16):''}${tag('art/ui/gas.webp',`<b id="fuelN">${c.fuel}</b>`,166,'fuel',`<small id="fuelT">${c.fuelT}</small>`)}</div>`};
const topTags=(c,L,s=1)=>`<div class="ma" style="right:${G.P?12:34}px;top:${G.P?12:24}px;transform-origin:100% 0;${s!==1?`transform:scale(${s})`:''}">${tags(c,L)}</div>`;
const person=(id,pose,cx,feet,g=1,flip=0,z=0)=>{const [h,w]=PH[id][pose-1],H=h*g,W=w*g;return shad(cx,feet-3,Math.min(W*.8,190*g),20*g+4)+im(`${A}p-${id}-${pose}.webp`,cx-W/2,feet-H,W,H,`filter:drop-shadow(0 0 2px #fff8);${flip?'transform:scaleX(-1);':''}${z?`z-index:${z};`:''}`)};
const GEARP=(()=>{let d='';for(let i=0;i<8;i++){const a=i*Math.PI/4,p=(r,o)=>`${(24+Math.cos(a+o)*r).toFixed(1)} ${(24+Math.sin(a+o)*r).toFixed(1)}`;d+=(i?'L':'M')+p(15.5,-.24)+'L'+p(21.5,-.17)+'L'+p(21.5,.17)+'L'+p(15.5,.24)}return d+'Z'})();
const GEARB=`<button class="mgear" data-act="settings" aria-label="Settings"><svg viewBox="0 0 48 48" width="42" height="42"><path d="${GEARP}" fill="#5a6684" stroke="#23293e" stroke-width="3" stroke-linejoin="round"/><circle cx="24" cy="24" r="6.5" fill="#fff" stroke="#23293e" stroke-width="3"/></svg></button>`;
/* ---------- start menu ---------- */
/* tap the bulldog and he barks (dogBark in index.html) */
const DOGT='alt="Bulldog" data-act="dog" role="button" tabindex="0"';
function home(c){
 const k=c.id,d=DT[k],{P,W,H}=geo(1040),dx=W/2-590,by=H-820,oy=by/2,ty=P?222+(H-1040)*.12:BG[k][1]+oy*.7;let h=bg(k,ty,{own:c.own});
 const lk=c.lock,who=c.who,mo=who==='mo',dog=mo?'glass':d.dog[0];
 if(lk)h+='<div class="msil">';
 /* people, car, dog */
 const lift=FWD[k]?22:0;let g=1,F=d.per[1]-lift+by;
 if(!P){
  if(d.car)h+=shad(d.car[1]+d.car[3]/2+dx,F-6,d.car[3]*.96,34,'0009')+im(`${A}${d.car[0]}.webp`,d.car[1]+dx,d.car[2]-lift+by,d.car[3],0,'filter:drop-shadow(0 0 2px #fff8)');
  h+=person(who,1,d.per[0]+dx+(PH[who][0][1]>260&&d.car?-28:0),F,1,who==='beto'&&k==='ocean'?1:0);
  if(FWD[k]){const dh=FWD[k];h+=shad(868+dx,642+by,130)+`<img class="ma" src="${dogSrc(dog)}" ${DOGT} style="left:${868+dx}px;top:${646-dh+by}px;height:${dh}px;transform:translateX(-50%);filter:drop-shadow(0 4px 3px #0005)">`}
  else{const dd=d.dog;h+=shad(dd[1]+dx+70,dd[2]+dd[3]+by-4,140)+im(dogSrc(dog),dd[1]+dx,dd[2]+by,0,dd[3],'filter:drop-shadow(0 4px 3px #0005)').replace('alt=""',DOGT)}
 }else{
  F=H-228;g=Math.min(1,.74+(H-1040)*.0011);
  if(d.car){const cw=d.car[3]*g,ch=(d.per[1]-d.car[2])*g,cx=W/2+82*Math.min(1,W/620);h+=shad(cx,F-4,cw*.96,28,'0009')+im(`${A}${d.car[0]}.webp`,cx-cw/2,F-ch,cw,0,'filter:drop-shadow(0 0 2px #fff8)');h+=person(who,1,cx-cw/2-28,F,g*.98)}
  else h+=person(who,1,W/2-20,F,Math.min(1.05,g*1.18));
  const dh=(d.car?118:128)*Math.min(1,g+.08);h+=shad(W/2+(k==='own'?208:d.car?248:170),F+(d.car?46:4),110)+`<img class="ma" src="${dogSrc(dog)}" ${DOGT} style="left:${W/2+(k==='own'?208:d.car?248:170)}px;top:${F+(d.car?50:8)-dh}px;height:${dh}px;transform:translateX(-50%)${k==='paddock'?' scaleX(-1)':''};filter:drop-shadow(0 4px 3px #0005)">`;
 }
 if(lk)h+='</div>';
 /* top: player plate, gear, money */
 h+=pc(`<img class="ma" src="${A}i-plate.webp" alt="" style="left:0;top:0;width:236px"><div class="ma mc mL notr" style="left:14px;width:208px;top:26px;font-size:26px;color:#1d2b66"><span class="mfit1">${esc(c.name.toUpperCase())}</span></div><div class="ma mc mL" style="left:14px;width:208px;top:52px;font-size:40px;color:#1d2b66;line-height:44px"><span class="mfit1">LEVEL ${c.lvl}</span></div><div class="ma mxp"><i style="width:${c.xp}%"></i></div>`,0,0,P?12:34,P?84:20,P?.66:1);
 h+=`<div class="ma" style="${P?`right:12px;top:84px`:`left:284px;top:36px`}">${GEARB}</div>`;
 /* Extras: a slim banner, beside the money on wide screens, beside the hail banner on tall ones */
 const eb=c.tabs.ex.badge,xb=lk?'':`<button class="mxtra" data-act="mtab" data-t="ex" aria-label="Extras"><img src="${A}i-gift.webp" alt=""><span>Extras</span>${eb?`<b class="notr">${eb}</b>`:''}</button>`,tt=topTags(c,'cgf',P?Math.min(1,(W-24)/(568+Math.max(0,c.cash.length-8)*15)):1);
 h+=P?tt:tt.replace('<div class="mf mtags">',m=>m+xb);const ev=c.event?`<div class="mc mevent"><span>${c.event}</span></div>`:'';
 if(P)h+=`<div class="ma mxrow" style="left:174px;width:${W-174-82}px;top:122px"><div>${ev}${xb}</div></div>`;else if(ev)h+=`<div class="ma" style="right:34px;top:98px;white-space:nowrap">${ev}</div>`;
 /* six buttons, or what this shop still needs */
 const btn=(t,x,y,s)=>{const b=t==='town'?{n:'Town'}:c.tabs[t];return pc(`<div class="ma mhang mc ${b.lock?'mlocked':''}" style="left:0;top:0;width:200px"><div style="position:relative;height:118px"><img src="${A}i-${{lv:'map',up:'tools',crew:'crew',town:'town',gar:'garage',auc:'auction'}[t]}.webp" alt="" style="height:118px;max-width:${t==='town'?196:170}px;object-fit:contain;margin:auto">${b.lock?LOCK:b.badge?`<div class="mbdg">${b.badge}</div>`:''}</div><span class="${d.lab}" style="margin-top:3px">${b.n}</span></div>`,0,0,x,y,s,t==='town'?'map':'mtab" data-t="'+t)};
 const ls=P?.72:1,flat=!P&&W/H>1.9,step=P?Math.min(150,112+(H-1040)*.12):flat?186:172,y0=P?ty+58:(flat?146:150)+oy;
 if(lk){const cw=P?330:300;h+=`<div class="ma mneed" style="left:${P?W/2-cw/2:Math.max(24,dx*.5+24)}px;top:${P?ty+66:210+oy}px;width:${cw}px"><b>${LOCK}<span>Not yours yet</span></b>${lk.need.map(r=>`<div class="${r.ok?'ok':''}"><i>${r.ok?'&#10003;':''}</i><span>${r.t}</span></div>`).join('')}</div>`}
 else{['lv','up','crew'].forEach((t,i)=>{h+=btn(t,P?-4:26+Math.min(dx*.5,60),y0+i*step,ls)});['gar','auc'].forEach((t,i)=>{h+=btn(t,P?W-140:W-226-Math.min(dx*.5,60),y0+(i+1)*step,ls)});}
 {const t='town';h+=btn(t,P?W-140:W-226-Math.min(dx*.5,60),y0,ls)}
 /* bottom: swap, shop name with stars, play */
 const barY=P?H-212:d.bar[2]+by;
 h+=pc(fill(d.bar[0],{S:c.stars,O:esc(c.shopName)}).replace(/(<div class="ma mf"[^>]*>(?:<span class="mtape"[^>]*>)?)/,`$1<img class="mshi" src="${c.icon}" alt="">`),d.bar[1],d.bar[2],W/2-198,barY,1,'map','mbar','Town');
 const sw=d.swap;if(!lk)h+=pc(sw[0],sw[1],sw[2],P?W/2-300:sw[1]+dx-(k==='paddock'?26:0),P?H-224:sw[2]+by,P?66/sw[3]:1,'mpick','','Who is out front today?');
 const ar=(dir,x)=>`<button class="ma marr" data-act="flip" data-d="${dir}" aria-label="${dir<0?'Previous shop':'Next shop'}" style="left:${x-34}px;top:${barY-9}px"><svg viewBox="0 0 40 40" width="38" height="38"><path d="${dir<0?'M25 7L12 20l13 13':'M15 7l13 13-13 13'}" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></svg>${dir>0&&c.flip[1]===2?LOCK:''}</button>`;
 if(c.flip[0])h+=ar(-1,W/2-198);if(c.flip[1])h+=ar(1,W/2+198);
 h+=pc(fill(d.go[0],{P:c.go}),d.go[1],d.go[2],W/2-d.go[3]/2,P?H-(k==='rusty'?160:142):d.go[2]+by-(k==='rusty'?0:0),1,lk?(lk.can?`buyshop" data-i="${lk.i}`:'needs'):'next',lk&&!lk.can?'mgo mno':'mgo');
 return stage(k,'mhome'+(c.slide?c.slide<0?' slL':' slR':''),h)}
/* ---------- level map ---------- */
function svg(k,lv){const d=DT[k],[dark,ny,sy]=d.nt;let n=d.path;
 for(let i=0;i<30;i++){const K=i+1,r=Math.floor(i/5),x=68+(r%2?4-i%5:i%5)*110,y=64+r*106,L=lv[i],b=K%10===0,m=d.mk,t=(L.now?(b?m.bn:m.n):L.open?(b?m.bd:m.d[K%5]):(b?m.bl:m.l)).replace(/\{\{K\}\}/g,K);
  n+=`<g class="mnode ${L.now?'now':L.open?'':'lk'}" data-act="lvl" data-n="${K}" role="button" tabindex="0" aria-label="Level ${K}" transform="translate(${x} ${y})"><rect x="-54" y="-52" width="108" height="104" fill="#0000"/>${t}<text y="${ny}" text-anchor="middle" font-family="'Lilita One',Impact,sans-serif" font-size="${b?37:33}" fill="${L.open||L.now||b?'#fff':'#eceff4'}" stroke="${dark}" stroke-width="6.500" paint-order="stroke" stroke-linejoin="round">${K}</text>${L.s?Array.from({length:L.s},(_,j)=>`<image href="art/ui/star.webp" x="${-13*L.s+j*26}" y="${sy-13+(L.s===3&&j===1?4:0)}" width="26" height="26"/>`).join(''):''}</g>`}
 return `<svg style="position:relative;display:block" width="576" height="658" viewBox="0 0 576 658" aria-label="Level map">${n}</svg>`}
function map(c){
 const k=c.id,d=DT[k],{P,W,H}=geo(1040),dx=W/2-590,oy=(H-820)/2;let h=bg(k,P?230:BG[k][1]+oy,{soft:1});
 const fr=fill(d.frame,{SVG:svg(k,c.levels),S:c.stars,O:esc(c.own)}),cards=`<div class="mcards ${P?'row':''}">${c.cards.map((x,i)=>`<div class="mcard">${fill(d.cards[i],{H:x[0],B:x[1]})}</div>`).join('')}</div>`,dog=c.who==='mo'?'glass':d.dog2[0];
 if(!P){h+=person(c.who,2,d.per2[0]+dx-Math.min(dx*.3,40),d.per2[1]+oy,1,d.per2[2]&&c.who==='hank'?1:0)+pc(fr,236,18,236+dx,18+oy)+`<div class="ma" style="left:${890+dx}px;top:${122+oy}px;width:262px">${cards}</div>`;
  const dd=d.dog2;h+=shad(dd[1]+dx+74,dd[2]+dd[3]+oy-5,130)+im(dogSrc(dog),dd[1]+dx,dd[2]+oy,0,dd[3],'filter:drop-shadow(0 4px 3px #0005)')+pc(d.play[0],d.play[1],d.play[2],d.play[1]+dx,d.play[2]+oy,1,'next','mgo')+pc(d.back[0],30,24,30,24,1,'mhome','','Back')+topTags(c,'f')}
 else{const f=Math.min(1.12,(H-80-318)/776,(W-12)/608),left=Math.max(0,H-(82+776*f+12+176+14+126)),y1=84+left*.15,y2=y1+776*f+14+left*.25,cs=Math.min(1.1,(W-40)/2/262);
  h+=pc(fr,236,18,W/2-304*f,y1,f)+`<div class="ma" style="left:${W/2-(262*2+16)*cs/2}px;top:${y2}px;width:${262*2+16}px;transform:scale(${cs});transform-origin:0 0">${cards}</div>`;
  h+=pc(d.play[0],d.play[1],d.play[2],W/2-d.play[3]/2+50,H-130-left*.1,1,'next','mgo')+`<img class="ma" src="${dogSrc(dog)}" alt="" style="left:${W/2-150}px;top:${H-140-left*.1}px;height:128px;transform:translateX(-50%);filter:drop-shadow(0 4px 3px #0005)">`+pc(d.back[0],30,24,12,8,.86,'mhome','','Back')+topTags(c,'f',.92)}
 return stage(k,'mmap',h)}
/* ---------- level screen ---------- */
const BI={coffee:'coffee',spray:'spray',tow:'tow',turbo:'turbo'};
function level(c,E){
 const k=c.id,d=DT[k],{P,W,H}=geo(1130),dx=W/2-590,oy=(H-820)/2;let h=bg(k,P?230:BG[k][1]+oy,{soft:1});
 const o={L:c.title||(k==='marchmont'?`Level ${c.n}`:`LEVEL ${c.n}`),G:c.goal,T1:c.t[0],T2:c.t[1],T3:c.t[2],F:c.foot,U:c.sub||'',N:c.note[0],H:c.note[1],B:c.note[2],NH:c.note[1]?`${c.note[0]}${/!$/.test(c.note[0])?'':':'} ${c.note[1]}`:c.note[0],HB:(c.note[1]?`<b>${c.note[1]}.</b> `:'')+c.note[2]};
 if(P&&!c.tip)c={...c,tip:TIP[k]};const board=E?E.board:fill(d.board,o),sign=fill(d.sign,o),tp=c.tip?(d.tip||DT.main.tip):null,ty=tp?tp[2]:0;let tip=tp?fill(tp[0],{R:c.tip}):'';if(k==='rusty')tip=tip.replace('rusty2-ret-happy','rusty2-work-happy').replace(/#14204c/g,'#23293e');
 const lb=d.lab,n5=!E&&c.crew&&c.boost.length===4,bw=n5?728:((E?E.ib:c.boost).length+(!E&&c.crew?1:0))*182,bo=E?E.ib.map(b=>`<div class="mbo eb" data-act="m" data-m="${b.m}" role="button" tabindex="0">${b.k==='again'?`<div class="sw2"><div style="border-color:${DARK[k]}">${(d.swap[0].match(/<svg[\s\S]*?<\/svg>/)||[''])[0]}</div></div>`:`<img src="${b.k==='home'?(k==='main'||k==='glass'?A+'i-garage':'art/ui/icon-'+k):A+'i-'+(b.k==='next'?'map':b.k)}.webp" alt="">`}<span class="${lb}"><span class="mbn">${b.n}</span></span>${b.d?`<small>${b.d}</small>`:''}</div>`).join(''):c.boost.map((b,i)=>`<div class="mbo ${b.on?'on':''}" data-act="boost" data-k="${b.k}" data-n="${c.n}" role="button" tabindex="0" aria-pressed="${b.on}"><img src="${A}i-${BI[b.k]}.webp" alt=""><span class="${lb}"><span class="mbn">${b.n}</span></span><em>${b.on?'&#10003;':b.have?`x${b.have}`:`<img src="art/ui/gem.webp" alt="">${b.g}`}</em><small>${b.d}</small></div>`).join('')+(c.crew?`<div class="mbo mbcrew ${c.crew.who.length?'on':''} ${c.crew.off?'off':''}" data-act="crewpop" role="button" tabindex="0">${c.crew.who.length?`<div class="mbf">${c.crew.who.map(w=>`<img src="art/people/crew2-${w}.webp" alt="">`).join('')}</div>`:`<img src="${A}i-crew.webp" alt="">`}<span class="${lb}"><span class="mbn">Call in crew</span></span>${c.crew.off?'':`<em>${c.crew.who.length?'&#10003;':`<img src="art/ui/gem.webp" alt="">${c.crew.g}`}</em>`}<small>${c.crew.d}</small></div>`:'');
 const fuel=E?'':`<div class="ma mc" style="left:0;top:0;width:290px"><span class="${lb}" style="font-size:22px;white-space:nowrap">${c.free?'':'<img src="art/ui/gas.webp" alt="" style="height:30px;display:inline;vertical-align:middle;margin-right:8px">'}${c.cost}</span></div>`;
 const X=E?'':`<div class="ma mL mc mx">X</div>`,ps=E?E.pose:3,dog=c.who==='mo'?'glass':d.dog3[0],st=fill(d.start[0].replace('>START<',`>${c.start}<`),{});
 if(!P){h+=pc(board,0,0,dx,oy,1,'','mboard')+person(c.who,ps,E?Math.max(PH[c.who][ps-1][1]/2+8,d.per3[0]+dx):d.per3[0]+dx+(PH[c.who][2][1]>330?-14:0),d.per3[1]+oy,1,ps===1&&c.who==='beto'?1:0)+pc(sign,0,0,dx,oy,1,'','msgn')+(tip?pc(tip,0,0,dx,oy,1,'','mtip'):'')+`<div class="ma mbos${n5?' five':''}" style="left:${16+dx+(728-bw)/2}px;top:${616+oy}px;width:${bw}px">${bo}</div>`+pc(fuel,0,0,836+dx,(k==='ocean'?612:600)+oy)+pc(st,d.start[1],d.start[2],760+dx,(k==='rusty'?662:674)+oy,1,c.startAct,'mgo')+topTags(c,'gf')+(X?pc(X,0,0,30,24,1,'mlback','','Back'):'');
  const dd=d.dog3;h+=shad(dd[1]+dx+72,dd[2]+dd[3]+oy-4,150)+im(dogSrc(dog),dd[1]+dx,dd[2]+oy,0,dd[3],'filter:drop-shadow(0 4px 3px #0005)')}
 else{const left=H-1130,b=Math.min(1.02,.84+left*.0009,(W-16)/632),y1=84+left*.12,y2=y1+596*b+left*.12,y3=H-276-left*.12;
  h+=pc(board,522,10,W/2,y1,b,'','mboard')+pc(sign,836,104,W/2-290,y2,.82,'','msgn')+(tip?pc(tip,836,ty,W/2-26,y2+16,1.02,'','mtip'):'')+pc(fuel,0,0,W/2-16,y2+190)+`<div class="ma mbos${n5?' five':''}" style="left:${W/2-bw*.42}px;top:${y3}px;width:${bw}px;transform:scale(.84);transform-origin:0 0">${bo}</div>`+pc(st,d.start[1],d.start[2],W/2-188,H-104-(k==='rusty'?14:0)-left*.05,1,c.startAct,'mgo')+topTags(c,'gf',.92)+(X?pc(X,0,0,12,8,.9,'mlback','','Back'):'')}
 return stage(k,'mlevel'+(E?' mend':''),h)}
/* ---------- end of the level: same board, new writing ---------- */
/* where the free part of each board starts and stops, side margin, text color, number color, light writing? */
const EB={rusty:[238,540,326,'#1d2b66','#c8242f',0],main:[240,505,300,'#14204c','#14204c',0],own:[212,530,296,'#fff','#ffd45a',1],ocean:[222,532,306,'#fff','#ffd23f',1],glass:[186,535,300,'#fff','#8dffd0',1],
 dunmore:[182,500,310,'#fff6e2','#ffd45a',1],cordell:[166,496,300,'#4a0710','#c3172a',0],paddock:[188,486,290,'#fff','#ffb52e',1],marchmont:[172,490,300,'#fff','#ffe9a6',1],hall:[172,482,300,'#fff','#ffe9a6',1]};
function end(c){
 const k=c.id,d=DT[k],e=EB[k],t=document.createElement('template'),win=c.st>0;t.innerHTML=d.board;
 t.content.querySelectorAll('.mt-G,.mt-U,.mt-F').forEach(x=>x.closest('.ma').remove());t.content.querySelectorAll('.mt-T').forEach(x=>{const m=x.closest('.mf');m&&m.remove()});
 const w=document.createElement('div');w.appendChild(t.content);w.querySelectorAll('[style^="left:240px;width:100px;top:528px"]').forEach(x=>x.remove());
 const res=`<div class="mres ${e[5]?'lt':''}" style="left:${e[2]}px;width:${(522-e[2])*2}px;top:${e[0]}px;height:${e[1]-e[0]}px;color:${e[3]}"><div class="in"><div class="mst3">${[0,1,2].map(i=>`<span style="animation-delay:${.7+i*.45}s"><img class="${i<c.st?'':'off'}" src="art/ui/star.webp" alt=""></span>`).join('')}</div><p>${c.msg}</p>${c.rows.map(r=>`<div class="rr"><span>${r[0]}</span><b style="color:${e[4]}">${r[1]}</b></div>`).join('')}</div></div>`;
 const o={...c,tip:k==='rusty'&&c.who==='rusty'&&!geo(1130).P?'':c.tip,goal:'',sub:'',t:['','',''],foot:'',free:1,cost:'',startAct:'m" data-m="'+c.startM,boost:[]};
 return level(o,{board:w.innerHTML.replace('{{L}}',c.title||(k==='marchmont'?`Level ${c.n}`:`LEVEL ${c.n}`))+res,win,pose:win?c.pose||5:6,ib:c.ib})}
/* ---------- the big moment before the board: who is out front cheers, called-in crew and the bulldog join in ---------- */
function win(c){
 const k=c.id,{P,W,H}=geo(1040),F=H-(P?250:148),big=c.st>=3||c.boss;let h=bg(k,P?200:BG[k][1]+(H-820)/2,{soft:1});
 const g=P?Math.min(1.22,570/PH[c.who][c.pose-1][0]):Math.min(1.04,452/PH[c.who][c.pose-1][0]),cx=W/2,cn=['#ffd23f','#ff5a6a','#38b6ff','#3ddc84','#ff8a1f','#c77dff'];
 h+=`<div class="ma mrays" style="left:${cx-1100}px;top:${F-280-1100}px"></div><div class="ma" style="inset:-80px;background:radial-gradient(ellipse at 50% 58%,#fff8d8cc 0,#fff0 46%)"></div>`;
 const pal=(c.pals||[]).slice(0,P?2:4),sp=P?[-205,205]:[-300,300,-470,470];
 pal.map((id,i)=>[id,i]).reverse().forEach(([id,i])=>{h+=`<div class="mpop" style="animation-delay:${.5+i*.12}s">${person(id,(i+c.pose)%2?4:5,cx+sp[i],F-(P?120:26)-(i>1?22:0),P?.72:.88-(i>1?.08:0))}</div>`});
 h+=`<div class="mpop mhero">${person(c.who,c.pose,cx,F,g)}</div>`;
 const dg=c.who==='mo'?'glass':big?'cup':'jump-2',dw=P?cx+(pal.length?170:190):cx+(pal.length?172:236);h+=`<div class="mpop" style="animation-delay:.35s"><img class="ma" src="${dogSrc(dg)}" alt="" style="left:${dw}px;top:${F+(P?26:8)-150}px;height:150px;transform:translateX(-50%);filter:drop-shadow(0 8px 5px #0005)"></div>`;
 const ty=P?H-214:26,w=Math.min(W-40,P?600:900),fs=P?84:98;
 h+=`<div class="ma mwin" style="left:${cx-w/2}px;width:${w}px;top:${P?64:ty}px;font-size:${fs}px"><span class="mfit1">${c.head}</span></div><div class="ma mwinr" style="left:${cx-w/2}px;width:${w}px;top:${(P?64:ty)+fs*1.16}px"><span>${c.sub}</span></div>`;
 h+=`<div class="ma mst3 mbig" style="left:${cx-200}px;width:400px;top:${P?H-212:H-146}px">${[0,1,2].map(i=>`<span style="animation-delay:${.7+i*.45}s"><img class="${i<c.st?'':'off'}" src="art/ui/star.webp" alt=""></span>`).join('')}</div>`;
 if(P)h+=`<div class="ma mc mtapn" style="left:0;right:0;top:${H-62}px">Tap to continue</div>`;else h+=`<div class="ma mc mtapn" style="right:34px;width:260px;top:${H-62}px">Tap to continue</div>`;
 let cf='';for(let i=0;i<(big?70:36);i++){const x=(i*61.8)%100,d=(i*37)%26/10,z=9+(i*7)%10;cf+=`<i style="left:${x}%;width:${z}px;height:${z*1.5}px;background:${cn[i%6]};animation-delay:${d}s;animation-duration:${2.4+(i%7)*.25}s"></i>`}
 return `<div data-act="endgo">${stage(k,'mwinner mend',h).replace(/<\/div>$/,`<div class="mconf">${cf}</div></div>`)}</div>`}
/* ---------- Rusty hands over the keys: plays once, when the player buys Main Street, before the "Sold!" card ----------
   step 1 he holds them out, step 2 the player has them, step 3 he is retired. Tap to move on. */
const KEYSVG=(()=>{const L='#1b1410',key=(a,m,d,t)=>`<g transform="translate(0 7) rotate(${a} 60 58)"><path d="M54 92h12v62l8 0v10h-8v8h10v10H66l-6 8-6-8z" fill="${m}" stroke="${L}" stroke-width="5" stroke-linejoin="round"/><path d="M58 96v82" stroke="#fff" stroke-width="3" opacity=".55"/>${t}<path d="M50 70a4 4 0 0120 0" fill="none" stroke="${d}" stroke-width="0"/></g>`,
 rnd=(m,d)=>`<circle cx="60" cy="82" r="22" fill="${m}" stroke="${L}" stroke-width="5"/><circle cx="60" cy="74" r="6.500" fill="${d}" stroke="${L}" stroke-width="4"/><path d="M45 80a16 16 0 018-12" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/>`,
 sq=(m,d)=>`<rect x="38" y="60" width="44" height="42" rx="11" fill="${m}" stroke="${L}" stroke-width="5"/><circle cx="60" cy="73" r="6.500" fill="${d}" stroke="${L}" stroke-width="4"/><path d="M45 92V72" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".6"/>`;
 return `<svg viewBox="-40 -4 200 212" style="display:block;width:100%;height:100%;overflow:visible">${key(38,'#b9c3cf','#6d7886',rnd('#b9c3cf','#6d7886'))}${key(-34,'#d98a3d','#7c4312',rnd('#d98a3d','#7c4312'))}${key(2,'#ffc928','#8a5a06',sq('#ffc928','#8a5a06'))}<circle cx="60" cy="38" r="31" fill="none" stroke="${L}" stroke-width="14"/><circle cx="60" cy="38" r="31" fill="none" stroke="#c9d2dc" stroke-width="6.500"/><path d="M36 24a29 29 0 0116-13" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/></svg>`})();
/* the ring sits behind his fingers: keys first, then Rusty on top. (311,150) of his 396 x 732 picture is where the ring hangs */
function keys(c){
 const {P,W,H}=geo(1040),side=P&&W>680,oy=(H-820)/2,ty=P?222+(H-1040)*.12:BG.rusty[1]+oy*.7,cx=W/2;let h=bg('rusty',ty);
 const car=(x,f,w)=>shad(x,f-4,w*.96,32,'0009')+im(A+'c-pickup-rusty.webp',x-w/2,f-w*.8407,w,0,'filter:drop-shadow(0 0 2px #fff8)'),dog=(d,x,f,s)=>shad(x,f-5,s)+`<img class="ma" src="${dogSrc(d)}" alt="" style="left:${x}px;top:${f-s}px;height:${s}px;transform:translateX(-50%);filter:drop-shadow(0 4px 3px #0005)">`;
 const say=(x,y,w,t,cls)=>`<div class="ma mksay ${cls}" style="left:${x}px;top:${y}px;width:${w}px"><b>Rusty</b>${t}</div>`,F=P?H-218:H-(H>900?120:62);
 const headline=(t,s)=>{const w=Math.min(W-40,P?600:900),fs=P?76:92,y=P?64:22;return `<div class="ma mwin" style="left:${cx-w/2}px;width:${w}px;top:${y}px;font-size:${fs}px"><span class="mfit1">${t}</span></div><div class="ma mwinr" style="left:${cx-w/2}px;width:${w}px;top:${y+fs*1.16}px"><span>${s}</span></div>`};
 const rays=y=>`<div class="ma mrays" style="left:${cx-1100}px;top:${y-1100}px"></div><div class="ma" style="inset:-80px;background:radial-gradient(ellipse at 50% 55%,#fff8d8cc 0,#fff0 48%)"></div>`,tapn=`<div class="ma mc mtapn" style="${P?`left:0;right:0`:`right:34px;width:260px`};top:${H-62}px">Tap to continue</div>`;
 if(c.step===1){
  const hh=side?540:P?Math.min(640,H*.5):530,s=hh/732,rx=side?cx-190:P?cx-70:cx-150,x0=rx-198*s,y0=F-hh,k=P?128:112,kx=x0+311*s,ky=y0+149*s;
  h+=car(side?cx-90:P?cx+20:cx-350,F-(P?84:62),hh*1.04)+shad(rx-20*s,F-3,200,24);
  h+=`<div class="ma mkglow" style="left:${kx-150}px;top:${ky-80}px"></div><button class="ma mkey" data-act="keystake" aria-label="Take the keys" style="left:${kx-k/2}px;top:${ky-10}px;width:${k}px;height:${k*1.06}px"><i>${KEYSVG}</i></button>`;
  h+=`<img class="ma mkrus" src="${A}p-rusty-7.webp" alt="Rusty holding out his keys" style="left:${x0}px;top:${y0}px;width:${396*s}px;height:${hh}px">`;
  h+=dog('rusty',P?cx+190:cx+470,F+(P?30:6),P?140:134);
  h+=side?say(cx+30,ty+80,320,c.say1,'lf'):P?say(cx-280,ty+78,560,c.say1,'dn'):say(cx+92,ty+88,400,c.say1,'lf');
  h+=`<button class="ma mkgo" data-act="keystake" style="left:${P?cx-190:cx+102}px;top:${P?H-146:ty+350}px;width:380px">TAKE THE KEYS</button>`}
 else if(c.step===2){const k=P?380:360,y=P?H*.5:H*.56;
  h+=rays(y)+`<div class="ma mkbig" style="left:${cx-k/2}px;top:${y-k*.5}px;width:${k}px;height:${k*1.06}px">${KEYSVG}</div>`+headline("IT'S ALL YOURS!","Rusty's Garage, for keeps")+tapn}
 else{/* the rod tip is 9% taller than he is: bh is Rusty himself, the same height as in step 1 */const bh=side?540:P?Math.min(640,H*.5):530,hh=bh*1386/1264,w=hh*553/1386,rx=side?cx-190:P?cx-70:cx-60;
  h+=rays(F-300)+`<div class="mpop">${car(P?cx+40:cx-330,F-(P?84:62),bh*1.04)}</div><div class="mpop mhero" style="animation-delay:.15s">${shad(rx,F-3,210,24)}<img class="ma" src="${A}p-rusty-8.webp" alt="Rusty, retired, with a fishing rod" style="left:${rx-w/2}px;top:${F-hh}px;width:${w}px;height:${hh}px;filter:drop-shadow(0 0 2px #fff8)"></div><div class="mpop" style="animation-delay:.35s">${dog('jump-2',P?cx+200:cx+130,F+(P?34:8),140)}</div>`;
  h+=headline('GONE FISHING!','Rusty is retired')+`<div class="mpop" style="animation-delay:.7s">${side?say(cx+10,F-hh+30,330,c.say3,'lf'):P?say(cx-280,F-hh-120,560,c.say3,'dn'):say(cx+170,F-hh+70,390,c.say3,'lf')}</div>`+tapn}
 const cn=['#ffd23f','#ff5a6a','#38b6ff','#3ddc84','#ff8a1f','#c77dff'];let cf='';if(c.step>1)for(let i=0;i<60;i++){const z=9+(i*7)%10;cf+=`<i style="left:${(i*61.8)%100}%;width:${z}px;height:${z*1.5}px;background:${cn[i%6]};animation-delay:${(i*37)%26/10}s;animation-duration:${2.4+(i%7)*.25}s"></i>`}
 return `<div ${c.step>1?'data-act="keysgo"':''}>${stage('rusty','mwinner mkeys mend',h).replace(/<\/div>$/,`<div class="mconf">${cf}</div></div>`)}</div>`}
/* ---------- opening screen ---------- */
function title(){
 const {P,W,H}=geo(1000),dx=W/2-590,k='own';let h=bg(k,P?190:135+(H-820)*.3,{soft:0,own:' '});
 h+=`<div class="ma" style="inset:-60px;background:radial-gradient(ellipse at 50% 22%,#fff3c0dd 0,#ffd97a88 26%,#fff0 52%),linear-gradient(#0000 70%,#3b1f0d66)"></div>`;
 const car=(x,y,w)=>shad(x+w/2,y+w*.655,w*.96,32,'0009')+im(A+'c-car-red-2.webp',x,y,w,0,'filter:drop-shadow(0 0 2px #fff6)');
 const tap=(x,y)=>`<div class="ma mtap mc" style="left:${x}px;top:${y}px"><span class="mfit1">TAP TO PLAY</span></div>`;
 if(!P){const oy=H-820,p=(id,q,x,f)=>person(id,q,x+dx,f+oy,.745);
  h+=p('shanice',2,104,612)+p('earl',2,232,608)+p('reggie',1,936,606)+p('tash',2,1114,612)+car(364+dx,379+oy,412)+p('josie',1,280,668)+p('dee',2,384,676)+p('rusty',1,492,694)+p('beto',1,846,664)+p('vic',2,1012,672)+im(A+'d-rusty.webp',640+dx,582+oy,0,122,'filter:drop-shadow(0 6px 4px #0006)');
  h+=im(A+'logo.webp',W/2-250,8+oy*.4,500,0,'filter:drop-shadow(0 0 3px #fff) drop-shadow(0 10px 8px #0008)')+tap(W/2-215,H-108)}
 else{const f=H-190,w=Math.min(560,W-40);
  h+=person('shanice',2,W/2-232,f-96,.8)+person('earl',2,W/2-110,f-104,.8)+person('reggie',2,W/2+88,f-104,.8)+person('kenji',2,W/2+222,f-98,.8)+car(W/2-160,f-292,420)+person('josie',1,W/2-236,f,.82)+person('rusty',1,W/2-96,f+18,.84)+person('beto',1,W/2+236,f+4,.82)+im(A+'d-rusty.webp',W/2+20,f-104,0,128,'filter:drop-shadow(0 6px 4px #0006)');
  h+=im(A+'logo.webp',W/2-w/2,24,w,0,'filter:drop-shadow(0 0 3px #fff) drop-shadow(0 10px 8px #0008)')+tap(W/2-215,H-136)}
 h+=`<div class="ma mver" style="${P?`left:0;right:0;text-align:center;bottom:8px`:`right:22px;bottom:16px${W/H>1.9?';font-size:27px':''}`}"><span>Version ${window.VERSION}</span> &middot; <span>Build ${window.BUILDNO}</span></div>`;
 return `<div data-act="titletap">${stage('title','mtitle',h)}</div>`}
/* ---------- who is out front ---------- */
function picker(c){
 const cell=(id,on,open,n)=>`<button class="mpk ${on?'on':''} ${open?'':'off'}" data-act="front" data-id="${id}" aria-pressed="${on}"><i>${id==='auto'?`<img src="${c.id==='main'||c.id==='glass'?A+'i-tools':'art/ui/icon-'+c.id}.webp" alt="">`:`<img src="art/people/crew2-${id}.webp" alt="">`}${open?'':LOCK}</i><b>${n}</b></button>`;
 return `<div class="mpick" role="dialog" aria-label="Who is out front today?"><div class="mpbox"><button class="mpx" data-act="mpickx" aria-label="Close">X</button><h2>Who is out front today?</h2><p>Pick your favorite. They stand on your menus in every shop.</p><div class="mpg">${cell('auto',!c.front,true,'Match my shop')}${Object.keys(WHO).map(id=>cell(id,c.front===id,c.open(id),c.open(id)?WHO[id].n:'???')).join('')}</div><p class="mps">Work a shift with someone to unlock them.</p></div></div>`}
/* ---------- make long words fit ---------- */
function fit(root){
 root=root||document;const z=root.querySelector('.mz');if(!z)return;
 z.querySelectorAll('.mfit1').forEach(e=>{const p=e.parentNode,a=p.clientWidth,w=e.offsetWidth;e.style.display='inline-block';if(w>a&&a>0){const f=parseFloat(getComputedStyle(e).fontSize);e.style.fontSize=f*a/w+'px'}});
 {const e=z.querySelector('.mxrow>div');if(e){const w=e.offsetWidth,a=e.parentNode.clientWidth;if(w>a)e.style.transform=`scale(${a/w})`}}
 const one=(sel,min=.5)=>z.querySelectorAll(sel).forEach(e=>{const p=e.parentNode,cs=getComputedStyle(p),a=p.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight)-(z.classList.contains('mz-rusty')&&p.closest('.mboard')?52:16);if(!(a>0)||cs.display==='inline')return;e.style.whiteSpace='nowrap';e.style.display='inline-block';const w=e.offsetWidth;if(w>a){e.style.fontSize=parseFloat(cs.fontSize)*Math.max(min,a/w)+'px'}});
 one('.mboard .mt-L,.mboard .mt-G,.mboard .mt-U,.mboard .mt-F');one('.msgn .mt-N',.36);if(z.querySelector('.msgn .mt-B'))one('.msgn .mt-H',.5);one('.mgo .mt-P');z.querySelectorAll('.mres .in').forEach(e=>{const lim=e.parentNode.clientHeight;for(let i=0,f=1;i<14&&e.offsetHeight*f>lim;i++){f*=.95;e.style.width=100/f+'%';e.style.marginLeft=(50-50/f)+'%';e.style.transform=`scale(${f})`;if(e.offsetHeight*f<=lim)break}});one('.mcard .mt-H',.7);z.querySelectorAll('.mbo .mbn').forEach(e=>{e.style.display='inline-block';const w=e.offsetWidth,mx=e.closest('.five')?112:146;if(w>mx)e.style.fontSize=parseFloat(getComputedStyle(e).fontSize)*mx/w+'px'});
 if(z.classList.contains('tall'))z.querySelectorAll('.mcard .mt-B').forEach(e=>{const p=e.parentNode;for(let i=0;i<8;i++){const cs=getComputedStyle(p);if(e.getClientRects().length<3&&e.offsetHeight<parseFloat(cs.lineHeight)*2.4)break;p.style.fontSize=parseFloat(cs.fontSize)*.92+'px';p.style.lineHeight=parseFloat(cs.lineHeight)*.92+'px'}});
 z.querySelectorAll('.mbar .mt-O,.mmap .mt-O').forEach(e=>{const w=e.offsetWidth,mx=e.closest('.mbar')?230:300;if(w>mx)e.style.fontSize=parseFloat(getComputedStyle(e).fontSize)*mx/w+'px'});
 z.querySelectorAll('.mbar .mf').forEach((e,i)=>{if(i)return;const tp=e.querySelector('.mtape');if(tp){tp.style.whiteSpace='nowrap';const w=tp.offsetWidth;if(w>330)tp.style.zoom=330/w;return}const b=e,ks=[...b.children],w=ks.reduce((t,x)=>t+x.offsetWidth,0)+14*(ks.length-1),mx=318;if(w>mx)ks.forEach(x=>{x.style.zoom=mx/w})});
 const sc=e=>{const r=e.getBoundingClientRect();return e.offsetHeight?r.height/e.offsetHeight:1};
 const tall=(e,lim)=>{if(!e)return;const p=e.parentNode;for(let i=0;i<16&&e.getBoundingClientRect().bottom>lim;i++){const cs=getComputedStyle(p);p.style.fontSize=parseFloat(cs.fontSize)*.94+'px';p.style.lineHeight=parseFloat(cs.lineHeight)*.94+'px'}};
 const s=z.querySelector('.msgn');if(s){let bot=0,big=0;s.querySelectorAll('.ma').forEach(e=>{if(e.querySelector('.mt')&&!/background/.test(e.getAttribute('style')||''))return;/* measure the sign, never its writing */const r=e.getBoundingClientRect();if(r.width>120*Math.min(1,G.s)&&r.height>r.width*.5&&r.width*r.height>big*.55){big=Math.max(big,r.width*r.height);bot=Math.max(bot,r.bottom)}});tall(s.querySelector('.mt-B')||s.querySelector('.mt-H'),bot-20*G.s)}
 const t=z.querySelector('.mtip .mt-R');if(t){const top=z.querySelector('.mtip .pc>.ma>*,.mtip>.ma>*').getBoundingClientRect().top;tall(t,top+150*G.s)}
}
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target&&e.target.closest&&e.target.closest('.mz [data-act]')){e.preventDefault();e.target.closest('[data-act]').dispatchEvent(new MouseEvent('click',{bubbles:true}))}});
/* fetch the next screens' pictures ahead of time */
const seen={};function warm(k,who){[`bg-${k}`,`bgs-${k}`,`p-${who}-1`,`p-${who}-2`,`p-${who}-3`,...[DT[k].dog[0],DT[k].dog2[0],DT[k].dog3[0]].filter(d=>d!=='own').map(d=>'d-'+d)].forEach(n=>{if(!seen[n]){seen[n]=new Image();seen[n].src=A+n+'.webp'}})}
{const st=document.createElement('style');st.textContent=window.MNUD.css;document.head.appendChild(st)}
return {keys,home,map,level,end,win,title,picker,fit,warm,WHO,RUNS,TIP}})();
