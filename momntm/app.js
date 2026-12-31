(()=>{
const $=i=>document.getElementById(i),S=window.SHOP,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const money=n=>'$'+n;
let bag=[];try{bag=JSON.parse(localStorage.getItem('ktm-bag'))||[]}catch(e){}
const radio=(name,opts,sel)=>opts.map(([v,t])=>`<label><input type="radio" name="${name}" value="${v}"${v===sel?' checked':''}><span>${t}</span></label>`).join('');
const fill=(el,h)=>{const l=el.querySelector('legend');el.innerHTML='';el.append(l);el.insertAdjacentHTML('beforeend',h)};

/* hero flavor picker */
const G={strawberry:'#C8232C',mango:'#F2A01E',elderberry:'#4E1236',honey:'linear-gradient(115deg,#4E1236 52%,#E0930F 52%)',original:'#E3CDA4',powerhouse:'#8E2E18'};
let f=0,size='16oz',sweet='agave',busy=0;
fill($('dots'),S.moss.map((m,i)=>`<label title="${m.n}"><input type="radio" name="flavor" value="${i}" aria-label="${m.n}"${i?'':' checked'}><span style="--g:${G[m.k]}"></span></label>`).join(''));
S.moss.forEach(m=>{new Image().src=`images/jar-${m.k}.webp`});
function opts(){const m=S.moss[f],v=m.v[size];
  $('fn').textContent=m.n;$('mp').textContent=money(v.p);
  fill($('msize'),radio('msz',Object.keys(m.v).map(k=>[k,k]),size));
  const two='agave' in v;if(!two)sweet='none';
  $('msweet').hidden=!two;$('msweet').style.display=two?'':'none';
  fill($('msweet'),two?radio('msw',[['agave','With agave'],['none','No sweetener']],sweet):'');}
function swap(n){if(n===f)return;const dir=n>f?1:-1;f=n;const m=S.moss[n];if('agave' in m.v[size])sweet='agave';opts();
  const J=$('jar'),old=[...J.children],im=new Image();im.src=`images/jar-${m.k}.webp`;im.alt=`Jar of momntm. ${m.n} sea moss`;
  const top=$('top'),w=$('wash');
  if(calm){old.forEach(o=>o.remove());J.append(im);top.style.setProperty('--flavor',m.c);return}
  const id=++busy,b=J.getBoundingClientRect(),t=top.getBoundingClientRect(),x=b.left-t.left+b.width/2,y=b.top-t.top+b.height*.6;
  w.style.background=m.c;
  w.animate([{clipPath:`circle(0px at ${x}px ${y}px)`},{clipPath:`circle(${Math.hypot(t.width,t.height)}px at ${x}px ${y}px)`}],{duration:620,easing:'cubic-bezier(.3,.1,.2,1)'}).onfinish=()=>{if(id===busy){top.style.setProperty('--flavor',m.c)}};
  J.append(im);
  old.forEach(o=>o.animate([{transform:'none',opacity:1},{transform:`translateY(135%) rotate(${dir*16}deg)`,opacity:1}],{duration:330,easing:'cubic-bezier(.6,0,.9,.5)',fill:'forwards'}).onfinish=()=>o.remove());
  im.animate([{transform:`translateY(-170%) rotate(${dir*-14}deg)`},{transform:'translateY(0) rotate(0) scale(1.05,.94)',offset:.62},{transform:'translateY(-3%) scale(.98,1.02)',offset:.8},{transform:'none'}],{duration:640,delay:90,easing:'cubic-bezier(.3,.6,.3,1)',fill:'backwards'});
  document.querySelector('.m1').animate([{transform:'none'},{transform:'translateX(-1.6%)',offset:.62},{transform:'none'}],{duration:760});
  document.querySelector('.m2').animate([{transform:'none'},{transform:'translateX(.9%)',offset:.62},{transform:'none'}],{duration:760});}
$('mf').addEventListener('change',e=>{const t=e.target;if(t.name==='flavor')swap(+t.value);
  if(t.name==='msz'){size=t.value;opts();$('msize').querySelector(':checked').focus()}if(t.name==='msw')sweet=t.value});
$('mf').onsubmit=e=>{e.preventDefault();const m=S.moss[f],v=m.v[size];
  add({id:v[sweet]||v.none,n:m.n+' sea moss',o:size+('agave' in v?(sweet==='agave'?', with agave':', no sweetener'):''),p:v.p,i:`jar-${m.k}.webp`})};
opts();

/* shots and tea */
[['shots','Immunity shots','shots.jpg','7-day pack'],['tea','Soursop leaf tea','tea.jpg','12oz']].forEach(([k,n,i,def])=>{
  const F=document.querySelector(`[data-buy=${k}]`),P=F.querySelector('.pr'),D=S[k];
  fill(F.querySelector('fieldset'),radio(k,Object.keys(D).map(x=>[x,x]),def));
  const val=()=>F.querySelector(':checked').value,draw=()=>P.textContent=money(D[val()].p);
  F.onchange=draw;draw();F.onsubmit=e=>{e.preventDefault();const o=val();add({id:D[o].id,n,o,p:D[o].p,i})}});

/* bag */
function draw(){try{localStorage.setItem('ktm-bag',JSON.stringify(bag))}catch(e){}
  $('cnt').textContent=bag.reduce((a,b)=>a+b.q,0);
  $('lines').innerHTML=bag.length?bag.map((b,i)=>`<div class="ln"><img src="images/${b.i}" alt="" class="${b.i.endsWith('jpg')?'ph':''}"><div><b>${b.n}</b>${b.o}<div class="qt"><button data-q="${i},-1" aria-label="One less ${b.n}">−</button><i>${b.q}</i><button data-q="${i},1" aria-label="One more ${b.n}">+</button></div></div><span>${money(b.p*b.q)}</span></div>`).join(''):'<p>Nothing in here yet. Start with a flavor.</p>';
  $('ft').style.display=bag.length?'':'none';$('sub').textContent=money(bag.reduce((a,b)=>a+b.p*b.q,0));
  $('chk').href=S.store+'/cart/'+bag.map(b=>b.id+':'+b.q).join(',')}
function add(x){const h=bag.find(b=>b.id===x.id);h?h.q++:bag.push({...x,q:1});draw();if(!$('dbag').open)$('dbag').showModal()}
draw();
document.addEventListener('click',e=>{const t=e.target.closest('button,a');if(!t)return;
  if('x' in t.dataset||(t.tagName==='A'&&t.closest('#dmenu')))t.closest('dialog').close();
  if(t.dataset.q){const[i,n]=t.dataset.q.split(',').map(Number);bag[i].q+=n;if(!bag[i].q)bag.splice(i,1);draw()}
  if(t.dataset.note){$('ln').textContent=t.dataset.note[0]==='S'?'Leave your email and we’ll tell you the day sea moss servings drop.':'Leave your email and we’ll tell you when juice and cleanses are ready to order.'}});
document.querySelectorAll('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d)d.close()}));
$('bbag').onclick=()=>$('dbag').showModal();$('bmenu').onclick=()=>$('dmenu').showModal();$('bstory').onclick=()=>$('dstory').showModal();
$('nf').onsubmit=e=>{e.preventDefault();e.target.reset();$('no').textContent='This is a preview. On the live store this joins your Shopify email list.'};

/* next ship day, header, banner height */
const d=new Date(),w=d.getDay();
if(w===1||w===2)$('ship').innerHTML='Today is a ship day. <i>Fresh orders go out Mondays and Tuesdays.</i>';
else{d.setDate(d.getDate()+(8-w)%7);$('ship').innerHTML=`Next ship day: ${d.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'})}<i>. Fresh orders go out Mondays and Tuesdays.</i>`}
new IntersectionObserver(([e])=>$('hd').classList.toggle('on',!e.isIntersecting),{rootMargin:'-70px 0px 0px 0px'}).observe($('top'));
const B=$('sb-bar'),bh=()=>document.documentElement.style.setProperty('--bar',B.offsetHeight+'px');new ResizeObserver(bh).observe(B);bh();
if(/[?&]tune\b/.test(location.search)){const t=document.createElement('script');t.src='tune.js';document.body.appendChild(t)}
})();
