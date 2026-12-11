{
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Cielo ---------- */
const sk=document.getElementById('sk'),sx=sk.getContext('2d');
let W=0,H=0,stars=[],shoots=[];
const resize=()=>{const d=devicePixelRatio||1;W=sk.clientWidth;H=sk.clientHeight;sk.width=W*d;sk.height=H*d;sx.setTransform(d,0,0,d,0,0);
  stars=Array.from({length:Math.round(W*H/2600)},()=>({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.4+.3,p:Math.random()*6.28,s:Math.random()*.03+.01}))};
const skyRO=new ResizeObserver(resize);skyRO.observe(sk);
sk.addEventListener('pointerdown',e=>{const b=sk.getBoundingClientRect();const x=e.clientX-b.left,y=e.clientY-b.top;
  for(let i=0;i<3;i++)shoots.push({x,y,vx:(Math.random()*4+3)*(Math.random()<.5?-1:1),vy:Math.random()*2+1.5,life:60});
  burst(e.clientX,e.clientY,14,['#ffd66b','#fff','#ff9db0'])});
const drawSky=()=>{sx.clearRect(0,0,W,H);
  for(const s of stars){s.p+=s.s;const a=.45+.55*Math.sin(s.p);sx.globalAlpha=a;sx.fillStyle='#fff';sx.beginPath();sx.arc(s.x,s.y,s.r,0,6.28);sx.fill()}
  sx.globalAlpha=1;
  shoots=shoots.filter(t=>t.life>0);
  for(const t of shoots){const g=sx.createLinearGradient(t.x,t.y,t.x-t.vx*10,t.y-t.vy*10);g.addColorStop(0,'#ffd66b');g.addColorStop(1,'#ffd66b00');
    sx.strokeStyle=g;sx.lineWidth=2;sx.beginPath();sx.moveTo(t.x,t.y);sx.lineTo(t.x-t.vx*10,t.y-t.vy*10);sx.stroke();t.x+=t.vx;t.y+=t.vy;t.life--}
  if(!reduce&&Math.random()<.006)shoots.push({x:Math.random()*W,y:Math.random()*H*.4,vx:5,vy:2.2,life:70});
  requestAnimationFrame(drawSky)};
requestAnimationFrame(drawSky);

/* ---------- Confeti de fresas y estrellas ---------- */
const cf=document.getElementById('conf'),cx=cf.getContext('2d');let parts=[],running=false;
const fitC=()=>{const d=devicePixelRatio||1;cf.width=innerWidth*d;cf.height=innerHeight*d;cx.setTransform(d,0,0,d,0,0)};fitC();addEventListener('resize',fitC);
function burst(x,y,n,cols){if(reduce)return;for(let i=0;i<n;i++){const a=Math.random()*6.28,v=Math.random()*6+2;
  parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-3,c:cols[i%cols.length],r:Math.random()*4+2,life:70,k:Math.random()<.4?'s':'c'})}
  if(!running){running=true;requestAnimationFrame(tick)}}
function tick(){cx.clearRect(0,0,innerWidth,innerHeight);parts=parts.filter(p=>p.life>0);
  for(const p of parts){p.vy+=.18;p.x+=p.vx;p.y+=p.vy;p.life--;cx.globalAlpha=Math.min(1,p.life/30);cx.fillStyle=p.c;cx.beginPath();
    if(p.k==='s'){for(let j=0;j<10;j++){const rr=j%2?p.r:p.r*2.2,an=j*Math.PI/5-Math.PI/2;cx.lineTo(p.x+Math.cos(an)*rr,p.y+Math.sin(an)*rr)}}
    else cx.ellipse(p.x,p.y,p.r,p.r*1.3,0,0,6.28);cx.fill()}
  cx.globalAlpha=1;if(parts.length)requestAnimationFrame(tick);else running=false}
const party=()=>{for(let i=0;i<6;i++)setTimeout(()=>burst(Math.random()*innerWidth,innerHeight*.35,30,['#ff3d5a','#ffd66b','#4fcf7a','#fff','#ff9db0']),i*180)};

