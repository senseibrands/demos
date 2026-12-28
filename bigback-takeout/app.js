(()=>{
const C=window.BB,$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const money=n=>'$'+(Number.isInteger(n)?n:n.toFixed(2)), cash=n=>'$'+n.toFixed(2);
const DN=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],LONG={Sun:'Sunday',Mon:'Monday',Tue:'Tuesday',Wed:'Wednesday',Thu:'Thursday',Fri:'Friday',Sat:'Saturday'};

// items
const IT={};
C.menu.forEach(c=>c.items.forEach(i=>IT[i.id]=Object.assign({pic:c.item===i.id?c.photo:null},i)));
C.specials.forEach(s=>s.items.forEach((i,n)=>IT[i.id]=Object.assign({day:s.day,pic:n===0?s.photo:null},i)));
Object.assign(IT.box||{},{pic:'burger-box'});Object.assign(IT.burrito||{},{pic:'burrito'});Object.assign(IT.empanada||{},{pic:'empanada'});Object.assign(IT.smash||{},{pic:'smash-burger'});
const from=i=>i.sizes?Math.min(...i.sizes.map(s=>s.p)):i.price;
const priceTxt=i=>i.sizes?i.sizes.map(s=>money(s.p)).join(' / '):money(i.price);
const descTxt=i=>i.sizes&&!i.desc?i.sizes.map(s=>s.l).join(' / '):i.desc||'';
const row=i=>i.price===null&&!i.sizes
  ?`<a class="row" href="tel:+1${C.phone.replace(/\D/g,'')}"><span><b>${esc(i.name)}</b><small>Call for price</small></span><span></span><i>Call</i></a>`
  :`<button class="row" data-item="${i.id}" aria-label="Add ${esc(i.name)}, ${priceTxt(i)}"><span><b>${esc(i.name)}</b>${descTxt(i)?`<small>${esc(descTxt(i))}</small>`:''}</span><span class="pr">${priceTxt(i)}</span><i aria-hidden="true">+</i></button>`;

// clock, always Rochester time
const now=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,x.value]));return{y:+p.year,m:+p.month,d:+p.day,min:+p.hour*60+ +p.minute}};
const mins=t=>{const[a,b]=t.split(':');return a*60+ +b};
const clock=m=>{const h=Math.floor(m/60),x=m%60;return(h%12||12)+(x?':'+String(x).padStart(2,'0'):'')+(h<12?'am':'pm')};
function days(){const n=now(),out=[];for(let k=0;k<8;k++){const d=new Date(Date.UTC(n.y,n.m-1,n.d+k)),iso=d.toISOString().slice(0,10),wd=DN[d.getUTCDay()],h=C.hours[wd];
  if(!h||C.closedDates.includes(iso))continue;const step=C.slotMinutes,slots=[];let s=mins(h[0])+(k?0:step);
  if(!k)s=Math.max(s,Math.ceil((n.min+C.prepMinutes)/step)*step);for(;s<=mins(h[1])-step;s+=step)slots.push(s);
  if(slots.length)out.push({iso,wd,slots,label:(k===0?'Today':k===1?'Tomorrow':LONG[wd])+', '+d.toLocaleDateString('en-US',{timeZone:'UTC',month:'short',day:'numeric'})})}return out}
function status(){const n=now(),d=new Date(Date.UTC(n.y,n.m-1,n.d)),wd=DN[d.getUTCDay()],h=C.closedDates.includes(d.toISOString().slice(0,10))?null:C.hours[wd];
  const next=days()[0];let t;
  if(h&&n.min>=mins(h[0])&&n.min<mins(h[1]))t='Open now until '+clock(mins(h[1]));
  else if(h&&n.min<mins(h[0]))t='Opens today at '+clock(mins(h[0]));
  else t=next?'Closed right now. Order ahead for '+LONG[next.wd]:'Closed right now';
  $('#status').textContent=t}

