// All the motion lives here. The site works without this file, and it stays still for people who turn motion off.
(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const PAL=['#EF2B2D','#FFC815','#A8DC2C','#F7579F','#45B4F3','#FF7A1A','#8A46E8'],still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const R=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.floor(Math.random()*a.length)];

// one hand-thrown paint splat: lumpy middle, tapered arms with fat ends, loose drops
function splat(color){const at=(a,r)=>[100+Math.cos(a)*r,100+Math.sin(a)*r],S=p=>p.map(v=>v.toFixed(1)).join(' ');
  const n=13,b=[...Array(n)].map((_,i)=>at(i/n*6.283+R(-.1,.1),R(36,54)));let d='';
  b.forEach((p,i)=>{const q=b[(i+1)%n],m=[(p[0]+q[0])/2,(p[1]+q[1])/2];if(!i){const z=b[n-1];d='M'+S([(z[0]+p[0])/2,(z[1]+p[1])/2])}d+='Q'+S(p)+' '+S(m)});
  let c='';const arms=9+Math.floor(R(0,4));for(let i=0;i<arms;i++){const a=i/arms*6.283+R(-.22,.22),r=R(62,98),t=R(2,3.6),w=R(.24,.38),k=r*.68;
    d+='ZM'+S(at(a-w,34))+'Q'+S(at(a-t/k,k*.8))+' '+S(at(a-t/r,r))+'L'+S(at(a+t/r,r))+'Q'+S(at(a+t/k,k*.8))+' '+S(at(a+w,34));
    const o=at(a,r);c+=`<circle cx="${o[0].toFixed(1)}" cy="${o[1].toFixed(1)}" r="${R(t+1,8).toFixed(1)}"/>`;if(Math.random()<.65){const z=at(a+R(-.09,.09),r+R(11,22));c+=`<circle cx="${z[0].toFixed(1)}" cy="${z[1].toFixed(1)}" r="${R(1.5,4).toFixed(1)}"/>`}}
  const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','-15 -15 230 230');s.setAttribute('aria-hidden','true');s.classList.add('splat');s.style.color=color;
  s.innerHTML=`<g fill="currentColor"><path d="${d}Z"/>${c}</g>`;return s}
function throwSplat(box,x,y,size,color,delay){const s=splat(color);Object.assign(s.style,{left:x,top:y,width:size+'px',height:size+'px'});box.append(s);
  if(!still)s.animate([{transform:'translate(-50%,-50%) scale(0)'},{transform:'translate(-50%,-50%) scale(1.22)',offset:.55},{transform:'translate(-50%,-50%) scale(1)'}],{duration:420,delay,easing:'cubic-bezier(.2,.9,.3,1)',fill:'backwards'});return s}

// hero paint
const top=$('#top'),paint=$('#paint'),W=innerWidth,big=Math.max(300,Math.min(W*.4,620));
[[15,26,1.05,0],[85,22,1,3],[50,30,1.1,4],[22,80,.95,2],[80,82,1,1],[1,56,.7,5],[99,54,.75,6],[34,6,.6,1],[66,5,.6,5],[50,98,.6,6]].forEach(([x,y,s,c],i)=>throwSplat(paint,x+'%',y+'%',big*s,PAL[c],60+i*70));
let extra=[];top.addEventListener('pointerdown',e=>{if(e.target.closest('a,button')||document.body.classList.contains('tune-edit'))return;const b=top.getBoundingClientRect();extra.push(throwSplat(paint,e.clientX-b.left+'px',e.clientY-b.top+'px',R(120,260),pick(PAL),0));if(extra.length>14)extra.shift().remove()});

// colored corner splats down the page
$$('.cat .list').forEach((l,i)=>{const s=splat(['#FF7A1A','#A8DC2C','#FFC815','#45B4F3','#A8DC2C'][i%5]);s.classList.add('corner');l.prepend(s)});
[['#specials','#F7579F','l'],['#specials','#45B4F3','r'],['#club','#FF7A1A','r'],['#visit .v-in','#8A46E8','r']].forEach(([q,c,k])=>{const s=splat(c);s.classList.add('corner',k);$(q).prepend(s)});