/* ---------- Pastel ---------- */
const svg=document.getElementById('cakeSvg');
let berries='';for(let i=0;i<9;i++)berries+=`<use href="#berry" x="${58+i*36}" y="112" width="30" height="34"/>`;
let front='';for(let i=0;i<7;i++)front+=`<use href="#berry" x="${62+i*48}" y="226" width="26" height="30"/>`;
let candles='';const N=19;
for(let i=0;i<N;i++){const row=i<10?0:1,idx=row?i-10:i,cnt=row?9:10,span=row?260:300,x=220-span/2+idx*(span/(cnt-1)),y=row?96:82;
  const col=['#ff9db0','#fff','#ffd66b'][i%3];
  candles+=`<g><rect x="${x-4}" y="${y-34}" width="8" height="36" rx="3" fill="${col}"/><rect x="${x-4}" y="${y-28}" width="8" height="4" fill="#ff3d5a" opacity=".6"/><rect x="${x-4}" y="${y-16}" width="8" height="4" fill="#ff3d5a" opacity=".6"/>
  <path class="flame" data-i="${i}" d="M${x} ${y-56}c6 8 8 13 0 19c-8-6-6-11 0-19z" fill="#ffd66b" stroke="#ff9d3d" stroke-width="1.5"/></g>`}
svg.innerHTML=`<ellipse cx="220" cy="318" rx="200" ry="18" fill="#00000055"/>
<ellipse cx="220" cy="300" rx="196" ry="22" fill="#e9dff0"/>
<path d="M50 150h340v140c0 14-76 24-170 24S50 304 50 290z" fill="#ffb3c1"/>
<path d="M50 150h340v50c-30 16-50-6-80 8s-50-8-80 6-50-8-80 4-50-6-100-2z" fill="#fff4f6"/>
<rect x="50" y="214" width="340" height="14" fill="#ff3d5a" opacity=".85"/>
<ellipse cx="220" cy="150" rx="170" ry="34" fill="#fff4f6"/>${berries}${front}${candles}
<text x="220" y="282" text-anchor="middle" font-family="Fraunces,serif" font-style="italic" font-weight="700" font-size="30" fill="#b3132f">Ney · 19</text>`;
let lit=N;const count=document.getElementById('count'),wish=document.getElementById('wish');
const upd=()=>{count.textContent=lit?`${lit} ${lit===1?'vela encendida':'velas encendidas'}`:'¡Deseo concedido! ✦';
  if(!lit&&!wish.classList.contains('show')){wish.classList.add('show');party()}};
svg.addEventListener('click',e=>{const f=e.target.closest('.flame');if(!f||f.classList.contains('out'))return;f.classList.add('out');lit--;
  const b=f.getBoundingClientRect();burst(b.left+b.width/2,b.top,8,['#ffd66b','#fff']);upd()});
document.getElementById('blow').addEventListener('click',()=>{svg.querySelectorAll('.flame:not(.out)').forEach((f,i)=>setTimeout(()=>f.classList.add('out'),i*60));lit=0;setTimeout(upd,N*60)});

/* ---------- Dojang ---------- */
const arena=document.getElementById('arena'),over=document.getElementById('over'),ptsEl=document.getElementById('pts'),timeEl=document.getElementById('time'),belt=document.getElementById('belt'),beltName=document.getElementById('beltName');
const belts=[['Blanco','#fff'],['Amarillo','#ffd23f'],['Verde','#3fbf5f'],['Azul','#2f7de1'],['Rojo','#e0233f'],['Negro','#111']];
const shouts=['¡Kihap!','¡Ap chagui!','¡Dollyo!','¡Yop chagui!','¡Bien!'];
let pts=0,left=30,live=false,drops=[],timer,spawnT,last=0;
const setBelt=()=>{const b=belts[Math.min(5,Math.floor(pts/8))];belt.style.background=b[1];
  if(beltName.textContent!==b[0]){beltName.textContent=b[0];const r=belt.getBoundingClientRect();burst(r.left+29,r.top,16,[b[1],'#ffd66b'])}};