// page
$('#days').innerHTML=C.specials.map((s,k)=>`<article class="day"><div class="sp" style="--m:url(images/mask-${k+1}.webp)"><img class="pt" src="images/splat-${k?"orange":"lime"}.webp" loading="lazy" alt=""><img class="in" src="images/${k?"wings-close":"hero-birria"}.webp" width="1244" height="828" loading="lazy" alt="${esc(s.alt)}"></div><div class="in"><h3>${esc(s.title)}</h3><p class="when">Every ${LONG[s.day]}. Order ahead any day.</p>${s.items.map(row).join('')}</div></article>`).join('');
$('#tabs').innerHTML=C.menu.map(c=>`<a href="#${c.id}" style="--c:${c.color}">${esc(c.name)}</a>`).join('');
$('#cats').innerHTML=C.menu.map(c=>`<div class="cat" id="${c.id}" style="--c:${c.color}"><button class="pic" data-item="${c.item}" aria-label="Add ${esc(IT[c.item].name)}"><img src="images/${c.photo}.webp" width="890" height="1189" loading="lazy" alt="${esc(c.alt)}"></button><div class="list"><h2>${esc(c.name)}</h2>${c.items.map(row).join('')}${c.showFlavors?`<div class="flv"><b>Pick your flavor</b><p>${C.flavors.map(esc).join(', ')}</p></div>`:''}</div></div>`).join('');
const groups=[];DN.slice(1).concat('Sun').forEach(d=>{const h=C.hours[d],t=h?clock(mins(h[0]))+' to '+clock(mins(h[1])):'Call ahead',g=groups[groups.length-1];g&&g.t===t?g.b=d:groups.push({a:d,b:d,t})});
$('#hours').innerHTML=groups.map(g=>`<dt>${g.a===g.b?LONG[g.a]:LONG[g.a]+' to '+LONG[g.b]}</dt><dd>${g.t}</dd>`).join('');
const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$$('#tabs a').forEach(a=>{const on=a.hash==='#'+e.target.id;a.classList.toggle('on',on);if(on){const t=$('#tabs');t.scrollTo({left:a.offsetLeft-t.clientWidth/2+a.offsetWidth/2,behavior:'smooth'})}})}),{rootMargin:'-35% 0px -60%'});$$('.cat').forEach(c=>spy.observe(c));

// cart
const KEY='bb-cart-v1';let cart=[];try{cart=JSON.parse(localStorage.getItem(KEY)||'[]').filter(l=>IT[l.id]&&(!IT[l.id].sizes||IT[l.id].sizes[l.size])&&l.qty>0)}catch(e){}
const unit=l=>IT[l.id].sizes?IT[l.id].sizes[l.size].p:IT[l.id].price;
const total=()=>cart.reduce((a,l)=>a+unit(l)*l.qty,0),count=()=>cart.reduce((a,l)=>a+(l.id==='w-one'?1:l.qty),0);
const cartDay=()=>{const l=cart.find(l=>IT[l.id].day);return l?IT[l.id].day:null};
const detail=l=>[IT[l.id].sizes&&IT[l.id].sizes[l.size].l,l.choice,l.flavor,l.note&&'Note: '+l.note].filter(Boolean).join(', ');
function save(){try{localStorage.setItem(KEY,JSON.stringify(cart))}catch(e){}paint()}
function paint(){const n=count(),b=$('.bag .n'),f=$('#fabCart');b.hidden=!n;b.textContent=n;f.hidden=!n;f.textContent=`View order, ${cash(total())}`}
const show=d=>{if(!d.open)d.showModal();d.scrollTop=0};

