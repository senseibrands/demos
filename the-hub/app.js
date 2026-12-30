(function(){
const $=s=>document.querySelector(s),H=window.HUB,B=document.body;
// age gate doubles as the light switch
const enter=()=>{B.classList.remove('dark');B.classList.add('lit');$('#gate').classList.add('off');$('#gate').inert=true;document.querySelectorAll('header,main,footer').forEach(e=>e.inert=false);setTimeout(()=>$('#gate').remove(),600)};
let ok=false;try{ok=sessionStorage.getItem('hub21')==='1'}catch(e){}
if(ok)enter();else{document.querySelectorAll('header,main,footer').forEach(e=>e.inert=true);$('#yes').focus()}
$('#yes').onclick=()=>{try{sessionStorage.setItem('hub21','1')}catch(e){}enter()};
$('#no').onclick=()=>{$('#gq').textContent='Come back when you\'re 21';document.querySelector('#gate .gb').remove();$('#gm').textContent='This site is for adults 21 and over.'};
addEventListener('scroll',()=>$('header').classList.toggle('on',scrollY>80),{passive:true});

// what we carry
const cats=[['Glass & hookah','glass','Water pipes, hand-blown art pieces, hookahs and shisha.','A clear glass water pipe held up in front of a shelf of glass'],
['Vapes & e-juice','vapes','Disposables, pod kits, mods, coils and e-juice. Contains nicotine.','Glass case filled with rows of boxed vapes'],
['Papers & wraps','papers','Cones, papers, wraps, trays and grinders.','Two jars of king size cones'],
['Torches & tools','torches','Torches, lighters, dab tools and replacement parts.','Torches on a glass shelf under neon signs'],
['Heady pieces','glass-art','One-of-a-kind glass from working artists.','Close view of a red and rainbow swirl art glass piece'],
['Hub merch','wall','Hoodies, tees, air fresheners and stickers.','Hub hoodie hanging above shelves of glass']];
$('#cats').innerHTML=cats.map((c,i)=>`<li><button data-i="${i}" aria-pressed="${!i}">${c[0].replace('&','&amp;')}</button></li>`).join('');
const pick=i=>{const c=cats[i];$('#cimg').src='images/'+c[1]+'.jpg';$('#cimg').alt=c[3];$('#ccap').textContent=c[2];document.querySelectorAll('#cats button').forEach((b,j)=>b.setAttribute('aria-pressed',i==j))};
$('#cats').onclick=e=>{const b=e.target.closest('button');if(b)pick(+b.dataset.i)};pick(0);

// stores, with live open or closed in Kansas City time
const p=new Intl.DateTimeFormat('en-US',{timeZone:'America/Chicago',hour:'numeric',minute:'numeric',hourCycle:'h23'}),h12=h=>(h%12||12)+(h<12?' AM':' PM');
function stores(){const t=p.formatToParts(new Date()),h=+t.find(x=>x.type=='hour').value+(+t.find(x=>x.type=='minute').value)/60;let n=0;
$('#sl').innerHTML=H.stores.map(s=>{const o=h>=s.open&&h<s.close;n+=o;const q=encodeURIComponent('The Hub Smoke Shop '+s.addr+' '+s.city);
return `<div class="st"><span class="n">${s.n}</span><h3>${s.name}${s.isNew?' <em>New</em>':''}</h3><div>${s.addr}<small>${s.city}</small></div><div><span class="op ${o?'y':''}">${o?'Open until '+h12(s.close):'Closed. Opens at '+h12(s.open)}</span><small>Daily ${h12(s.open)} to ${h12(s.close)}</small></div><div class="a"><a class="btn lime sm" href="https://www.google.com/maps/dir/?api=1&destination=${q}" aria-label="Directions to ${s.name}">Directions</a><a class="btn line sm" href="tel:${s.phone.replace(/-/g,'')}" aria-label="Call ${s.mainLine?'the main line about ':''}${s.name}">${s.mainLine?'Main line':'Call'}</a></div></div>`}).join('');
$('#now').textContent=n?(n==H.stores.length?'All six are open right now':n+' of 6 open right now'):'Closed right now. Doors open at '+h12(Math.min(...H.stores.map(s=>s.open)))}
stores();setInterval(stores,60000);
$('[name=home_store]').innerHTML='<option value="">Choose one</option>'+H.stores.map(s=>`<option value="${s.id}">${s.name}</option>`).join('');

// wheel
const N=H.prizes.length,A=360/N,col=['#3B1470','#FF3DDB','#0A0710','#FFFFFF','#D90B2E','#19D3E6'],ink=['#fff','#0A0710','#C4F026','#3B1470','#fff','#0A0710'],pt=(r,a)=>[r*Math.sin(a*Math.PI/180),-r*Math.cos(a*Math.PI/180)].map(x=>x.toFixed(1)).join(' ');
$('#wheel').innerHTML='<circle r="198" fill="#0A0710"/>'+H.prizes.map((z,i)=>`<path d="M0 0L${pt(188,i*A-A/2)}A188 188 0 0 1 ${pt(188,i*A+A/2)}Z" fill="${col[i%6]}"/><text transform="rotate(${i*A})" y="-134" fill="${ink[i%6]}">${z.short.split('\n').map((l,k)=>`<tspan x="0" dy="${k?24:0}">${l}</tspan>`).join('')}</text>`).join('');
let who={};
$('#cf').onsubmit=async e=>{e.preventDefault();const f=e.target,d=Object.fromEntries(new FormData(f)),er=f.querySelector('.err');er.textContent='';
const bad=(m,k)=>{er.textContent=m;f.elements[k].focus()};
if(!d.first_name.trim())return bad('Add your first name.','first_name');
if(!f.elements.email.value||!f.elements.email.checkValidity())return bad('Enter an email like name@example.com.','email');
if(!d.date_of_birth)return bad('Add your date of birth.','date_of_birth');
const b=d.date_of_birth.split('-').map(Number),n=new Date(),age=n.getFullYear()-b[0]-((n.getMonth()+1<b[1]||(n.getMonth()+1==b[1]&&n.getDate()<b[2]))?1:0);
if(!(age>=21&&age<120))return bad('The club is for adults 21 and over.','date_of_birth');
if(!d.home_store)return bad('Choose your store.','home_store');
if(!d.email_marketing)return bad('Check the box to join by email.','email_marketing');
who=d;f.hidden=true;f.style.display='none';const w=$('#won');w.hidden=false;w.innerHTML='<h3></h3><p>Hit the red button on the wheel.</p>';w.firstChild.textContent='You\'re in, '+d.first_name.trim()+'. Take your spin.';
const s=$('#spin');s.disabled=false;s.textContent='Spin';if(innerWidth<900)document.querySelector('.wheelbox').scrollIntoView({block:'center'});s.focus({preventScroll:true})};
$('#spin').onclick=()=>{const s=$('#spin');s.disabled=true;s.textContent='Good luck';const i=Math.floor(Math.random()*N);$('#wheel').style.transform=`rotate(${360*6-i*A}deg)`;
setTimeout(()=>{const z=H.prizes[i],st=H.stores.find(x=>x.id==who.home_store),code='HUB-'+Array.from({length:5},()=>'ABCDEFGHJKMNPQRSTUVWXYZ23456789'[Math.random()*31|0]).join('');
s.innerHTML='You<br>won';const w=$('#won');w.innerHTML='<h3></h3><b></b><p></p>';w.children[0].textContent='You won '+z.full;w.children[1].textContent=code;w.children[2].textContent='Show this code and your ID at '+st.name+', '+st.addr+'.';w.focus({preventScroll:true});w.scrollIntoView({block:'center'});
if(H.ghl.club)fetch(H.ghl.club,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...who,type:'club',source:'website',home_store_name:st.name,prize:z.full,prize_code:code,submitted_at:new Date().toISOString()})}).catch(()=>{})},matchMedia('(prefers-reduced-motion:reduce)').matches?100:5200)};
if(/[?&]tune\b/.test(location.search)){const t=document.createElement('script');t.src='tune.js';B.appendChild(t)}
})();
