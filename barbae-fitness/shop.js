const P=BAE.products,usd=n=>'$'+n.toFixed(2);let cat='All',all=false,bag=mem.get('bag',[]),cur,pick;
const two={romper:1,red:1,lilac:1,cobalt:1,jacket:1,pink:1,plum:1,boss:1};
const price=p=>`<span class="pr"><b>${p.link?'From ':''}${usd(p.p)}</b>${p.w?`<s>${usd(p.w)}</s>`:''}</span>`;
function grid(){const l=P.filter(p=>cat==='All'||p.c===cat),s=cat==='All'&&!all?l.slice(0,8):l;
  $('#grid').innerHTML=s.map(p=>`<li><button class="it" type="button" data-k="${p.k}"><span class="ph"><img src="${IM(p.k)}" alt="" loading="lazy" width="640" height="856">${two[p.k]?`<img src="${IM(p.k+'2')}" alt="" loading="lazy" width="640" height="856">`:''}</span><span class="tx"><span class="nm">${p.n}</span>${price(p)}</span></button></li>`).join('');
  $('.more').hidden=s.length===l.length;$('.more').style.display=s.length===l.length?'none':''}
$('#chips').innerHTML=['All','Sets','Tops','Bottoms','Jackets','Accessories'].map(c=>`<button type="button" aria-pressed="${c==='All'}">${c}</button>`).join('');
$('#chips').onclick=e=>{const b=e.target.closest('button');if(!b)return;cat=b.textContent;[...e.currentTarget.children].forEach(x=>x.setAttribute('aria-pressed',x===b));grid()};
$('#all').textContent=`Show all ${P.length}`;$('#all').onclick=()=>{all=true;grid()};
$('#grid').onclick=e=>{const b=e.target.closest('.it');if(!b)return;cur=P.find(p=>p.k===b.dataset.k);const k=Object.keys(cur.s||{});pick=k.length===1?k[0]:null;
  $('#pi').innerHTML=`<img src="${IM(cur.k)}" alt="${cur.n}">${two[cur.k]?`<img src="${IM(cur.k+'2')}" alt="${cur.n}, second view">`:''}`;
  $('#pn').textContent=cur.n;$('#pp').innerHTML=price(cur);$('#pd').textContent=cur.d;
  $('#po').innerHTML=[...(cur.x||[]).map(s=>`<button type="button" disabled aria-label="${s}, sold out">${s}</button>`),...k.map(s=>`<button type="button" data-s="${s}" aria-pressed="${s===pick}">${s}</button>`)].join('');
  $('#pa').textContent=cur.link?'Choose an amount':pick?'Add to bag':'Pick a size first';$('#pv').showModal()};
$('#po').onclick=e=>{const b=e.target.closest('[data-s]');if(!b)return;pick=b.dataset.s;[...e.currentTarget.children].forEach(x=>x.dataset.s&&x.setAttribute('aria-pressed',x===b));$('#pa').textContent='Add to bag'};
$('#pa').onclick=()=>{if(cur.link){open(BAE.store+cur.link,'_blank','noopener');return}if(!pick){$('#po [data-s]').focus();return}
  const id=cur.s[pick],h=bag.find(b=>b.id===id);h?h.q++:bag.push({id,k:cur.k,n:cur.n,s:pick,p:cur.p,q:1});save();$('#pv').close();$('#bag').showModal()};
function save(){mem.set('bag',bag);const q=bag.reduce((a,b)=>a+b.q,0);$('#bc').textContent=q;
  $('#bl').innerHTML=bag.length?bag.map((b,i)=>`<li><img src="${IM(b.k)}" alt=""><div><b>${b.n}</b><br>${b.s}, qty ${b.q}<br><button type="button" data-i="${i}">Remove</button></div><b>${usd(b.p*b.q)}</b></li>`).join(''):'<li style="display:block">Your bag is empty. Pick a set and it lands here.</li>';
  $('#bt').textContent=usd(bag.reduce((a,b)=>a+b.p*b.q,0));const c=$('#co');c.style.display=bag.length?'':'none';c.href=BAE.store+'/checkout-link/?products='+bag.map(b=>b.id+':'+b.q).join(',')}
$('#bl').onclick=e=>{const b=e.target.closest('[data-i]');if(b){bag.splice(+b.dataset.i,1);save()}};
$('#bo').onclick=()=>$('#bag').showModal();
$('#lanes').innerHTML=BAE.courses.map((c,i)=>laneHTML(c,i,true)).join('');
grid();save();
// The hero video waits until the page is up, and is skipped on data saver or reduced motion.
addEventListener('load',()=>{const v=$('#hv'),c=navigator.connection;if((c&&c.saveData)||matchMedia('(prefers-reduced-motion:reduce)').matches)return;v.src=v.dataset.src;v.addEventListener('playing',()=>v.classList.add('go'),{once:true});v.play().catch(()=>{})});