function openItem(id){const i=IT[id],d=$('#item'),opts=(n,a,lab,first)=>`<fieldset><legend>${lab}</legend><div class="opts">${a.map((x,k)=>`<label><input type="radio" name="${n}" value="${esc(x.v??x)}" ${first&&!k?'checked':''}><span>${esc(x.t??x)}</span></label>`).join('')}</div></fieldset>`;
  let q=i.start||1;
  d.innerHTML=`${i.pic?`<img src="images/${i.pic}.webp" alt="">`:''}<button class="x" data-close aria-label="Close">&times;</button><h3 id="itTitle">${esc(i.name)}</h3>${i.desc?`<p>${esc(i.desc)}</p>`:''}${i.day?`<p class="mut">Pickup on ${LONG[i.day]} only.</p>`:''}
  <form novalidate>${i.sizes?opts('size',i.sizes.map((s,k)=>({v:k,t:s.l+'  '+money(s.p)})),i.sizes.some(s=>s.wings)?'Make it a meal?':'Size',true):''}${i.choice?opts('choice',i.choice,'Style',true):''}<div class="fl">${opts('flavor',C.flavors,'Wing flavor')}</div>
  <label>Special request<input name="note" maxlength="120" placeholder="No onions, sauce on the side"></label><p class="err" role="alert"></p>
  <div class="buy"><div class="qty"><button type="button" data-q="-1" aria-label="Fewer">&minus;</button><output>${q}</output><button type="button" data-q="1" aria-label="More">+</button></div><button class="btn lime"></button></div></form>`;
  const f=$('form',d),size=()=>+(f.size?new FormData(f).get('size'):0),needs=()=>i.wings||(i.sizes&&i.sizes[size()].wings);
  const up=()=>{$('.fl',d).hidden=!needs();$('output',d).textContent=q;$('.buy .btn',d).textContent='Add '+cash((i.sizes?i.sizes[size()].p:i.price)*q)};up();
  f.onchange=()=>{$('.err',d).textContent='';up()};f.onclick=e=>{const b=e.target.closest('[data-q]');if(b){q=Math.max(1,Math.min(100,q+ +b.dataset.q));up()}};
  f.onsubmit=e=>{e.preventDefault();const v=new FormData(f),er=$('.err',d);
    if(needs()&&!v.get('flavor')){er.textContent='Pick a wing flavor.';$('[name=flavor]',d).focus();return}
    const cd=cartDay();if(i.day&&cd&&cd!==i.day){er.textContent=`Your order already has a ${LONG[cd]} special. Place that one first, then order this for ${LONG[i.day]}.`;return}
    const l={id,size:size(),choice:v.get('choice')||'',flavor:needs()?v.get('flavor'):'',note:v.get('note').trim(),qty:q};
    const same=cart.find(c=>['id','size','choice','flavor','note'].every(k=>c[k]===l[k]));same?same.qty+=q:cart.push(l);save();d.close();document.dispatchEvent(new CustomEvent('bb',{detail:'add'}));$('#live').textContent=i.name+' added to your order'};
  show(d)}

// forms and GoHighLevel
const digits=v=>{let d=v.replace(/\D/g,'');if(d.length===11&&d[0]==='1')d=d.slice(1);return/^[2-9]\d{9}$/.test(d)?d:''};
function check(f){let first;$$('.err[data-for]',f).forEach(e=>e.remove());$$('input[required],textarea[required]',f).forEach(i=>{const bad=i.type==='tel'?!digits(i.value):!i.value.trim();i.setAttribute('aria-invalid',bad);
  if(bad){const e=document.createElement('span');e.className='err';e.dataset.for=i.name;e.textContent=i.type==='tel'?'Enter a 10-digit mobile number.':'Fill this in.';i.after(e);first=first||i}});if(first)first.focus();return!first}
async function send(kind,data){const url=C.ghl[kind];if(!url)return'preview';
  const r=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.assign({type:kind,source:'BigBack Takeout website',submitted_at:new Date().toISOString()},data))});
  if(!r.ok)throw new Error(r.status);return'sent'}
const FAIL=`That didn't go through. Try again or call ${C.phone}.`;
function wire(id,kind,box,yes,no){const f=$(id);f.onsubmit=async e=>{e.preventDefault();const out=$('.out',f),b=$('.btn',f);out.textContent='';if(!check(f))return;const v=Object.fromEntries(new FormData(f)),ok=!!v[box];b.disabled=true;
  try{const r=await send(kind,{first_name:v.first_name.trim(),phone:'+1'+digits(v.phone),message:v.message||'',[box]:ok?'yes':'no',consent_text:ok?$('.ck span',f).textContent:''});out.textContent=(r==='preview'?'Preview site, nothing was sent. Customers will see: ':'')+(ok?yes:no);f.reset()}catch(x){out.textContent=FAIL}b.disabled=false}}
