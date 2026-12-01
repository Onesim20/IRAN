const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
addEventListener('load',()=>setTimeout(()=>{$('#loader').classList.add('off');document.body.classList.add('ready')},900));

// буквы заголовка
const h=$('h1');h.innerHTML=[...h.textContent].map((c,i)=>`<span style="--i:${i}">${c===' '?'\u00a0':c}</span>`).join('');
const mq=$('.mq div');mq.innerHTML+=mq.innerHTML;

// прогресс и параллакс
const bar=$('#bar'),px=$$('[data-p]');
function tick(){
  const m=document.documentElement.scrollHeight-innerHeight;
  bar.style.width=scrollY/m*100+'%';
  px.forEach(e=>{const r=e.parentElement.getBoundingClientRect();e.style.transform=`translateY(${(r.top+r.height/2-innerHeight/2)*-e.dataset.p}px)`});
}
addEventListener('scroll',tick,{passive:true});tick();

// появление и счётчики
function count(el){
  const b=$('b',el),n=+b.dataset.n,t=performance.now();
  (function f(now){const k=Math.min((now-t)/2200,1),e=1-Math.pow(1-k,3);
    b.textContent=(n*e).toLocaleString('ru',{maximumFractionDigits:1});k<1&&requestAnimationFrame(f)})(t);
}
const io=new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting)return;
  e.target.classList.add('in');io.unobserve(e.target);
  if($('b[data-n]',e.target))count(e.target);
}),{threshold:.2});
$$('.rv').forEach(e=>io.observe(e));

// свет за курсором и 3D-наклон картинок
const g=$('#glow');
addEventListener('pointermove',e=>{g.style.left=e.clientX+'px';g.style.top=e.clientY+'px'});
$$('.im').forEach(el=>{
  el.addEventListener('pointermove',e=>{
    const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    el.style.transform=`perspective(900px) rotateY(${x*9}deg) rotateX(${-y*9}deg)`;
  });
  el.addEventListener('pointerleave',()=>el.style.transform='');
});

// искры
const cv=$('#fx'),c=cv.getContext('2d'),col=['255,59,31','255,194,51','193,18,31','255,140,30'];
let W,H,P=[];
const rs=()=>{W=cv.width=innerWidth;H=cv.height=innerHeight};rs();addEventListener('resize',rs);
const spark=(x,y,b)=>({x,y,r:Math.random()*2.4+.6,vx:b?(Math.random()-.5)*10:(Math.random()-.5)*.6,vy:b?(Math.random()-.65)*9:-(Math.random()*1.4+.4),l:1,d:Math.random()*.004+.002+(b?.012:0),c:col[Math.random()*4|0]});
for(let i=0;i<70;i++)P.push(spark(Math.random()*W,Math.random()*H));
(function loop(){
  c.clearRect(0,0,W,H);
  if(P.length<90&&Math.random()<.3)P.push(spark(Math.random()*W,H+10));
  P=P.filter(p=>p.l>0&&p.y>-20);
  for(const p of P){
    p.x+=p.vx+Math.sin(p.y/40)*.3;p.y+=p.vy;p.l-=p.d;
    c.fillStyle=`rgba(${p.c},${Math.max(p.l,0)})`;c.shadowBlur=12;c.shadowColor=`rgb(${p.c})`;
    c.beginPath();c.arc(p.x,p.y,p.r,0,7);c.fill();
  }
  requestAnimationFrame(loop);
})();
addEventListener('pointerdown',e=>{for(let i=0;i<14;i++)P.push(spark(e.clientX,e.clientY,1))});

// кнопка огня
$('#fire-btn').onclick=e=>{
  const r=e.target.getBoundingClientRect();
  for(let i=0;i<140;i++)P.push(spark(r.left+r.width/2,r.top,1));
  document.body.classList.add('flash');e.target.textContent='Огонь горит';
  setTimeout(()=>{document.body.classList.remove('flash');e.target.textContent='Зажечь огонь'},2200);
};

// всплывающие окна: картинки и события
const M=$('#modal'),MC=$('#mc');
const open=html=>{MC.innerHTML=html;M.classList.add('on')},close=()=>M.classList.remove('on');
M.onclick=e=>{if(e.target===M||e.target.classList.contains('x'))close()};
addEventListener('keydown',e=>e.key==='Escape'&&close());
$$('.im,.ring,.pers>img').forEach(el=>el.addEventListener('click',()=>{
  const i=el.tagName==='IMG'?el:$('img',el);
  open(`<img src="${i.getAttribute('src')}" alt="${i.alt}"><p class="cap">${i.alt}</p>`);
}));
$$('.ev').forEach(b=>b.onclick=()=>open(`<h3>${$('time',b).textContent}</h3><em>${$('em',b).textContent}</em><p>${b.dataset.t}</p>`));