// headline letters
$$('[data-pop],.list h2').forEach(h=>{let k=0;const go=n=>{[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(w=>{if(!w.trim()){f.append(w?' ':'');return}const o=document.createElement('span');o.className='w';[...w].forEach(x=>{const l=document.createElement('span');l.className='l';l.textContent=x;l.style.setProperty('--i',k);l.style.setProperty('--lc',PAL[k%6]);k++;o.append(l)});f.append(o)});c.replaceWith(f)}else go(c)})};go(h)});

// photo reel: copy the set once so it loops
const reel=$('#reel');if(reel)[...reel.children].forEach(c=>{const d=c.cloneNode(true);d.setAttribute('aria-hidden','true');d.tabIndex=-1;reel.append(d)});
$$('.tick div').forEach(t=>t.innerHTML+=t.innerHTML);

// paint burst used when food goes in the bag and when an order is placed
function burst(x,y,n,to,box=document.body){if(still)return;for(let i=0;i<n;i++){const b=document.createElement('i'),s=R(10,26),a=R(0,6.283),d=R(60,190);b.className='bit';Object.assign(b.style,{left:x+'px',top:y+'px',width:s+'px',height:s+'px',background:pick(PAL)});box.append(b);
  const mx=Math.cos(a)*d,my=Math.sin(a)*d,ex=to?to[0]-x:mx*1.3,ey=to?to[1]-y:my+260;
  b.animate([{transform:'translate(-50%,-50%) scale(.3)'},{transform:`translate(${mx}px,${my}px) scale(1)`,offset:.4,easing:'cubic-bezier(.5,0,.8,.4)'},{transform:`translate(${ex}px,${ey}px) scale(.35)`}],{duration:R(650,1000),easing:'cubic-bezier(.1,.8,.3,1)'}).onfinish=()=>b.remove()}}
let tap=[innerWidth/2,innerHeight/2];addEventListener('pointerup',e=>tap=[e.clientX,e.clientY],true);
document.addEventListener('bb',e=>{const bag=$('.bag'),r=bag.getBoundingClientRect();if(e.detail==='add'){burst(tap[0],tap[1],18,[r.left+r.width/2,r.top+r.height/2]);if(!still)bag.animate([{transform:'none'},{transform:'scale(1.28) rotate(-6deg)'},{transform:'scale(.94) rotate(4deg)'},{transform:'none'}],{duration:480,delay:750})}
  else{const c=$('#cart'),q=c.getBoundingClientRect();[0,250,500].forEach((t,i)=>setTimeout(()=>burst(q.left+q.width*(.25+.25*i),180,20,null,c),t))}});

if(still)return;
document.documentElement.classList.add('fx');

// drips fall off the logo where the paint already drips
const stage=$('#stage');[[11,1],[18.8,4],[33.7,3],[63.8,4],[79,5],[88.7,4]].forEach(([x,c],i)=>{const d=document.createElement('i');d.className='drip';d.style.cssText=`left:${x}%;background:${PAL[c]};animation-delay:${1.6+i*.83}s;animation-duration:${R(3.2,5).toFixed(2)}s`;$('.big',stage).append(d)});

// logo and food lean toward the pointer
if(matchMedia('(hover:hover)').matches){let tx=0,ty=0,x=0,y=0,run=0;const step=()=>{x+=(tx-x)*.09;y+=(ty-y)*.09;stage.style.setProperty('--x',x.toFixed(3));stage.style.setProperty('--y',y.toFixed(3));run=Math.abs(tx-x)+Math.abs(ty-y)>.003?requestAnimationFrame(step):0};
  top.addEventListener('pointermove',e=>{tx=e.clientX/innerWidth*2-1;ty=e.clientY/innerHeight*2-1;if(!run)run=requestAnimationFrame(step)})}

// reveal on scroll, and pause loops that are off screen
const seen=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');seen.unobserve(e.target)}}),{rootMargin:'0px 0px -12% 0px'});
$$('.day,.cat,[data-pop],.club-in .phone,#visit,.corner').forEach(e=>{e.classList.add('rv');seen.observe(e)});
$$('.cat .row,.day .row').forEach(r=>r.style.setProperty('--n',[...r.parentNode.querySelectorAll('.row')].indexOf(r)));
const live=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('zz',!e.isIntersecting)));$$('#top,.tick,.reel').forEach(e=>live.observe(e));
})();
