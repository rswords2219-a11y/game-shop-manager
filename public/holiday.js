/* Holiday looks for the town map: Valentine's, St. Patrick's, Easter, July 4th, Halloween, Thanksgiving, Christmas.
   Each comes on and goes off by the player's own clock, every year; the dates are in on(). New Year's Eve is separate (nye.js).
   This file is what drifts, falls and flies; the pictures are in art/town/<name>. Positions are on the 1600 x 686 map picture. */
window.HOL=(()=>{
const W=1600,HH=686,P='art/town/';let raf=0;
const HATS={val:[32,15,47,48,43,41,45,14,28,23],pat:[23,8,39,40,36,34,37,6,20,16],eas:[42,24,57,58,52,49,55,24,38,32],jul:[28,11,43,44,40,38,41,10,24,19],hal:[37,19,52,52,47,44,49,18,33,27],tha:[17,3,33,35,31,30,32,1,14,11],xma:[24,9,40,41,37,35,38,7,21,17]};
const SKY1='-90 95 Q300 20 760 105 T1720 70',SKY2='1700 60 Q1250 130 800 60 T-90 120';
/* fall: pictures that drift down (or up), how many, size, speed. fly: picture, width, path, seconds, waits, wing kind */
const SET={
 val:{fall:['a','b'],n:34,s:[9,19],v:-26,fly:[['bal',84,SKY1,95,-20],['bal2',66,SKY2,120,-70],['bal2',54,'1700 330 Q1300 180 1000 330 T400 250 T-90 330',130,-20]]},
 pat:{fall:['a','b'],n:34,s:[10,19],v:30,fly:[['bal',82,SKY1,100,-28]]},
 eas:{fall:['a','b','c'],n:44,s:[6,12],v:26,fly:[['bal',84,SKY2,105,-36],['fly',24,'60 520 Q200 380 330 470 T620 350 T760 520 T420 610 T60 520',46,-5,'flut'],['fly2',22,'1560 520 Q1400 380 1240 480 T980 330 T820 470 T1200 600 T1560 520',52,-18,'flut'],['fly',20,'700 300 Q820 220 930 300 T1130 420 T900 480 T700 300',38,-9,'flut']]},
 jul:{works:['#ff4d5e','#ffffff','#5a94ff'],fly:[['bal',78,SKY2,120,-52]]},
 hal:{fly:[['bat',66,'-60 210 Q300 30 620 130 T1100 60 T1680 200',24,0,'flap'],['bat',48,'-60 250 Q300 80 640 160 T1100 100 T1680 260',26,-2,'flap'],['bat',58,'1680 330 Q1250 160 900 290 T300 140 T-60 60',28,-13,'flap'],['bat',42,'1680 300 Q1250 140 900 250 T300 110 T-60 40',27,-14,'flap'],['bat',52,'-60 560 Q400 380 760 520 T1680 300',30,-20,'flap'],['ghost',40,'600 480 Q540 420 590 350 Q640 290 690 350 Q720 430 600 480',44,-8],['ghost',34,'1140 500 Q1190 440 1250 500 Q1310 560 1250 620 Q1190 660 1140 600 Q1100 550 1140 500',48,-22]],fog:1},
 tha:{fall:['a','b','c'],n:44,s:[9,18],v:34,fly:[['turk',118,'1720 100 Q1200 40 800 105 T-120 90',85,-34],['bal',60,SKY1,130,-90]]},
 xma:{fall:['a'],n:190,s:[6,14],v:38,snow:1,fly:[['sleigh',190,'-220 150 Q300 -10 800 90 T1800 30',26,-8]],twinkle:['#ff4d5e','#4fdc7f','#ffd23f','#4fb8ff']}};
const layer=(px,h)=>{const c=SET[h];return `<canvas class="tw-hol ${c.works?'lo':''}" width="${W}" height="${HH}" aria-hidden="true"></canvas>`+
 (c.fly||[]).map(([n,w,d,t,o,k])=>`<div class="tw-hx ${k||''}" style="width:${px(w)};z-index:${n==='ghost'||k?870:1};offset-path:path('M${d.replace(/-?[\d.]+/g,v=>px(+v).slice(0,-2))}');animation-duration:${t}s;animation-delay:${o}s"><img src="${P+h}/y-${n}.webp" alt=""></div>`).join('')};
const LOTS=[[388,528,152,64],[348,389,95,40],[281,238,75,31],[963,449,108,45],[799,368,80,37],[987,357,74,32],[782,267,71,30],[1278,223,63,25],[1454,286,77,31],[1467,392,100,42]];
const SHOTS=[[440,62],[560,108],[1105,60],[940,52],[1150,150],[1500,48],[92,56],[352,52],[1052,190],[585,215],[1160,545],[752,585],[1250,520]];
const R=(a,b)=>a+Math.random()*(b-a);
function start(host,h){cancelAnimationFrame(raf);const s=SET[h],cv=host.querySelector('.tw-hol'),c=cv.getContext('2d'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const pics=(s.fall||[]).map(n=>{const i=new Image();i.src=`${P+h}/y-${n}.webp`;return i});
 const bits=Array.from({length:s.n||0},(_,i)=>({x:R(0,W),y:R(0,HH),z:R(...s.s),k:R(.65,1.35),p:R(0,6.3),r:R(-1,1),i:i%Math.max(1,pics.length)}));
 let sparks=[],next=0,last=performance.now();
 const burst=(x,y)=>{const kind=Math.floor(R(0,3)),n=70,v=R(56,86),a=s.works[Math.floor(R(0,3))],b=s.works[Math.floor(R(0,3))];sparks.push({f:1,x,y,r:v*2.6,l:.6,m:.6,c:a});
  for(let i=0;i<n;i++){const an=i/n*6.283,sp=kind===0?v*Math.sqrt(R(.05,1)):kind===1?v*(i%3?1:.5):v*(i%14<7?1:.62);const l=R(1.5,2.4);sparks.push({x,y,vx:Math.cos(an)*sp*2.3,vy:Math.sin(an)*sp*2.3,l,m:l,c:i%2?a:b,h:[]})}};
 function step(now){if(!cv.isConnected)return;if(!still)raf=requestAnimationFrame(step);const dt=Math.min(.05,(now-last)/1000);last=now;c.clearRect(0,0,W,HH);
  if(s.fog){for(let i=0;i<7;i++){const x=((i*270+now*.006*(i%2?1:1.6))%(W+500))-250,y=[600,560,520,470,630,500,585][i],g=c.createRadialGradient(x,y,0,x,y,210);g.addColorStop(0,'#cdb8ff2e');g.addColorStop(1,'#cdb8ff00');c.save();c.translate(0,y*.72);c.scale(1,.28);c.fillStyle=g;c.fillRect(x-220,y-220,440,440);c.restore()}}
  if(s.twinkle){const ph=Math.floor(now/420);LOTS.forEach(([x,y,a,b])=>{const n=Math.floor((a+b)*.26);for(let i=ph%3;i<n;i+=3){const t=i/n*6.283;if(Math.sin(t)<-.1)continue;c.globalAlpha=.75;c.fillStyle=s.twinkle[i%4];c.beginPath();c.arc(x+a*Math.cos(t),y+b*Math.sin(t),3.6,0,7);c.fill()}})}
  for(const q of bits){q.y+=s.v*q.k*dt;q.p+=dt*(1+q.k*.4);if(q.y>HH+20){q.y=-20;q.x=R(0,W)}if(q.y<-20){q.y=HH+20;q.x=R(0,W)}
   const im=pics[q.i],x=q.x+Math.sin(q.p)*(s.snow?9:16);if(!im.complete||!im.naturalWidth)continue;c.globalAlpha=s.snow?.9:.95;c.save();c.translate(x,q.y);c.rotate(s.v<0?Math.sin(q.p)*.25:q.r*q.p*(s.snow?.3:.9));if(!s.snow&&s.v>0)c.scale(1,.35+.65*Math.abs(Math.cos(q.p*.8)));const hh=q.z*im.naturalHeight/im.naturalWidth;c.drawImage(im,-q.z/2,-hh/2,q.z,hh);c.restore()}
  if(s.works){if(now>next){const b=SHOTS[Math.floor(R(0,SHOTS.length))];burst(b[0]+R(-16,16),b[1]+R(-10,14));next=now+R(500,1150)}
   c.globalCompositeOperation='lighter';c.lineCap='round';sparks=sparks.filter(q=>{q.l-=dt;if(q.l<=0)return false;const a=q.l/q.m;
    if(q.f){const g=c.createRadialGradient(q.x,q.y,0,q.x,q.y,q.r);g.addColorStop(0,q.c);g.addColorStop(1,'#0000');c.globalAlpha=a*.3;c.fillStyle=g;c.fillRect(q.x-q.r,q.y-q.r,q.r*2,q.r*2);return true}
    q.h.push(q.x,q.y);if(q.h.length>20)q.h.splice(0,2);const k=Math.pow(.16,dt);q.vx*=k;q.vy=q.vy*k+22*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;c.globalAlpha=Math.min(1,a*1.7);c.strokeStyle=q.c;c.lineWidth=2.3*(.6+a*.6);c.beginPath();c.moveTo(q.h[0],q.h[1]);c.lineTo(q.x,q.y);c.stroke();return true});c.globalCompositeOperation='source-over'}
  c.globalAlpha=1}
 if(s.works)for(let i=0;i<5;i++)burst(...SHOTS[[0,2,4,5,10][i]]);
 if(still){pics.forEach(i=>i.onload=()=>step(performance.now()));for(let k=0;k<14;k++){last=performance.now()-50;next=1e12;step(performance.now())}}else{step(last);raf=requestAnimationFrame(step)}}
/* Easter Sunday of a year, as days after March 1 (so 0 is March 1) */
const easter=y=>{const a=y%19,b=Math.floor(y/100),c=y%100,d=(19*a+b-Math.floor(b/4)-Math.floor((b-Math.floor((b+8)/25)+1)/3)+15)%30,e=(32+2*(b%4)+2*Math.floor(c/4)-d-c%4)%7,m=Math.floor((a+11*d+22*e)/451);return d+e-7*m+21};
/* first day and last day of each look in a year, both included. Easter waits for St. Patrick's to finish. */
const dates=y=>{const D=(m,d)=>new Date(y,m-1,d),e=easter(y),th=22+(11-D(11,1).getDay())%7;
 return{val:[D(2,1),D(2,15)],pat:[D(3,7),D(3,18)],eas:[new Date(y,2,Math.max(19,1+e-10)),new Date(y,2,1+e+1)],jul:[D(6,27),D(7,6)],hal:[D(10,10),D(11,1)],tha:[D(11,10),new Date(y,10,Math.min(30,th+3))],xma:[D(12,1),D(12,27)]}};
/* on the demo address only, ?map=val (pat, eas, jul, hal, tha, xma, or off for the normal map) shows a look out of season */
const TRY=/^demo-|localhost|127\.0\.0\.1/.test(location.hostname)&&new URLSearchParams(location.search).get('map')||'';
const on=()=>{if(TRY)return SET[TRY]?TRY:'';const n=new Date(),d=new Date(n.getFullYear(),n.getMonth(),n.getDate()),l=dates(n.getFullYear());return Object.keys(l).find(k=>d>=l[k][0]&&d<=l[k][1])||''};
return{layer,start,on,dates,forced:!!TRY,hats:h=>HATS[h]}})();