wire('#clubForm','club','sms_marketing',"You're in. Watch your phone for the next special.","Got it. We won't text you specials unless you check the box.");
wire('#msgForm','message','sms_reply',"Got your message. We'll text you back.","Got your message. We'll call you back.");

function drawCart(){const d=$('#cart');d.innerHTML=`<button class="x" data-close aria-label="Close">&times;</button><h3>Your order</h3>`+(cart.length?cart.map((l,k)=>`<div class="ln"><div><b>${esc(IT[l.id].name)}</b><small>${esc(detail(l))}</small></div><span class="pr">${cash(unit(l)*l.qty)}</span><div class="qty"><button data-l="${k}" data-q="-1" aria-label="Fewer ${esc(IT[l.id].name)}">&minus;</button><output>${l.qty}</output><button data-l="${k}" data-q="1" aria-label="More ${esc(IT[l.id].name)}">+</button></div></div>`).join('')+`<div class="tot"><span>Subtotal</span><span>${cash(total())}</span></div><p class="mut">Tax is added at the shop. Pay when you pick up.</p><button class="btn lime wide" data-go="checkout">Choose pickup time</button>`:`<p>Nothing here yet.</p><button class="btn lime wide" data-close data-menu>See the menu</button>`)}
function drawCheckout(){const d=$('#cart'),cd=cartDay(),ds=days().filter(x=>!cd||x.wd===cd);
  if(!ds.length){d.innerHTML=`<button class="x" data-close aria-label="Close">&times;</button><h3>Pickup</h3><p>No pickup times are open for this order in the next week. Call ${C.phone} and we'll sort it out.</p><button class="lnk" data-go="cart">Back to order</button>`;return}
  d.innerHTML=`<button class="x" data-close aria-label="Close">&times;</button><h3>Pickup details</h3><p>459 Jay St, Rochester</p><form novalidate>
  <div class="two dt"><label>Day<select name="day">${ds.map((x,k)=>`<option value="${k}">${x.label}</option>`).join('')}</select></label><label>Time<select name="time"></select></label></div>${cd?`<p class="mut">Your order has a ${LONG[cd]} special, so pickup is on ${LONG[cd]}.</p>`:''}
  <div class="two"><label>First name<input name="first_name" autocomplete="given-name" required></label><label>Last name<input name="last_name" autocomplete="family-name" required></label></div>
  <label>Mobile number<input name="phone" type="tel" inputmode="tel" autocomplete="tel-national" placeholder="585-555-0100" required></label>
  <label class="ck"><input type="checkbox" name="sms_order"><span>Text me about this order, including when it's ready. Message and data rates may apply. Reply STOP to opt out, HELP for help.</span></label>
  <label class="ck"><input type="checkbox" name="sms_marketing"><span>Text me specials from BigBack Takeout. Message frequency varies. Message and data rates may apply. Reply STOP to opt out, HELP for help. Not required to buy.</span></label>
  <p class="fine"><a href="legal.html#privacy" target="_blank">Privacy Policy</a> and <a href="legal.html#terms" target="_blank">Text Terms</a></p>
  <div class="tot"><span>${count()} ${count()===1?'item':'items'}, plus tax</span><span>${cash(total())}</span></div><p class="err" role="alert"></p><button class="btn lime">Place pickup order</button><button type="button" class="lnk" data-go="cart">Back to order</button></form>`;
  const f=$('form',d),t=f.elements.time,fill=()=>t.innerHTML=ds[f.elements.day.value].slots.map(s=>`<option value="${s}">${clock(s)}</option>`).join('');fill();f.elements.day.onchange=fill;
  f.onsubmit=async e=>{e.preventDefault();if(!check(f))return;const v=Object.fromEntries(new FormData(f)),day=ds[v.day],b=$('.btn',f),er=$('.err[role]',f);
    const live=days().find(x=>x.iso===day.iso);if(!live||!live.slots.includes(+v.time)){drawCheckout();$('#cart .err[role]').textContent='That pickup time just passed. Pick a new one.';return}
    b.disabled=true;b.textContent='Sending...';er.textContent='';
    const no='BB-'+String(crypto.getRandomValues(new Uint16Array(1))[0]%9000+1000),items=cart.map(l=>({name:IT[l.id].name,details:detail(l),qty:l.qty,unit_price:unit(l),line_total:+(unit(l)*l.qty).toFixed(2)}));
    const order={order_number:no,first_name:v.first_name.trim(),last_name:v.last_name.trim(),phone:'+1'+digits(v.phone),pickup_date:day.iso,pickup_day:day.label.replace(/^(Today|Tomorrow)/,LONG[day.wd]),pickup_time:clock(+v.time),
      order_text:items.map(i=>`${i.qty} x ${i.name}${i.details?` (${i.details})`:''} ${cash(i.line_total)}`).join('\n'),subtotal:total().toFixed(2),items,payment:'Pay at pickup',sms_order:v.sms_order?'yes':'no',sms_marketing:v.sms_marketing?'yes':'no'};
    try{const r=await send('order',order);done(order,r)}catch(x){er.textContent=FAIL;b.disabled=false;b.textContent='Place pickup order'}}}
