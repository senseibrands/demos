// All the motion lives here. The site works without this file, and it stays still for people who turn motion off.
(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const PAL=['#EF2B2D','#FFC815','#A8DC2C','#F7579F','#45B4F3','#FF7A1A','#8A46E8'],still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const R=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.floor(Math.random()*a.length)];

const PAINT=['red','yellow','lime','pink','blue','orange','purple'];
function splat(c){const s=new Image();s.src='images/spray-'+c+'.webp';s.alt='';s.className='splat';return s}
function throwSplat(box,x,y,size,c,delay,turn=R(-4,4)){const s=splat(c);Object.assign(s.style,{left:x,top:y,width:size+'px'});const f=`rotate(${turn}deg) scaleX(${Math.random()<.5?-1:1})`;s.style.transform='translate(-50%,-50%) '+f;box.append(s);
  if(!still)s.animate([{transform:'translate(-50%,-50%) scale(.05) '+f,opacity:0},{transform:'translate(-50%,-50%) scale(1.14) '+f,opacity:1,offset:.5},{transform:'translate(-50%,-50%) '+f}],{duration:330,delay,easing:'cubic-bezier(.1,.9,.3,1)',fill:'backwards'});return s}

// hero corners
const top=$('#top'),paint=$('#paint'),W=innerWidth,big=Math.max(230,Math.min(W*.36,540));
[[1,8,1,'pink'],[99,14,1.05,'lime'],[100,84,1.1,'purple'],[62,103,.75,'yellow']].forEach(([x,y,s,c],i)=>throwSplat(paint,x+'%',y+'%',big*s,c,150+i*130));
let extra=[];top.addEventListener('pointerdown',e=>{if(e.target.closest('a,button')||document.body.classList.contains('tune-edit'))return;const b=top.getBoundingClientRect();extra.push(throwSplat(paint,e.clientX-b.left+'px',e.clientY-b.top+'px',R(200,380),pick(PAINT),0));if(extra.length>8)extra.shift().remove()});

// slideshow: a coat of paint hits first, then the next photo bursts through the same splat
const sl=$$('#slides .sl'),hold=$('#hold');let at=0,busy=0,timer=0,stopped=still;
function next(){if(busy)return;busy=1;const cur=sl[at];at=(at+1)%sl.length;const nx=sl[at],m=`url(images/spraymask-${1+at%3}.webp)`,coat=document.createElement('div');coat.className='coat';coat.style.background=PAL[at%PAL.length];
  const pos=pick(['38% 45%','62% 42%','50% 55%']);[coat,nx].forEach(x=>{x.style.webkitMask=x.style.mask=m+' no-repeat '+pos});cur.after(coat);$('#slides').append(coat,nx);nx.classList.add('on');
  const o={duration:900,easing:'cubic-bezier(.3,.05,.5,1)',fill:'both'},k=[{maskSize:'0px 0px',webkitMaskSize:'0px 0px'},{maskSize:'62vmax 62vmax',webkitMaskSize:'62vmax 62vmax',offset:.38,easing:'cubic-bezier(.6,0,.9,.6)'},{maskSize:'420vmax 420vmax',webkitMaskSize:'420vmax 420vmax'}];
  coat.animate(k,o);const an=nx.animate(k,{...o,delay:170});an.onfinish=()=>{an.cancel();nx.style.webkitMask=nx.style.mask='none';coat.remove();cur.classList.remove('on');busy=0}}
const tick=()=>{clearInterval(timer);if(!stopped&&!document.hidden&&!top.classList.contains('zz'))timer=setInterval(next,4600)};
const face=()=>{hold.innerHTML=stopped?'&#9654;':'&#10074;&#10074;';hold.setAttribute('aria-label',stopped?'Play slideshow':'Pause slideshow')};
hold.onclick=()=>{stopped=!stopped;face();tick();if(!stopped)next()};document.addEventListener('visibilitychange',tick);face();

// paint down the page
$$('.cat .list').forEach((l,i)=>{const s=splat(['orange','lime','yellow','blue','lime'][i%5]);s.loading='lazy';s.classList.add('corner');l.prepend(s)});
[['#specials','pink','l'],['#specials','blue','r'],['#club','orange','r'],['.reel','yellow','l'],['.reel','pink','r'],['#visit .v-in','purple','r']].forEach(([q,c,k])=>{const s=splat(c);s.loading='lazy';s.classList.add('corner',k);$(q).prepend(s)});

// headline letters
$$('[data-pop],.list h2').forEach(h=>{let k=0;const go=n=>{[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(w=>{if(!w.trim()){f.append(w?' ':'');return}const o=document.createElement('span');o.className='w';[...w].forEach(x=>{const l=document.createElement('span');l.className='l';l.textContent=x;l.style.setProperty('--i',k);l.style.setProperty('--lc',PAL[k%6]);k++;o.append(l)});f.append(o)});c.replaceWith(f)}else go(c)})};go(h)});

// paint burst used when food goes in the bag and when an order is placed
function burst(x,y,n,to,box=document.body){if(still)return;for(let i=0;i<n;i++){const b=document.createElement('i'),s=R(10,26),a=R(0,6.283),d=R(60,190);b.className='bit';Object.assign(b.style,{left:x+'px',top:y+'px',width:s+'px',height:s+'px',background:pick(PAL)});box.append(b);
  const mx=Math.cos(a)*d,my=Math.sin(a)*d,ex=to?to[0]-x:mx*1.3,ey=to?to[1]-y:my+260;
  b.animate([{transform:'translate(-50%,-50%) scale(.3)'},{transform:`translate(${mx}px,${my}px) scale(1)`,offset:.4,easing:'cubic-bezier(.5,0,.8,.4)'},{transform:`translate(${ex}px,${ey}px) scale(.35)`}],{duration:R(650,1000),easing:'cubic-bezier(.1,.8,.3,1)'}).onfinish=()=>b.remove()}}
let tap=[innerWidth/2,innerHeight/2];addEventListener('pointerup',e=>tap=[e.clientX,e.clientY],true);
document.addEventListener('bb',e=>{const bag=$('.bag'),r=bag.getBoundingClientRect();if(e.detail==='add'){burst(tap[0],tap[1],18,[r.left+r.width/2,r.top+r.height/2]);if(!still)bag.animate([{transform:'none'},{transform:'scale(1.28) rotate(-6deg)'},{transform:'scale(.94) rotate(4deg)'},{transform:'none'}],{duration:480,delay:750})}
  else{const c=$('#cart'),q=c.getBoundingClientRect();[0,250,500].forEach((t,i)=>setTimeout(()=>burst(q.left+q.width*(.25+.25*i),180,20,null,c),t))}});

if(still)return;
document.documentElement.classList.add('fx');

// reveal on scroll, and pause loops that are off screen
const seen=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');seen.unobserve(e.target)}}),{rootMargin:'0px 0px -12% 0px'});
$$('.day,.cat,[data-pop],.club-in .phone,.sp,.corner,.shot').forEach(e=>{e.classList.add('rv');seen.observe(e)});
$$('.cat .row,.day .row').forEach(r=>r.style.setProperty('--n',[...r.parentNode.querySelectorAll('.row')].indexOf(r)));
$$('.shot').forEach((r,i)=>r.style.setProperty('--n',i));
const live=new IntersectionObserver(es=>es.forEach(e=>{e.target.classList.toggle('zz',!e.isIntersecting);tick()}));$$('#top').forEach(e=>live.observe(e));
})();