function spawn(){if(!live)return;const el=document.createElement('div');el.className='drop';const isB=Math.random()<.5;
  el.innerHTML=`<svg><use href="#${isB?'berry':'star'}"/></svg>`;const d={el,x:30+Math.random()*(arena.clientWidth-60),y:-20,v:1.2+Math.random()*1.2+pts*.04,rot:Math.random()*360};
  el.addEventListener('pointerdown',ev=>{ev.preventDefault();if(!live)return;hit(d)});arena.appendChild(el);drops.push(d);
  spawnT=setTimeout(spawn,Math.max(320,820-pts*14))}
function hit(d){pts++;ptsEl.textContent=pts;const p=document.createElement('div');p.className='pow';p.textContent=shouts[Math.floor(Math.random()*shouts.length)];
  p.style.left=d.x+'px';p.style.top=d.y+'px';arena.appendChild(p);setTimeout(()=>p.remove(),700);
  const r=d.el.getBoundingClientRect();burst(r.left+26,r.top+26,10,['#ff3d5a','#ffd66b','#4fcf7a']);d.el.remove();drops=drops.filter(o=>o!==d);setBelt()}
function loop(t){if(!live)return;const dt=last?Math.min(3,(t-last)/16.7):1;last=t;const floor=arena.clientHeight-40;
  for(const d of drops){d.y+=d.v*dt;d.rot+=dt*2;d.el.style.left=d.x+'px';d.el.style.top=d.y+'px';d.el.style.transform=`rotate(${d.rot}deg)`;if(d.y>floor){d.el.remove();d.gone=1}}
  drops=drops.filter(d=>!d.gone);requestAnimationFrame(loop)}
function end(){live=false;clearTimeout(spawnT);clearInterval(timer);drops.forEach(d=>d.el.remove());drops=[];
  const b=belts[Math.min(5,Math.floor(pts/8))][0],black=pts>=40;
  over.innerHTML=black?`<h3>¡Cinturón negro, Mi Ney!</h3><p>${pts} patadas perfectas. ¡Eres increible, como siempre te lo digo jeje!. Feliz cumpleaños número 19.</p><button id="start">Otra ronda</button>`
    :`<h3>¡Cinturón ${b.toLowerCase()}!</h3><p>Hiciste ${pts} puntos. Te faltan ${40-pts} para el negro. ¿Otra ronda?</p><button id="start">Otra ronda</button>`;
  over.style.display='grid';document.getElementById('start').addEventListener('click',start);if(black)party()}
function start(){pts=0;left=30;ptsEl.textContent=0;timeEl.textContent=30;setBelt();over.style.display='none';live=true;last=0;
  spawn();requestAnimationFrame(loop);timer=setInterval(()=>{left--;timeEl.textContent=left;if(left<=0)end()},1000)}
document.getElementById('start').addEventListener('click',start);


/* ---------- Bono ---------- */
const flip=document.getElementById('flip'),[fFront,fBack]=flip.querySelectorAll('.face');
const foods=['🍓','🍕','🍣','🍔','🌮','🍝','🍰','🍦','🍩','🥟','🍟','🧁'];
const turn=()=>{const on=flip.classList.toggle('on');
  flip.setAttribute('aria-pressed',on);fFront.setAttribute('aria-hidden',on);fBack.setAttribute('aria-hidden',!on);
  flip.classList.remove('go');void flip.offsetWidth;flip.classList.add('go');
  if(!on||reduce)return;
  setTimeout(()=>{const b=flip.getBoundingClientRect(),x=b.left+b.width/2,y=b.top+b.height/2;
    burst(x,y,28,['#ff3d5a','#ffd66b','#4fcf7a','#fff','#ff9db0']);
    for(let i=0;i<14;i++){const e=document.createElement('span'),a=Math.random()*6.28,d=130+Math.random()*120;
      e.className='yum';e.textContent=foods[i%foods.length];
      e.style.cssText=`left:${x}px;top:${y}px;--dx:${Math.cos(a)*d}px;--dy:${Math.sin(a)*d-70}px;--r:${Math.random()*80-40}deg;animation-delay:${i*30}ms`;
      document.body.appendChild(e);setTimeout(()=>e.remove(),1900)}},480)};
flip.addEventListener('click',turn);
flip.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();turn()}});
}
