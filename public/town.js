/* The town map: all ten shops on three islands. Swipe side to side, tap a shop to visit it, collect the cash, open the next one.
   This file only draws and moves things; the game (index.html) passes in the numbers and handles the taps. */
window.TOWN=(()=>{
const A='art/town/',PIC='town-5',NPIC='ny/town-ny-1',W0=1600,H0=686;
/* spots on the 1600 x 686 picture, in shop order: middle of the empty lot, building width */
const AT=[[388,532,240],[350,382,158],[277,236,142],[968,454,158],[797,370,126],[986,346,118],[779,262,124],[1277,222,126],[1455,282,140],[1468,396,178]];
/* boats that sail: picture, width, path, seconds one way, waits off screen */
const SAIL=[['c',36,'392 128 Q450 116 505 122',46,-10],['c',42,'585 418 Q596 440 607 470',30,-4],['c',38,'1068 208 Q1085 250 1104 300',38,-22],['d',62,'1215 545 Q1270 560 1322 582',34,-9]];
const PPL=['rusty','josie','dee','beto','kenji','bogdan','hank','vic','julian','shanice'];
/* New Year's Eve skin (nye.js says when): night pictures from art/town/ny, and the extra picture height the party hats take */
const NYHAT=[20,8,40,44,42,40,42,8,18,20];let ny=false,H='',HAT=NYHAT,N=A;
/* which look is on: New Year's, a holiday (holiday.js says when), or neither */
const skin=()=>{ny=!!window.NYE&&NYE.on()&&!(window.HOL&&HOL.forced);H=!ny&&window.HOL?HOL.on():'';HAT=H?HOL.hats(H):NYHAT;N=ny?A+'ny/':H?A+H+'/':A};
let K=1,view,town,things,C,sel=0,keepX=null,keepY=0,busy=0,ok2tap=true,seen=null;
const $=(q,r=document)=>r.querySelector(q),px=n=>(n*K).toFixed(1)+'px',sc=d=>d.replace(/-?[\d.]+/g,n=>(n*K).toFixed(1));
const LK='<svg width="20" height="22" viewBox="0 0 18 20" aria-hidden="true"><path d="M4 9V6a5 5 0 0110 0v3" fill="none" stroke="#ffd45a" stroke-width="3"/><rect x="1" y="8" width="16" height="12" rx="3" fill="#ffd45a"/></svg>';
/* ferris wheel, drawn: the wheel turns, the cabins stay upright, the legs stand still */
function wheel(){const n=10,R=50,c=['#ff5fa2','#ffd23f','#3fc1ff','#ff5a5a','#56d98b'];let sp='',cb='';
 for(let i=0;i<n;i++){const a=i/n*Math.PI*2,x=Math.cos(a)*R,y=Math.sin(a)*R;sp+=`<path d="M0 0L${x.toFixed(1)} ${y.toFixed(1)}"/>`;
  cb+=`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><g class="tw-cab"><path d="M-6 1h12v4q0 5-6 5t-6-5z" fill="${c[i%5]}" stroke="#26305e" stroke-width="1.6"/><path d="M-7-3q7-7 14 0z" fill="#fff" stroke="#26305e" stroke-width="1.6"/><path d="M-5-3v4M5-3v4" stroke="#26305e" stroke-width="1.4"/></g></g>`}
 return `<svg class="tw-wheel" viewBox="-66 -66 132 142" aria-hidden="true" style="left:${px(1007)};top:${px(206)};width:${px(80)}"><g fill="none" stroke-linecap="round"><path d="M4 2L-22 70M4 2L38 72" stroke="#26305e" stroke-width="7"/><path d="M4 2L-22 70M4 2L38 72" stroke="#cfd6ea" stroke-width="4"/></g>
 <g class="tw-spin"><g fill="none"><circle r="${R}" stroke="#26305e" stroke-width="7"/><circle r="${R}" stroke="#fff" stroke-width="4"/><circle r="${R-9}" stroke="#ff7ab0" stroke-width="2.4"/><g stroke="#26305e" stroke-width="3.6">${sp}</g><g stroke="#fff" stroke-width="2">${sp}</g></g>${cb}</g>
 <g fill="none" stroke-linecap="round"><path d="M0 0L-32 70M0 0L26 74" stroke="#26305e" stroke-width="8"/><path d="M0 0L-32 70M0 0L26 74" stroke="#fff" stroke-width="5"/></g><circle r="8" fill="#ffc93c" stroke="#26305e" stroke-width="2.4"/></svg>`}
/* windmill sails, drawn to match the picture */
function mill(){let q='';for(let i=0;i<4;i++)q+=`<g transform="rotate(${i*90+45})"><path d="M0 0V-55" stroke="#6b3f1e" stroke-width="3"/><path d="M-6-20L-9-54L9-54L6-20z" fill="#fff8ee" stroke="#8a5429" stroke-width="2.2" stroke-linejoin="round"/><path d="M0-20V-54M-6.7-28H6.7M-7.5-37H7.5M-8.2-45.500H8.2" stroke="#7a4a24" stroke-width="1.3" fill="none"/></g>`;
 return `<svg class="tw-mill" viewBox="-60 -60 120 120" aria-hidden="true" style="left:${px(85.4)};top:${px(216.4)};width:${px(120)}"><g class="tw-spin">${q}<circle r="5" fill="#a5662f" stroke="#4a2a12" stroke-width="1.6"/></g></svg>`}
/* race track flags: top of each pole */
const FLAGS=[[1398.8,137],[1444,115],[1527.4,137.5]];
const flags=()=>FLAGS.map(([x,y],i)=>`<i class="tw-flag" style="left:${px(x)};top:${px(y-5)};width:${px(34)};height:${px(30)};animation-delay:${-i*.37}s"></i>`).join('');
/* fountains, harbor crane, clouds, seagulls, palm trees, diner lights */
const PALMS=[[811.9,194.6,41.1,50,59],[872.6,185.1,31,50,58],[904.2,190.5,31.5,50,59],[870.8,223.8,44,50,56],[914.3,258.9,49.4,50,54],[983.3,283.3,45.2,50,56]];
const LAMPS=[[576,207.8],[583,210.4],[590,212.6],[598,214.6],[606,216],[614,217],[622,217.6],[630,217.8],[638,217.6],[646,216.6],[654,214.8],[662,212.4],[670,209.6],[677,206.6],[591,187.5],[599,189.6],[607,191.4],[615,192.6],[624,193],[633,192.8],[642,191.8],[651,190.2],[660,188.2],[667,186.4]];
function extras(){
 let q=[[1185,176,24],[1298,171,38]].map(([x,y,w],i)=>`<i class="tw-fount" style="left:${px(x-w/2)};top:${px(y-w*.775)};width:${px(w)};height:${px(w*.9)};animation-delay:${-i*.4}s"></i>`).join('');
 q+=`<svg class="tw-crane" viewBox="960 96 66 40" aria-hidden="true" style="left:${px(960)};top:${px(96)};width:${px(66)};height:${px(40)}"><g class="cr-t"><rect class="cr-r" x="-.5" y="104.5" width="1" height="1" fill="#2b3350"/><g class="cr-h"><path d="M-3.500 107.500H3.500M0 105V107.500" stroke="#2b3350" stroke-width="1.3"/><g class="cr-b"><rect x="-5.500" y="108" width="11" height="5" fill="#ffc93c" stroke="#2b3350" stroke-width=".9"/><path d="M-2.500 108.500V112.500M0 108.500V112.500M2.500 108.500V112.500" stroke="#c98a14" stroke-width=".7"/></g></g><rect x="-3" y="102.200" width="6" height="2.800" rx=".6" fill="#d8323b" stroke="#2b3350" stroke-width=".8"/></g></svg>`;
 q+=PALMS.map(([x,y,w,ox,oy],i)=>`<img class="tw-palm" src="${N}palm-${i}.webp" alt="" style="left:${px(x)};top:${px(y)};width:${px(w)};transform-origin:${ox}% ${oy}%;animation-delay:${-i*.55}s">`).join('');
 q+=[0,1].map(k=>`<svg class="tw-lamps ${k?'b':''}" viewBox="570 180 112 42" aria-hidden="true" style="left:${px(570)};top:${px(180)};width:${px(112)};height:${px(42)}">${LAMPS.filter((v,i)=>i%2===k).map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.900" fill="${k?'#ff6ec7':'#ffd84a'}" opacity=".45"/><circle cx="${x}" cy="${y}" r="1.500" fill="${k?'#fff0fa':'#fffbe0'}"/>`).join('')}</svg>`).join('');
 q+=[[1,104,-14,170,0],[2,74,-3,210,-64],[1,82,-10,190,-118],[2,92,-12,230,-190]].map(([n,w,y,d,o])=>`<div class="tw-cloud" style="top:${px(y)};width:${px(w)};--go:${px(W0+140)};animation-duration:${d}s;animation-delay:${o}s"><img src="${N}cloud-${n}.webp" alt=""></div>`).join('')+`<img class="tw-front" src="${N}sky-front.webp" alt="" style="left:${px(589.9)};top:0;width:${px(297.6)}">`;
 const gull=(x,y,z,i)=>`<g transform="translate(${x} ${y}) scale(${z})"><g class="gl" style="animation-delay:${-i*.17}s"><path d="M-13-3Q-6-9 0 0Q6-9 13-3" fill="none" stroke="#26305e" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M-13-3Q-6-9 0 0Q6-9 13-3" fill="none" stroke="#fff" stroke-width="2.800" stroke-linecap="round" stroke-linejoin="round"/></g><ellipse cy=".5" rx="3.500" ry="2" fill="#fff" stroke="#26305e" stroke-width="1"/></g>`;
 return q+[['-60 330 Q420 210 820 300 T1680 130',46,-14,''],['1680 420 Q1200 330 900 420 T-60 90',58,-40,'b']].map(([d,t,o,k])=>`<svg class="tw-gulls ${k}" viewBox="-45 -25 90 55" aria-hidden="true" style="width:${px(82)};offset-path:path('M${sc(d)}');animation-duration:${t}s;animation-delay:${o}s">${gull(0,0,1,0)+gull(-24,13,.8,1)+gull(25,10,.72,2)}</svg>`).join('')}
function boats(){
 const wk='<svg class="tw-wake" viewBox="0 0 100 24" aria-hidden="true"><ellipse cx="50" cy="12" rx="47" ry="9" fill="none" stroke="#fff" stroke-width="2.5" opacity=".55" stroke-dasharray="40 14 22 10"/><ellipse cx="50" cy="11" rx="37" ry="6" fill="#fff" opacity=".6"/></svg>';
 let q=SAIL.map(([p,w,d,s,o],i)=>`<div class="tw-sail" style="width:${px(w)};offset-path:path('M${sc(d)}');animation-duration:${s*2}s;animation-delay:${o}s">${wk}<img class="tw-bob" src="${N}boat-${p}.webp" alt="" style="animation-delay:${-i*.8}s"></div>`).join('');
 q+=`<div class="tw-sail tw-ferry" style="width:${px(124)};offset-path:path('M${sc('735 560 Q900 625 1080 775')}')">${wk}<img class="tw-bob b2" src="${N}boat-ferry.webp" alt=""></div>`;
 /* these two stay where they are in the picture and only ride the water */
 q+=`<img class="tw-ride" src="${N}boat-ship.webp" alt="" style="left:${px(954.2)};top:${px(107.7)};width:${px(120.8)}"><img class="tw-ride r2" src="${N}boat-far.webp" alt="" style="left:${px(1034.5)};top:${px(74.4)};width:${px(20.8)}">`;
 return q}
/* moving water: falls = outline, lean, splash size; waves = shoreline, and which way they roll in; glints = open water */
const FALLS=[['695 421 700 419 712 420 712 425 707 432 704 450 702 465 699 486 684 486 686 465 689 445 692 430',10,15],['1002 532 1012 530 1019 533 1022 550 1024 575 1024 600 1004 602 1005 570 1005 545',0,17],['594 606 604 600 616 601 624 608 631 630 636 655 640 680 618 682 612 655 611 635 605 615',-13,18],['476 197 483 196 479 205 475 218 473 228 467 228 469 215 472 205',12,9],['580 260 583 260 582 275 580 290 578 299 574 299 576 285 578 272',5,0]];
const WAVES=[['884 161 868 169 858 178 855 188 859 197 872 207',-7,1],['893 215 902 218 913 221',-3,5],['922 252 921 257 927 264 936 268',-7,0],['958 293 970 300 986 309',-6,3],['1182 512 1167 539 1137 563 1101 581 1077 604 1060 614',-7,-7],['634 455 658 476',6,-6],['714 512 750 543 798 562 845 579',6,-8],['917 608 952 618 984 615',0,-7],['726 643 708 661 664 677',-8,-5],['1259 417 1283 446 1315 467 1357 500 1405 527',7,-7]];
const GLINTS=[[540,142],[425,104],[1052,118],[1040,160],[1125,365],[1000,268],[690,585],[1215,628],[1130,655],[1345,560],[1500,92],[905,640],[600,130]];
const nums=t=>{const a=t.split(' ').map(Number),o=[];for(let i=0;i<a.length;i+=2)o.push([a[i],a[i+1]]);return o};
function water(){
 let q=FALLS.map(([t,a,f],i)=>{const p=nums(t),x0=Math.min(...p.map(v=>v[0])),y0=Math.min(...p.map(v=>v[1])),x1=Math.max(...p.map(v=>v[0])),y1=Math.max(...p.map(v=>v[1])),h=y1-y0,cx=(p.find(v=>v[1]===y1)[0]+(a>0?4:a<0?0:8));
  return `<div class="tw-fall" style="left:${px(x0)};top:${px(y0)};width:${px(x1-x0)};height:${px(h)};clip-path:polygon(${p.map(v=>px(v[0]-x0)+' '+px(v[1]-y0)).join(',')})"><div style="transform:rotate(${a}deg)"><i style="--t:${px(48)};background-size:${px(24)} ${px(48)};animation-delay:${-i*.2}s"></i></div></div>`+(f?[0,1,2].map(k=>`<i class="tw-foam" style="left:${px(cx+(k-1)*f*.5)};top:${px(y1+1+(k===1?2:0))};width:${px(f)};height:${px(f*.5)};animation-delay:${-k*.37-i*.2}s"></i>`).join(''):'')}).join('');
 q+=WAVES.map(([t,dx,dy],i)=>{const p=nums(t),x0=Math.min(...p.map(v=>v[0]))-4,y0=Math.min(...p.map(v=>v[1]))-4,w=Math.max(...p.map(v=>v[0]))-x0+4,h=Math.max(...p.map(v=>v[1]))-y0+4;
  const q0=[];for(let j=0;j<p.length-1;j++){const L=Math.hypot(p[j+1][0]-p[j][0],p[j+1][1]-p[j][1]),n=Math.max(1,Math.round(L/11));for(let g=0;g<n;g++)q0.push([p[j][0]+(p[j+1][0]-p[j][0])*g/n,p[j][1]+(p[j+1][1]-p[j][1])*g/n])}q0.push(p[p.length-1]);
  const u=Math.hypot(dx,dy);let d='';for(let j=0;j<q0.length-1;j++){const A0=q0[j],B0=q0[j+1],s=(j*7+i)%5===2?0:1;if(!s)continue;d+=`M${A0.map(v=>v.toFixed(1))}Q${((A0[0]+B0[0])/2-dx/u*4).toFixed(1)} ${((A0[1]+B0[1])/2-dy/u*4).toFixed(1)} ${B0.map(v=>v.toFixed(1))}`}
  return [0,1].map(k=>`<svg class="tw-wave" viewBox="${x0} ${y0} ${w} ${h}" aria-hidden="true" style="left:${px(x0)};top:${px(y0)};width:${px(w)};height:${px(h)};--dx:${px(-dx*1.3)};--dy:${px(-dy*1.3)};animation-delay:${-i*.9-k*2.6}s"><path d="${d}" fill="none" stroke="#fff" stroke-width="${k?1.2:1.9}" stroke-linecap="round"/></svg>`).join('')}).join('');
 return q+GLINTS.map(([x,y],i)=>`<svg class="tw-glint" viewBox="0 0 40 12" aria-hidden="true" style="left:${px(x)};top:${px(y)};width:${px(24)};animation-delay:${-i*1.3}s"><path d="M3 4q6-4 12 0t12 0M16 9q5-3 10 0t10 0" fill="none" stroke="#d8f3ff" stroke-width="1.8" stroke-linecap="round"/></svg>`).join('')}
const dogAt=i=>{const [x,y,w]=AT[i];return [x-w*.4,y+w*.26+7,w*.27]};
function tag(s,i,x,by){return `<div class="tw-tag ${s.own?'':s.next?'nx':'lt'}" style="left:${px(x)};top:${px(by)}"><span class="notr">${s.n}</span>${s.own?`<b><img src="${A}star.webp" alt="">${s.stars}/${s.max}</b>`:s.next?`<span class="tw-bar"><i style="width:${Math.min(1,(seen??C.nx.have)/C.nx.need)*100}%"></i></span><small id="twleft">${C.nx.ready?'Ready to open!':`${C.nx.have} of ${C.nx.need} stars`}</small>`:''}</div>`}
function build(){
 let q=water()+boats()+(ny?NYE.layer(px):H?HOL.layer(px,H):'')+wheel()+mill()+flags()+extras();
 q+=C.shops.map((s,i)=>{const [x,y,w]=AT[i],by=y+w*.26,z=Math.round(y);
  return (s.next?`<i class="tw-glow" style="left:${px(x)};top:${px(y-w*.1)};width:${px(w*1.7)};height:${px(w*1.2)}"></i>`:'')+
  `<button class="tw-shop ${s.own?'':s.next?'next':'lock'} ${i===sel?'sel':''}" data-act="twpick" data-i="${i}" aria-label="${s.n}" style="left:${px(x)};top:${px(by)};width:${px(w)};z-index:${z}"><img src="${N}s-${s.id}.webp" alt="" draggable="false">${s.own||s.next?'':`<span class="tw-lk">${LK}</span>`}</button>`+tag(s,i,x,by)+
  (s.cash?`<button class="tw-cash" data-act="twcash" data-i="${i}" aria-label="Collect cash" style="left:${px(x-w*.42)};top:${px(by-w*.62)}"><img src="${A}coin.webp" alt=""></button>`:'')+
  (s.own?`<img class="tw-per" data-p="${i}" src="${N}p-${PPL[i]}.webp" alt="" style="left:${px(x+w*.42)};top:${px(by+5)};height:${px(w*.47*(ny||H?1+HAT[i]/300:1))};z-index:${z}">`:'')}).join('');
 const [dx,dy,dw]=dogAt(C.shops[sel].own?sel:C.cur);
 return q+`<div class="tw-dog" style="left:${px(dx)};top:${px(dy)};width:${px(dw)}"><img src="${N}dog.webp" alt=""></div>`}
function size(){const w=view.clientWidth,h=view.clientHeight,low=h<460;K=low?Math.max(h,w*1.3*H0/W0)/H0:Math.max(h+(w<700?130:56),w*1.45*H0/W0)/H0;town.style.width=px(W0);town.style.height=px(H0)}
function look(i,smooth){const [x,y]=AT[i];view.scrollTo({left:x*K-view.clientWidth/2,top:y*K-view.clientHeight*.46,behavior:smooth?'smooth':'auto'})}
function card(){const s=C.shops[sel],n=C.nx,c=$('.tw-card'),b=(a,t,k='')=>`<button class="${k}" data-act="${a}" data-i="${sel}">${t}</button>`;let p='',bt='';
 if(s.own){const last=n&&sel===n.i-1,left=n?n.need-n.have:0;
  p=last&&left>0?`${left} more star${left===1?'':'s'} here to open <span class="notr">${C.shops[n.i].n}</span>`:n&&n.ready?`<span class="notr">${C.shops[n.i].n}</span> <span>is ready to open!</span>`:s.stars<s.max?`${s.max-s.stars} stars left to win here`:'Every star won. Nice work!';
  bt=b('twgo','Go in','lite')+b('twplay',`Play level ${s.nx}`)}
 else if(s.next){p=`<span class="tw-req">${n.req.map(r=>`<span class="${r.ok?'ok':''}"><i>${r.ok?'&#10003;':'&#10007;'}</i><span>${r.t}</span></span>`).join('')}</span>`;
  bt=n.ready?b('twbuy',`Open for ${n.cost}`,'go'):n.have<n.need?`<button data-act="twplay" data-i="${n.i-1}">Win stars</button>`:''}
 else p='Open the shop before this one first';
 c.innerHTML=`<div><h2 class="notr">${s.n}</h2><p>${p}</p></div>${bt?`<span class="tw-btns">${bt}</span>`:''}`;if(window.trWalk)window.trWalk(c)}
function fly(src,from,to,n,each,end){for(let k=0;k<n;k++){const f=document.createElement('img');f.className='tw-fly';f.src=src;f.style.left=from.x+(k-(n-1)/2)*30+'px';f.style.top=from.y+'px';document.body.append(f);
  setTimeout(()=>{f.style.left=to.x-16+'px';f.style.top=to.y-16+'px';f.style.transform='scale(.6) rotate(200deg)'},50+k*150);setTimeout(()=>{f.remove();each&&each(k)},820+k*150)}setTimeout(()=>end&&end(),860+n*150)}
const mid=e=>{const r=e.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2}};
/* stars won since the last visit fly into the next shop's bar */
function gain(){const n=C.nx;if(!n||busy||seen==null||n.have<=seen){seen=n?n.have:null;return}
 busy=1;const from=seen,to=n.have,left=$('#twleft',view),bar=$('.tw-tag.nx .tw-bar',view);left.textContent=`${from} of ${n.need} stars`;look(n.i,true);
 setTimeout(()=>{if(!bar.isConnected){busy=0;return}const f=mid($('.tw-card')),k=Math.min(3,to-from);fly(A+'star.webp',f,mid(bar),k,()=>{C.snd('star-pop')},()=>{busy=0;seen=to;if(!bar.isConnected)return;bar.firstChild.style.width=Math.min(1,to/n.need)*100+'%';bar.animate([{transform:'scale(1.3)'},{transform:'none'}],300);left.textContent=n.ready?'Ready to open!':`${to} of ${n.need} stars`;if(n.ready){sel=n.i;pickCls();card()}})},750)}
