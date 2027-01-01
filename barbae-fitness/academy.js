const C=BAE.courses;let c=C.find(x=>'#'+x.id===location.hash)||C[2],li=0;
const first=x=>{const i=x.lessons.findIndex((_,i)=>!done[x.id+i]);return i<0?0:i};
function lanes(){const f=document.activeElement&&document.activeElement.dataset.c;$('#lanes').innerHTML=C.map((x,i)=>laneHTML(x,i)).join('');document.querySelectorAll('.lane').forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===c.id));if(f)$(`.lane[data-c=${f}]`).focus({preventScroll:true})}
function list(){const n=count(c);$('#cn').textContent=c.n;$('#cs').textContent=`${n} of ${c.lessons.length} lessons finished`;
  $('#ll').innerHTML=c.lessons.map((l,i)=>`<li class="${done[c.id+i]?'dn':''}"><button type="button" data-i="${i}" aria-current="${i===li}"><span class="ck">${done[c.id+i]?'✓':''}</span><span>${l.t}</span><small>${openTo(c,i)?l.m+' min':'Locked'}</small></button></li>`).join('');
  const u=$('#un');if(n===c.lessons.length){u.style.display='';u.textContent='See your certificate'}else if(!openTo(c,1)){u.style.display='';u.textContent=c.access==='buy'?`Unlock ${c.n} for ${c.price}`:`Unlock with ${BAE.pass.name}`}else u.style.display='none'}
function lesson(){const l=c.lessons[li],v=$('#lv');v.pause();v.removeAttribute('src');v.style.display='none';$('#li').src=IM(l.i);$('#pl').style.display='';$('#smp').style.display='none';
  $('#lt').textContent=l.t;$('#lp').innerHTML=l.p.map(x=>`<li>${x}</li>`).join('');$('#la').innerHTML=`<b>Try this today:</b> ${l.a}`;
  $('#nt').value=mem.get('note-'+c.id+li,'');$('#fn').textContent=done[c.id+li]?(li<c.lessons.length-1?'Next lesson':'See your certificate'):'Finish lesson'}
function go(i){if(!openTo(c,i)){ask();return}li=i;lesson();list()}
function ask(){const b=c.access==='buy';$('#dh').textContent=b?`${c.n}, ${c.price}`:`${BAE.pass.name}, ${BAE.pass.price} ${BAE.pass.per}`;
  $('#dp').textContent=b?'One payment. You get every lesson in this lane plus the Slim Thicc e-book to download.':'Opens every members lane, including new lessons as Coach Cee adds them. Cancel any time.';$('#dn').textContent='This is a preview, so nothing is charged. Unlock it and look around.';$('#dl').showModal()}
$('#dg').onclick=()=>{own[c.access==='buy'?c.id:'pass']=1;mem.set('own',own);$('#dl').close();lanes();go(Math.max(1,first(c)))};
$('#lanes').onclick=e=>{const b=e.target.closest('.lane');if(!b)return;c=C.find(x=>x.id===b.dataset.c);history.replaceState(null,'','#'+c.id);const f=first(c);li=openTo(c,f)?f:0;lanes();lesson();list();$('#class').scrollIntoView()};
$('#ll').onclick=e=>{const b=e.target.closest('[data-i]');if(b)go(+b.dataset.i)};
$('#pl').onclick=()=>{const l=c.lessons[li],v=$('#lv');v.style.display='';v.src=BAE.video+`#t=${l.v[0]},${l.v[1]}`;v.muted=true;$('#pl').style.display='none';$('#smp').style.display='';v.play().catch(()=>{});v.ontimeupdate=()=>{if(v.currentTime>=l.v[1]||v.currentTime<l.v[0]-.3){v.currentTime=l.v[0];v.play().catch(()=>{})}}};
$('#fn').onclick=()=>{const last=li===c.lessons.length-1,was=done[c.id+li];done[c.id+li]=1;mem.set('done',done);lanes();
  if(count(c)===c.lessons.length&&(last||!was)){lesson();list();cert();return}
  const n=last?first(c):li+1;if(!openTo(c,n)){lesson();list();ask();return}go(n);$('#class').scrollIntoView()};
$('#nt').oninput=e=>mem.set('note-'+c.id+li,e.target.value);
function cert(){$('#cc').textContent=c.n;$('#nmi').value=mem.get('name','');$('#nmo').textContent=$('#nmi').value||'Your name';$('#cert').showModal()}
$('#nmi').oninput=e=>{mem.set('name',e.target.value);$('#nmo').textContent=e.target.value||'Your name'};
$('#prt').onclick=()=>print();
$('#un').onclick=()=>count(c)===c.lessons.length?cert():ask();
$('#pc').innerHTML=`${BAE.pass.price} <small>${BAE.pass.per}</small>`;
$('#pj').onclick=()=>{c=C[0];lanes();li=0;lesson();list();own.pass?$('#class').scrollIntoView():ask()};
li=openTo(c,first(c))?first(c):0;lanes();lesson();list();if(location.hash)addEventListener('load',()=>$('#class').scrollIntoView());
