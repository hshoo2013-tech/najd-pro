// نفس فكرة الرئيسية، والفيديو مكان الكرة
{const c=$('sky');animate(c,t=>{const[x,w,h]=fit(c),o=c.getBoundingClientRect(),f=document.querySelector('.phone').getBoundingClientRect();threads(x,{w,cx:f.left+f.width/2-o.left,cy:f.top+f.height/2-o.top,mess:Math.min(h*.42,300),out:f.height*.8,alpha:w<900?.55:.42,t})})}
// من وين جاب الجملة
{const why=$('why'),M=[...document.querySelectorAll('.letter button')],pick=b=>{M.forEach(m=>m.setAttribute('aria-pressed',m===b));why.textContent=b.dataset.w};M.forEach(b=>b.onclick=()=>pick(b));pick(M[0])}
// الخيوط: كل خيط شركة، والرمادي شركة خرجت من الطريق
animate($('wire'),t=>{
  const c=$('wire'),[x]=fit(c),o=c.getBoundingClientRect(),P=[...document.querySelectorAll('.flow li')].map(li=>{const b=li.querySelector('i').getBoundingClientRect();return{x:b.left+b.width/2-o.left,y:b.top+b.height/2-o.top,n:+li.dataset.n}});
  const tall=Math.abs(P[1].x-P[0].x)<5;
  for(let i=0;i<4;i++){const A=P[i],B=P[i+1];
    for(let j=0;j<A.n;j++){const out=j>=B.n,k=out?j-B.n:j,m=out?A.n-B.n:B.n,s=calm.matches?0:Math.sin(t/1500+j*.9+i)*4,off=(k-(m-1)/2)*Math.min(12,60/m)+s;let p;
      if(out)p=tall?[A.x,A.y,A.x,A.y+40,A.x-30-k*22,A.y+30,A.x-60-k*24+s,A.y+62+(k%3)*7]:[A.x,A.y,A.x-60-k*7,A.y+10,A.x-70-k*9+s,A.y+40,A.x-66-k*11+s,A.y+92+(k%4)*11];
      else p=tall?[A.x,A.y,A.x+off,A.y+(B.y-A.y)*.4,B.x+off,A.y+(B.y-A.y)*.6,B.x,B.y]:[A.x,A.y,A.x+(B.x-A.x)*.4,A.y+off*1.7,A.x+(B.x-A.x)*.6,B.y+off*1.7,B.x,B.y];
      if(out){const g=x.createLinearGradient(p[0],p[1],p[6],p[7]);g.addColorStop(0,'#9cc3be');g.addColorStop(1,'#9cc3be00');x.strokeStyle=g}else x.strokeStyle='#36e2c69e';
      x.lineWidth=1.8;x.beginPath();x.moveTo(p[0],p[1]);x.bezierCurveTo(...p.slice(2));x.stroke()}}
});