function pickCls(){things.querySelectorAll('.tw-shop').forEach(e=>e.classList.toggle('sel',+e.dataset.i===sel))}
function draw(host,ctx,o={}){
 C=ctx;skin();const fresh=!host.querySelector('.tw-view');if(fresh&&!o.stay){sel=ctx.cur;keepX=null;busy=0;seen=ctx.seen}else if(ctx.nx&&seen==null)seen=ctx.nx.have;
 if(o.sel!=null)sel=o.sel;
 host.innerHTML=`<div class="tw${ny?' ny':H?' hol h-'+H:''}"><div class="tw-view"><div class="tw-town"><div class="tw-pic"></div><div class="tw-things"></div></div></div><div class="tw-top">${ctx.back===false?'<span class="tw-back" hidden></span>':'<button class="tw-back" data-act="mhome">&#8249; <span>Back</span></button>'}<span class="tw-pill notr"><img src="${A}coin.webp" alt=""><b class="tw-money">${ctx.cash}</b></span><span class="tw-pill notr"><img src="art/ui/gem.webp" alt=""><b>${ctx.gems}</b></span></div><div class="tw-card" aria-live="polite"></div><div class="tw-big" aria-live="polite"></div></div>`;
 view=$('.tw-view',host);town=$('.tw-town',host);things=$('.tw-things',host);size();things.innerHTML=build();card();if(ny)NYE.start($('.tw-nye',host),$('.tw-ball',host),$('.tw-big',host));else if(H)HOL.start(host,H);if(window.trWalk)window.trWalk(host);
 if(keepX==null)look(sel);else{view.scrollLeft=keepX*K;view.scrollTop=keepY*K}
 view.addEventListener('scroll',()=>{keepX=view.scrollLeft/K;keepY=view.scrollTop/K},{passive:true});
 let d=null;view.addEventListener('pointerdown',e=>{ok2tap=true;if(e.pointerType==='mouse')d={x:e.clientX,y:e.clientY,l:view.scrollLeft,t:view.scrollTop}});
 view.addEventListener('pointermove',e=>{if(!d||!e.buttons){d=null;return}const x=e.clientX-d.x,y=e.clientY-d.y;if(Math.abs(x)+Math.abs(y)>6)ok2tap=false;view.scrollLeft=d.l-x;view.scrollTop=d.t-y});
 view.addEventListener('pointerup',()=>{d=null});view.addEventListener('click',e=>{if(!ok2tap){e.stopPropagation();e.preventDefault();ok2tap=true}},true);view.addEventListener('dragstart',e=>e.preventDefault());
 if(fresh&&!o.stay)setTimeout(()=>{if(view.isConnected)gain()},650)}
