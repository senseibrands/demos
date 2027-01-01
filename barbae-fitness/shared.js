// Shared by both pages: header, saved data, lanes.
const $=(s,r=document)=>r.querySelector(s), IM=k=>`images/${k}.webp`;
const mem={get(k,d){try{return JSON.parse(localStorage.getItem('bae-'+k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem('bae-'+k,JSON.stringify(v))}catch(e){}}};
const done=mem.get('done',{}), own=mem.get('own',{});
const count=c=>c.lessons.filter((_,i)=>done[c.id+i]).length;
const openTo=(c,i)=>c.access==='free'||i===0||own[c.id]||(c.access==='member'&&own.pass);
const tag=c=>c.access==='free'?'Free':c.access==='buy'?(own[c.id]?'Yours':c.price):(own.pass?'Included':'Members, first lesson free');
function laneHTML(c,i,link){const n=count(c),v=n/c.lessons.length,min=c.lessons.reduce((a,l)=>a+l.m,0);
  const inner=`<span class="no">${i+1}</span><span><span class="nn">${c.n}</span><span class="su">${c.sub}</span><span class="su"><b>${tag(c)}</b>, ${c.lessons.length} lessons, ${min} min</span></span><span class="run" style="--v:${v}"><i>${n}/${c.lessons.length}</i><em>${n===c.lessons.length?'Finished':n?'Keep going':'On your mark'}</em></span>`;
  return link?`<a class="lane" href="academy.html#${c.id}">${inner}</a>`:`<button class="lane" type="button" data-c="${c.id}">${inner}</button>`}
const hd=$('header'),onS=()=>hd.classList.toggle('on',scrollY>innerHeight*.7);addEventListener('scroll',onS,{passive:true});onS();
document.querySelectorAll('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d||e.target.closest('.x'))d.close()}));
document.querySelectorAll('form[data-ok]').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();const n=(new FormData(f).get('first')||'').trim();const p=document.createElement('p');p.className='ok';p.setAttribute('role','status');p.textContent=f.dataset.ok.replace('{n}',n?', '+n:'');f.replaceWith(p)}));
if(/[?&]tune\b/.test(location.search)){const s=document.createElement('script');s.src='tune.js';document.body.append(s)}