function done(o,r){cart=[];save();const d=$('#cart');d.innerHTML=`<button class="x" data-close aria-label="Close">&times;</button><h3>Order in, ${esc(o.first_name)}</h3>${r==='preview'?'<p class="prev">This is a preview site. No order was sent to the kitchen.</p>':''}
  <p>Order <b>${o.order_number}</b><br>${o.pickup_day} at ${o.pickup_time}<br>459 Jay St, Rochester</p><div class="tot"><span>Pay at pickup, plus tax</span><span>$${o.subtotal}</span></div>
  ${o.sms_order==='yes'?`<div class="phone"><small>${r==='preview'?'The texts your customer gets':'Texts on the way'}</small><p>BigBack Takeout: We got your order ${o.order_number}. Pickup ${o.pickup_day} at ${o.pickup_time}, 459 Jay St. Reply STOP to opt out.</p><p>BigBack Takeout: Order ${o.order_number} is hot and ready. Come get it!</p></div>`:`<p class="mut">We'll have it ready. Questions? Call ${C.phone}.</p>`}<button class="btn lime wide" data-close>Done</button>`;d.scrollTop=0;$('[data-close].wide',d).focus();document.dispatchEvent(new CustomEvent('bb',{detail:'done'}))}

document.addEventListener('click',e=>{const t=e.target,b=t.closest('[data-item],[data-open],[data-close],[data-go],[data-l]');
  if(t.tagName==='DIALOG'){const r=t.getBoundingClientRect();if(e.clientX&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))t.close();return}
  if(!b||document.body.classList.contains('tune-edit'))return;const s=b.dataset;
  if(s.item)openItem(s.item);
  else if(s.open==='cart'){drawCart();show($('#cart'))}else if(s.open==='msg')show($('#msg'));
  else if('close'in s){b.closest('dialog').close();if('menu'in s)$('#menu').scrollIntoView()}
  else if(s.go){s.go==='checkout'?drawCheckout():drawCart();$('#cart').scrollTop=0}
  else if(s.l){const k=+s.l;cart[k].qty+=+s.q;if(cart[k].qty<1)cart.splice(k,1);save();drawCart()}});

document.addEventListener('input',e=>{const i=e.target;if(i.getAttribute('aria-invalid')==='true'){i.setAttribute('aria-invalid',false);const n=i.nextElementSibling;if(n&&n.dataset.for)n.remove()}});
new IntersectionObserver(([e])=>{$('#fab').classList.toggle('off',e.isIntersecting);document.body.classList.toggle('athero',e.isIntersecting)},{rootMargin:'-55% 0px 0px'}).observe($('#top'));
// keep floating buttons above the bottom banner
const bar=()=>{const b=$('#sb-bar');document.documentElement.style.setProperty('--bar',(b?b.offsetHeight:0)+'px')};addEventListener('load',bar);addEventListener('resize',bar);if(document.fonts)document.fonts.ready.then(bar);
paint();status();setInterval(status,60000);
if(/[?&]tune\b/.test(location.search)){const t=document.createElement('script');t.src='tune.js?v=3';document.body.append(t)}
})();