function pick(i){if(busy)return;const s=C.shops[i],e=things.querySelector(`.tw-shop[data-i="${i}"]`);sel=i;pickCls();if(s.own){const g=$('.tw-dog',things),[x,y,w]=dogAt(i);g.classList.add('go');g.style.left=px(x);g.style.top=px(y);g.style.width=px(w);setTimeout(()=>g.classList.remove('go'),1000)}else if(!s.next){e.classList.remove('no');void e.offsetWidth;e.classList.add('no')}look(i,true);card()}
function cash(el,txt){const m=mid(el);el.remove();C.shops[+el.dataset.i].cash=0;fly(A+'coin.webp',m,mid($('.tw-pill')),4,null,()=>{const t=$('.tw-money');if(t)t.textContent=txt})}
function opened(host,ctx,i,name){seen=ctx.nx?ctx.nx.have:null;draw(host,ctx,{stay:1,sel:i});look(i,true);const s=things.querySelector(`.tw-shop[data-i="${i}"]`),p=things.querySelector(`[data-p="${i}"]`),b=$('.tw-big',host);s.classList.add('pop');p.classList.add('in');b.classList.remove('on');void b.offsetWidth;b.textContent=name;b.classList.add('on')}
const warm=()=>{skin();[ny?A+NPIC:H?N+'town':A+PIC,...'c d ferry ship far'.split(' ').map(x=>N+'boat-'+x)].forEach(n=>{new Image().src=n+'.webp'})};
return{draw,pick,cash,opened,warm,busy:()=>busy,redraw:h=>draw(h,C,{stay:1}),seen:()=>seen}})();
