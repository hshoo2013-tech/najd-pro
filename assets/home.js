// الواجهة: الكرة ترتب الخيوط
{
  const c=$('wire'),IN=['فاتورة ضايعة','47 رسالة','ملف إكسل قديم','طلب إجازة','سيرة ذاتية'],OUT=['مسجلة','انرد عليها','مرتب','تنتظر موافقتك','مفروزة'];
  const tags=[...IN,...OUT].map((t,i)=>{const e=document.createElement('span');e.className='tag'+(i===8?' g':i>4?' o':'');e.textContent=t;$('tags').append(e);return e});
  const P=Array.from({length:620},(_,i)=>{const y=1-2*(i+.5)/620,a=i*2.39996,r=Math.sqrt(1-y*y);return[Math.cos(a)*r,y,Math.sin(a)*r]});
  animate(c,t=>{
    const[x,w,h]=fit(c);if(!w)return;const s=calm.matches?4:t/1000,small=w<820,R=Math.min(w*.17,h*.19,175),cx=w/2,cy=Math.min(h*(small?.28:.36),small?230:330),out=Math.min(h*.5,cy*1.75);
    const g=x.createRadialGradient(cx,cy,0,cx,cy,R*3.4);g.addColorStop(0,'rgba(54,226,198,.34)');g.addColorStop(.35,'rgba(20,120,120,.14)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,w,h);
    threads(x,{w,cx,cy,mess:out*.54,out,t});
    const q=x.createRadialGradient(cx,cy,R*.2,cx,cy,R);q.addColorStop(0,'rgba(3,40,42,.97)');q.addColorStop(1,'rgba(2,14,18,.9)');x.fillStyle=q;x.beginPath();x.arc(cx,cy,R,0,7);x.fill();
    const C=Math.cos(s*.35),S=Math.sin(s*.35);for(const[a,b,d]of P){const X=a*C-d*S,f=(a*S+d*C+1)/2,m=R*(1+.035*Math.sin(b*7+s*2));x.fillStyle=`rgba(${f>.5?'190,255,242':'54,226,198'},${.12+f*.85})`;x.beginPath();x.arc(cx+X*m,cy+b*m,.6+f*1.5,0,7);x.fill()}
    tags.forEach((e,i)=>{const o=i>4,j=i%5;e.hidden=small&&(j===2||j===4);if(e.hidden)return;
      const px=o?w*(small?.19:.13+(j%2)*.075):w*(small?.82:.8+(j%2)*.09)+Math.sin(s*.5+j*2)*10,py=cy+(j-2)*out*(small?.17:.2)+(o?0:Math.sin(s*.7+j*1.7)*12);e.style.right=w-px+'px';e.style.top=py+'px'});
  });
}
// تبويب الأقسام
{
  const T=[...document.querySelectorAll('[role=tab]')],pick=(t,f)=>{T.forEach(b=>{const o=b===t;b.setAttribute('aria-selected',o);b.tabIndex=o?0:-1;$(b.getAttribute('aria-controls')).hidden=!o});if(f)t.focus()};
  T.forEach((b,i)=>{b.onclick=()=>pick(b);b.onkeydown=e=>{const n={ArrowDown:i+1,ArrowUp:i-1,ArrowLeft:i+1,ArrowRight:i-1,Home:0,End:T.length-1}[e.key];if(n===undefined)return;e.preventDefault();pick(T[(n+T.length)%T.length],true)}});
  pick(T[0]);
}
// الحاسبة
const num=n=>Math.round(n).toLocaleString('en-US');
const word=(n,[one,two,few,many])=>{n=Math.round(n);const m=n%100;return n===1?one:n===2?two:num(n)+' '+(m>2&&m<11?few:many)};
const EMP=['موظف واحد','موظفين','موظفين','موظف'],HRS=['ساعة وحدة','ساعتين','ساعات','ساعة'];
{
  const MONTH=48*52/12; // 208 ساعات عمل بالشهر
  let line='',goal=[.5,20],now=[.5,20];
  const calc=()=>{
    const[p,h,s,k]=['people','hours','salary','share'].map(i=>+$(i).value),all=p*h*52/12,cost=all*s/MONTH,back=all*k/100,m=Math.round(back)%100;
    $('peopleV').textContent=word(p,EMP);$('hoursV').textContent=word(h,HRS);$('salaryV').textContent=num(s)+' ريال';$('shareV').textContent=k+'%';
    $('backH').textContent=num(back);$('backU').textContent=m>2&&m<11?'ساعات':'ساعة';$('backC').textContent=num(cost*k/100);
    $('work').textContent=`الشغل المتكرر ياخذ منكم ${word(all,HRS)} بالشهر، تكلفتها ${num(cost)} ريال، ونسبة ${k}% منها هي الرقم فوق. حسبنا ساعة الموظف على ${MONTH} ساعات عمل بالشهر. هذا تقدير من أرقامكم، ومو وعد منا، وما يشمل تكلفة الأتمتة.`;
    goal=[k/100,Math.round(14+42*Math.min(1,Math.sqrt(all/2500)))];
    line=`${word(p,EMP)}، ${word(h,HRS)} بالأسبوع لكل واحد، والتوفير المتوقع ${word(back,HRS)} و${num(cost*k/100)} ريال بالشهر`;
  };
  ['people','hours','salary','share'].forEach(i=>$(i).oninput=calc);calc();
  // خيوط الحاسبة: عددها من ساعاتكم، والمرتب منها هو نسبة الأتمتة
  const c=$('knots');animate(c,t=>{
    const[x,w,h]=fit(c),s=calm.matches?4:t/1000;now=now.map((v,i)=>calm.matches?goal[i]:v+(goal[i]-v)*.08);const n=Math.round(now[1]),tidy=now[0]*n;
    for(let i=0;i<n;i++){const[a,b,d]=SEED[i],ok=Math.max(0,Math.min(1,tidy-i)),y0=h*.08+h*.84*(i+.5)/Math.max(1,now[0]*n);
      x.lineWidth=1+d;x.strokeStyle=ok>.5?'rgba(54,226,198,.8)':'rgba(176,200,202,.38)';x.beginPath();
      for(let k=0;k<=60;k++){const u=k/60,q=Math.max(0,Math.min(1,(u-.3)/.3)),e=q*q*(3-2*q)*ok,m=h/2+(Math.sin(u*(9+a*9)+s*(.4+b*.5)+i)*.6+Math.sin(u*21+s*d+i*2)*.4)*h*.44;x[k?'lineTo':'moveTo'](w-w*u,m+(y0-m)*e)}x.stroke()}
  });
  $('useCalc').onclick=()=>{$('calcField').value=line;$('calcText').textContent='أرقامكم مع الطلب: '+line;$('calcNote').hidden=false};
  $('dropCalc').onclick=()=>{$('calcField').value='';$('calcNote').hidden=true;$('msg').focus()};
}
// الخطوات: نفس الخيوط، تهدا خطوة بعد خطوة
{const c=$('steps');animate(c,t=>{const[x,w,h]=fit(c),s=calm.matches?4:t/1000;
  for(let i=0;i<9;i++){const[a,b,d]=SEED[i];x.lineWidth=1.6;x.strokeStyle=i===4?'rgba(240,201,135,.95)':'rgba(54,226,198,.6)';x.beginPath();
    for(let k=0;k<=90;k++){const u=k/90,m=Math.pow(1-Math.min(1,u*1.15),1.5);x[k?'lineTo':'moveTo'](w-w*u,h/2+(i-4)*5+(Math.sin(u*(16+a*14)+s*(.5+b)+i)*.6+Math.sin(u*38+s*d+i)*.4)*h*.46*m)}x.stroke()}})}
// طلب الجلسة
{
  const f=$('f'),say=$('formMsg'),send=$('send');let busy=false;f.noValidate=true;
  const latin=s=>s.replace(/[٠-٩]/g,d=>d.charCodeAt(0)-1632).replace(/[۰-۹]/g,d=>d.charCodeAt(0)-1776);
  const wrong=(e,t)=>{e.setAttribute('aria-invalid',true);say.textContent=t;e.focus()};
  f.oninput=e=>{if(e.target.getAttribute('aria-invalid')){e.target.removeAttribute('aria-invalid');say.textContent=''}};
  f.onsubmit=async e=>{
    e.preventDefault();if(busy)return;say.textContent='';$('wa').hidden=true;
    const d=new FormData(f),v=k=>String(d.get(k)||'').trim(),phone=latin(v('phone')).replace(/[^\d+]/g,''),n=phone.replace(/\D/g,'').length;
    if(!v('name'))return wrong($('nm'),'اكتب اسمك عشان نعرف مين نكلم.');
    if(n<9||n>15)return wrong($('ph'),'تأكد من رقم الجوال، مثال: 0512345678.');
    const o={via:'js',website:v('website'),name:v('name'),phone,company:v('company'),department:d.getAll('department').join('، '),message:v('message'),calc:v('calc')};
    busy=send.disabled=true;send.textContent='نرسل طلبك...';
    try{
      const r=await fetch(f.getAttribute('action'),{method:'POST',headers:{'content-type':'application/x-www-form-urlencoded'},body:new URLSearchParams(o),signal:AbortSignal.timeout(15000)});
      if(!r.ok)throw r.status;
      f.hidden=true;$('done').hidden=false;$('done').focus();
    }catch{
      say.textContent='ما وصلنا الطلب. بياناتك باقية هنا: جرّب مرة ثانية، أو أرسله على واتساب.';
      $('wa').href='https://wa.me/966500110891?text='+encodeURIComponent(['السلام عليكم، أبي أحجز جلسة مع نجد برو.','الاسم: '+o.name,'الجوال: '+phone,o.company&&'الشركة: '+o.company,o.department&&'القسم: '+o.department,o.message&&'الشغل المتكرر: '+o.message,o.calc&&'الحسبة: '+o.calc].filter(Boolean).join('\n'));
      $('wa').hidden=false;
    }
    busy=send.disabled=false;send.textContent='أرسل الطلب';
  };
}
