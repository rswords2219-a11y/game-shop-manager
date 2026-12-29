/* New Year's Eve on the town map: fireworks, chasing party lights, the ball drop and gold confetti.
   On from Dec 28 through Jan 4 every year, by the player's own clock, then the normal map comes back by itself.
   Everything sits on the 1600 x 686 map picture. The show repeats: 24 seconds of ball drop, then midnight. */
window.NYE=(()=>{
const W=1600,H=686,LOOP=34,DROP=24;
const COL=['#ff4d6d','#ffd23f','#4fd8ff','#c86bff','#5dff9a','#ff9a3c'];
/* where the rockets leave from (on the water) and where they burst */
const SHOTS=[[455,150,440,62],[548,330,560,108],[1085,170,1105,78],[925,205,960,66],[1140,420,1150,150],[1545,90,1500,58],[70,120,92,66],[372,118,352,66],[1060,330,1052,190],[600,480,585,215],[1150,665,1160,545],[770,665,752,585],[1235,610,1240,500]];
const LOTS=[[388,528,152,64],[348,389,95,40],[281,238,75,31],[963,449,108,45],[799,368,80,37],[987,357,74,32],[782,267,71,30],[1278,223,63,25],[1454,286,77,31],[1467,392,100,42]];
const BULB=['#ff5a78','#ffcf4a','#5ad8ff','#f07aff','#7dff9a'];
const DOTS=LOTS.map(([x,y,a,b])=>{const n=Math.floor((a+b)*.26);return Array.from({length:n},(_,i)=>[x+a*Math.cos(i/n*2*Math.PI),y+b*Math.sin(i/n*2*Math.PI),i%5])}).flat();
const BX=674,B0=70,B1=119; /* the ball's pole, on the white roof by the diner */
const R=(a,b)=>a+Math.random()*(b-a);
let cv,c,ball,big,raf=0,t0=0,last=0,rockets,sparks,flashes,paper,next,mid,shown=false;
const on=()=>{const d=new Date(),m=d.getMonth(),n=d.getDate();return m===11&&n>=28||m===0&&n<=4};
const layer=px=>`<canvas class="tw-nye" width="${W}" height="${H}" aria-hidden="true"></canvas><svg class="tw-ball" viewBox="${BX-20} ${B0-20} 40 ${B1-B0+36}" aria-hidden="true" style="left:${px(BX-20)};top:${px(B0-20)};width:${px(40)};height:${px(B1-B0+36)}">
 <path d="M${BX} ${B0-12}V${B1+13}" stroke="#1b2148" stroke-width="4.500" stroke-linecap="round"/><path d="M${BX} ${B0-12}V${B1+13}" stroke="#ffe08a" stroke-width="2" stroke-linecap="round"/>
 <radialGradient id="nyg"><stop offset=".45" stop-color="#fff0b0"/><stop offset="1" stop-color="#ffd95a" stop-opacity="0"/></radialGradient><g class="bl" transform="translate(${BX} ${B0})"><circle class="gl" r="19" fill="url(#nyg)" opacity=".28"/><circle r="10" fill="#8fb8ff" stroke="#1b2148" stroke-width="1.800"/>
 <g class="fc">${[-6,-2,2,6].map((y,j)=>[-7,-3.500,0,3.500,7].map((x,i)=>x*x+y*y<78?`<rect x="${x-1.500}" y="${y-1.700}" width="3" height="3.400" rx=".5" fill="${['#fff','#ffe27a','#ff9ad5','#9fe8ff'][(i+j*3)%4]}"/>`:'').join('')).join('')}</g><path d="M-6-5Q-3-8 1-8" fill="none" stroke="#fff" stroke-width="1.600" stroke-linecap="round"/></g></svg>`;
function burst(x,y,big){const kind=Math.floor(R(0,4)),a=COL[Math.floor(R(0,6))],b=COL[Math.floor(R(0,6))],n=big?84:62,v=big?R(74,92):R(52,72);
 flashes.push({x,y,r:v*2.600,a:1,c:a});
 for(let i=0;i<n;i++){const an=i/n*Math.PI*2+R(-.05,.05);let s=v,cl=i%2?a:b,life=R(1.500,2.300),gr=22,w=2.300;
  if(kind===0)s=v*Math.sqrt(R(.05,1));else if(kind===1){s=v*(i%3?1:.5);cl=i%3?a:b}else if(kind===2){s=v*R(.35,.95);cl='#ffd36b';life=R(2.200,3.200);gr=30;w=1.900}else{s=v*(i%7<3?1:.62);cl=i%7<3?'#fff2c0':a}
  sparks.push({x,y,vx:Math.cos(an)*s*2.300,vy:Math.sin(an)*s*2.300,l:life,m:life,c:cl,g:gr,w,h:[]})}}
function fire(i,big){const s=SHOTS[i];rockets.push({x:s[0],y:s[1],tx:s[2]+R(-14,14),ty:s[3]+R(-10,12),t:0,d:R(.7,1),sx:s[0],sy:s[1],big})}
function step(now){
 if(!cv.isConnected){raf=0;return}
 raf=requestAnimationFrame(step);
 const dt=Math.min(.05,(now-last)/1000||.016);last=now;const t=(now-t0)/1000%LOOP,finale=t>=DROP;
 /* the ball */
 const p=finale?1:Math.min(1,t/DROP),y=B0+(B1-B0)*p,g=ball.querySelector('.bl');g.setAttribute('transform',`translate(${BX} ${y.toFixed(1)}) scale(${finale?(1.250+.12*Math.sin(now/90)).toFixed(3):1})`);
 ball.querySelector('.gl').setAttribute('opacity',(finale?.75:.24+.14*Math.sin(now/220)).toFixed(2));ball.querySelector('.fc').setAttribute('opacity',(.72+.28*Math.sin(now/130)).toFixed(2));
 if(finale&&!mid){mid=true;[0,1,2,3,5,7,8,10,12].forEach((i,k)=>setTimeout(()=>fire(i,true),k*170));for(let i=0;i<170;i++)paper.push({x:R(0,W),y:R(-260,-8),v:R(46,86),p:R(0,6),s:R(2.600,4.400),c:['#ffd23f','#ffe9a0','#ff7ab0','#7fdcff','#fff'][i%5]});
  if(!shown&&big&&!big.classList.contains('on')){shown=true;const m=typeof tr==='function'?tr('Happy New Year!'):'Happy New Year!',b=big;b.textContent=m;b.classList.add('on');setTimeout(()=>{if(b.textContent===m)b.classList.remove('on')},2700)}}
 if(!finale)mid=false;
 if(now>next){fire(Math.floor(R(0,SHOTS.length)),finale&&Math.random()<.5);if(Math.random()<.3)fire(Math.floor(R(8,SHOTS.length)));next=now+(finale?R(200,480):R(900,1900))}
 c.clearRect(0,0,W,H);c.globalCompositeOperation='lighter';
 /* each burst lights up the town for a moment, and the sea under it */
 flashes=flashes.filter(f=>(f.a-=dt*1.500)>0);
 for(const f of flashes){const q=c.createRadialGradient(f.x,f.y,0,f.x,f.y,f.r);q.addColorStop(0,f.c);q.addColorStop(1,'#0000');c.globalAlpha=f.a*.34;c.fillStyle=q;c.fillRect(f.x-f.r,f.y-f.r,f.r*2,f.r*2)}
 c.lineCap='round';
 rockets=rockets.filter(r=>{r.t+=dt/r.d;const e=1-(1-Math.min(1,r.t))**2,x=r.sx+(r.tx-r.sx)*e,y=r.sy+(r.ty-r.sy)*e;c.globalAlpha=.9;c.strokeStyle='#ffdf9a';c.lineWidth=2;c.beginPath();c.moveTo(x,y);c.lineTo(x-(r.tx-r.sx)*.07,y-(r.ty-r.sy)*.10);c.stroke();if(r.t>=1){burst(x,y,r.big);return false}return true});
 sparks=sparks.filter(s=>{s.l-=dt;if(s.l<=0)return false;s.h.push(s.x,s.y);if(s.h.length>20)s.h.splice(0,2);const k=Math.pow(.16,dt);s.vx*=k;s.vy=s.vy*k+s.g*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;const a=s.l/s.m;
  c.globalAlpha=Math.min(1,a*1.700)*(a<.4&&Math.random()<.35?.3:1);c.strokeStyle=s.c;c.lineWidth=s.w*(.6+a*.6);c.beginPath();c.moveTo(s.h[0],s.h[1]);c.lineTo(s.x,s.y);c.stroke();
  c.fillStyle='#fff';c.globalAlpha*=.8;c.fillRect(s.x-.8,s.y-.8,1.600,1.600);return true});
 /* party lights chase around each lot */
 const ph=Math.floor(now/(finale?110:260))%5;c.globalAlpha=.55;for(const [x,y,i] of DOTS)if(i===ph){c.fillStyle=BULB[i];c.beginPath();c.arc(x,y,4.200,0,7);c.fill()}
 c.globalCompositeOperation='source-over';
 paper=paper.filter(q=>{q.y+=q.v*dt;q.p+=dt*5;if(q.y>H+8)return false;if(q.y<0)return true;c.globalAlpha=.95;c.fillStyle=q.c;c.save();c.translate(q.x+Math.sin(q.p*.6)*7,q.y);c.rotate(q.p*.5);c.scale(1,Math.cos(q.p));c.fillRect(-q.s/2,-q.s*.8,q.s,q.s*1.600);c.restore();return true});
 c.globalAlpha=1}
function start(a,b,d){cancelAnimationFrame(raf);cv=a;ball=b;big=d;c=cv.getContext('2d');
 if(!t0){t0=performance.now()-(DROP-9)*1000;rockets=[];sparks=[];flashes=[];paper=[];next=0;mid=false}
 if(matchMedia('(prefers-reduced-motion:reduce)').matches){for(let i=0;i<4;i++){const s=SHOTS[i];burst(s[2],s[3],true)}c.globalCompositeOperation='lighter';for(const s of sparks){c.strokeStyle=s.c;c.lineWidth=1.800;c.beginPath();c.moveTo(s.x+s.vx*.2,s.y+s.vy*.2);c.lineTo(s.x+s.vx*.42,s.y+s.vy*.42);c.stroke()}sparks=[];return}
 last=performance.now();raf=requestAnimationFrame(step)}
return{on,layer,start,at:s=>{t0=performance.now()-s*1000;mid=false}}})();
