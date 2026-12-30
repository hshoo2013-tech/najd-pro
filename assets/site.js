// مشترك بين الصفحات: القائمة والفيديو ولوحة الرسم
const $=i=>document.getElementById(i),calm=matchMedia('(prefers-reduced-motion:reduce)');
{
  const h=$('hdr'),b=$('menuBtn'),set=o=>{h.classList.toggle('open',o);b.setAttribute('aria-expanded',o)};
  b.onclick=()=>set(!h.classList.contains('open'));
  $('nav').onclick=()=>set(false);
  addEventListener('keydown',e=>{if(e.key==='Escape'&&h.classList.contains('open')){set(false);b.focus()}});
  const film=$('film'),play=$('play');
  if(film){film.controls=false;play.hidden=false;
    play.onclick=()=>{film.controls=true;play.hidden=true;film.focus();film.play().catch(()=>{})};
    film.onended=()=>{play.hidden=false;film.controls=false}}
}
// يجهز اللوحة على مقاس الشاشة ويرجع [القلم، العرض، الطول]
function fit(c){const r=Math.min(2,devicePixelRatio||1),w=c.clientWidth,h=c.clientHeight,W=Math.round(w*r),H=Math.round(h*r);if(c.width!==W||c.height!==H){c.width=W;c.height=H}const x=c.getContext('2d');x.setTransform(r,0,0,r,0,0);x.clearRect(0,0,w,h);x.lineCap='round';return[x,w,h]}
// يرسم ما دامت اللوحة ظاهرة، ومرة وحدة إذا الحركة مقفلة
function animate(c,draw){
  let on=false,id=0;const loop=t=>{draw(t);id=on&&!calm.matches?requestAnimationFrame(loop):0};
  new IntersectionObserver(e=>{on=e.at(-1).isIntersecting;if(on&&!id)id=requestAnimationFrame(loop)}).observe(c);
  new ResizeObserver(()=>draw(performance.now())).observe(c);document.fonts?.ready.then(()=>draw(performance.now()));
}
// الفكرة كلها هنا: خيوط تدخل ملخبطة من اليمين، وتطلع مرتبة من اليسار
const SEED=Array.from({length:60},(_,i)=>[12.9,78.2,39.4].map((k,j)=>Math.abs(Math.sin(i*k)*(43758+j*911)%1)));
function threads(x,{w,cx,cy,mess,out,n=54,alpha=1,t}){
  const s=calm.matches?4:t/1000,step=w<700?22:46;x.globalCompositeOperation='lighter';
  for(let i=0;i<n;i++){const[a,b,d]=SEED[i],gold=i%11===5,col=gold?'240,201,135':i%3?'54,226,198':'150,220,235';
    const fy=u=>cy+(Math.sin(u*9*(1+a*.6)+s*(.5+b*.5)+i)*.6+Math.sin(u*17+s*.8*d+i*2.1)*.4)*mess*Math.pow(1-u,.8),fx=u=>w+30-(w+30-cx)*u+Math.sin(u*13+i+s*.4)*50*(1-u);
    x.lineWidth=.7+d*.9;x.strokeStyle=`rgba(${col},${.34*alpha})`;x.beginPath();for(let k=0;k<=step;k++){const u=k/step;x[k?'lineTo':'moveTo'](fx(u),fy(u))}x.stroke();
    const ty=(i-(n-1)/2)*(out/n),ey=u=>{const q=Math.min(1,u*2.1);return cy+ty*q*q*(3-2*q)},ex=u=>cx-(cx+20)*u;
    x.strokeStyle=`rgba(${col},${(gold?.85:.42)*alpha})`;x.beginPath();for(let k=0;k<=24;k++){const u=k/24;x[k?'lineTo':'moveTo'](ex(u),ey(u))}x.stroke();
    const p=(s*.16+a+i*.13)%2;x.fillStyle=gold?'#ffe2ac':'#d6fff6';x.globalAlpha=alpha;x.beginPath();p<1?x.arc(fx(p),fy(p),2.1,0,7):x.arc(ex(p-1),ey(p-1),2.3,0,7);x.fill();x.globalAlpha=1}
  x.globalCompositeOperation='source-over';
}
