(function(){
const $=s=>document.querySelector(s),H=window.HUB,B=document.body;
// age gate
const enter=()=>{B.classList.remove('dark');B.classList.add('lit');$('#gate').classList.add('off');$('#gate').inert=true;document.querySelectorAll('header,main,footer').forEach(e=>e.inert=false);setTimeout(()=>$('#gate').remove(),600)};
let ok=false;try{ok=sessionStorage.getItem('hub21')==='1'}catch(e){}
if(ok)enter();else{document.querySelectorAll('header,main,footer').forEach(e=>e.inert=true);$('#yes').focus()}
$('#yes').onclick=()=>{try{sessionStorage.setItem('hub21','1')}catch(e){}enter()};
$('#no').onclick=()=>{$('#gq').textContent='Come back when you\'re 21';document.querySelector('#gate .gb').remove();$('#gm').textContent='This site is for adults 21 and over.'};
addEventListener('scroll',()=>$('header').classList.toggle('on',scrollY>80),{passive:true});

// stores, with live open or closed in Kansas City time
const p=new Intl.DateTimeFormat('en-US',{timeZone:'America/Chicago',hour:'numeric',minute:'numeric',hourCycle:'h23'}),h12=h=>(h%12||12)+(h<12?' AM':' PM');
const dirs=s=>'https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent('The Hub Smoke Shop '+s.addr+' '+s.city);
function stores(){const t=p.formatToParts(new Date()),h=+t.find(x=>x.type=='hour').value+(+t.find(x=>x.type=='minute').value)/60;let n=0;
$('#sl').innerHTML=H.stores.map(s=>{const o=h>=s.open&&h<s.close;n+=o;
return `<li data-id="${s.id}"><h3>${s.name}${s.isNew?'<em>New</em>':''}</h3><p>${s.addr}, ${s.city.replace(/ \d+$/,'')}<br>${o?'Open until '+h12(s.close):'Closed, opens at '+h12(s.open)}</p><div class="a"><a href="${dirs(s)}" aria-label="Directions to ${s.name}">Directions</a><a href="tel:${s.phone.replace(/-/g,'')}" aria-label="Call ${s.mainLine?'the main line about ':''}${s.name}">${s.mainLine?'Call main line':'Call'}</a></div></li>`}).join('');
$('#now').textContent=n?(n==H.stores.length?'All six are open right now':n+' of 6 open right now'):'Closed right now. Doors open at '+h12(Math.min(...H.stores.map(s=>s.open)))}
stores();setInterval(stores,60000);
$('[name=home_store]').innerHTML='<option value="">Choose one</option>'+H.stores.map(s=>`<option value="${s.id}">${s.name}</option>`).join('');

// photo follows the Crossroads row
const sp=$('#sp'),ph=c=>{sp.src='images/'+(c?'crossroads':'storefront')+'.jpg';sp.alt=c?"The Hub's sign at 18th and Locust":"The Hub's lit sign over a store entrance at night"};
new Image().src='images/crossroads.jpg';
['mouseover','focusin'].forEach(v=>$('#sl').addEventListener(v,e=>{const l=e.target.closest('li');if(l)ph(l.dataset.id=='crossroads')}));

// rewards card fills in as they type
const F=$('#cf').elements;
$('#cf').oninput=()=>{$('#cf .err').textContent='';$('#cn').textContent=F.first_name.value.trim()||'Your name';const s=H.stores.find(x=>x.id==F.home_store.value);$('#cs').textContent=s?s.name:'Your store'};
$('#cf').onsubmit=async e=>{e.preventDefault();const f=e.target,d=Object.fromEntries(new FormData(f)),er=f.querySelector('.err');er.textContent='';
const bad=(m,k)=>{er.textContent=m;f.elements[k].focus()};
if(!d.first_name.trim())return bad('Add your first name.','first_name');
if(!f.elements.email.value||!f.elements.email.checkValidity())return bad('Enter an email like name@example.com.','email');
if(!d.date_of_birth)return bad('Add your date of birth.','date_of_birth');
const b=d.date_of_birth.split('-').map(Number),n=new Date(),age=n.getFullYear()-b[0]-((n.getMonth()+1<b[1]||(n.getMonth()+1==b[1]&&n.getDate()<b[2]))?1:0);
if(!(age>=21&&age<120))return bad('The club is for adults 21 and over.','date_of_birth');
if(!d.home_store)return bad('Choose your store.','home_store');
if(!d.email_marketing)return bad('Check the box to join by email.','email_marketing');
const st=H.stores.find(x=>x.id==d.home_store),code='HUB-'+Array.from({length:5},()=>'ABCDEFGHJKMNPQRSTUVWXYZ23456789'[Math.random()*31|0]).join('');
$('#co').textContent=H.welcome;$('#cc').textContent=code;$('#card').classList.add('on');f.hidden=true;
$('#ch').textContent='Welcome in, '+d.first_name.trim();$('#cl').textContent='Show this card and your ID at '+st.name+', '+st.addr+'.';
const a=$('#dir');a.href=dirs(st);a.hidden=false;$('#card').scrollIntoView({block:'center'});a.focus({preventScroll:true});
if(H.ghl.club)fetch(H.ghl.club,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...d,type:'club',source:'website',home_store_name:st.name,offer:H.welcome,offer_code:code,submitted_at:new Date().toISOString()})}).catch(()=>{})};
if(/[?&]tune\b/.test(location.search)){const t=document.createElement('script');t.src='tune.js';B.appendChild(t)}
})();
