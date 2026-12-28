// Design tuning panel. Only loads when the page address ends in ?tune
// Sliders change the page live; "Copy settings" puts the numbers on the clipboard to send back.
(function(){
  const phone=()=>innerWidth<=640, mode=()=>phone()?'phone':'desktop';
  const px=(sel,prop)=>{const e=document.querySelector(sel);return e?Math.round(parseFloat(getComputedStyle(e)[prop])*10)/10:0};
  // each control: key, label, min, max, step, how to read the current value, the CSS it writes
  const C=[
    {k:'heroH1',l:()=>'Hero headline size',min:30,max:120,step:1,get:()=>px('#top h1','fontSize'),css:v=>`#top h1{font-size:${v}px!important}`},
    {k:'heroLogo',l:()=>'Hero logo width',min:220,max:1200,step:5,get:()=>px('#stage','width'),css:v=>`#top{--w:${v}px!important}#stage{min-width:0}`},
    {k:'heroSub',l:()=>'Hero supporting line size',min:13,max:28,step:0.5,get:()=>px('.sub','fontSize'),css:v=>`.sub{font-size:${v}px!important}`},
    {k:'h2',l:()=>'Section headline size',min:24,max:96,step:1,get:()=>px('#specials h2','fontSize'),css:v=>`section h2{font-size:${v}px!important}`},
    {k:'item',l:()=>'Menu item size',min:13,max:26,step:0.5,get:()=>px('.list .row b','fontSize'),css:v=>`.row b,.row .pr{font-size:${v}px!important}`},
    {k:'rowp',l:()=>'Space between menu items',min:4,max:32,step:1,get:()=>px('.list .row','paddingTop'),css:v=>`.row{padding-top:${v}px!important;padding-bottom:${v}px!important}`},
    {k:'gap',l:()=>'Space above and below sections',min:20,max:180,step:2,get:()=>px('#specials','paddingTop'),css:v=>`#specials,#club{padding-top:${v}px!important;padding-bottom:${v}px!important}`},
    {k:'logo',l:()=>'Header logo height',min:36,max:72,step:1,get:()=>px('#hd .logo img','height'),css:v=>`#hd .logo img{height:${v}px!important}`},
    {k:'rad',l:()=>'Button corner roundness',min:0,max:30,step:1,get:()=>px('.btn','borderTopLeftRadius'),css:v=>`.btn{border-radius:${v}px!important}`}
  ];
  const KEY='bb-tune-v1'; let saved={}; try{saved=JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){}
  const base={phone:{},desktop:{}}, val={phone:Object.assign({},saved.phone),desktop:Object.assign({},saved.desktop)}, edits=saved.edits||{};
  const st=document.createElement('style'); document.head.appendChild(st);
  const store=()=>{try{localStorage.setItem(KEY,JSON.stringify({phone:val.phone,desktop:val.desktop,edits}))}catch(e){}};
  function apply(){const m=mode();st.textContent=C.filter(c=>val[m][c.k]!=null).map(c=>c.css(val[m][c.k])).join('\n');if(window.fitHero)requestAnimationFrame(window.fitHero)}

  const ui=document.createElement('div'); ui.id='tune';
  ui.innerHTML=`<style>
#tune{position:fixed;z-index:10050;left:10px;top:96px;width:292px;max-height:calc(100vh - 230px);display:flex;flex-direction:column;background:rgba(15,14,19,.95);backdrop-filter:blur(10px);border:1.5px solid #A8DC2C;border-radius:16px;color:#fff;font:500 12px Rubik,system-ui,sans-serif;box-shadow:0 20px 60px rgba(0,0,0,.6)}
#tune.min{width:auto;max-height:none}#tune.min .tb,#tune.min .tf{display:none}
#tune .th{display:flex;align-items:center;gap:8px;padding:10px 12px;cursor:pointer;font-weight:700;letter-spacing:.12em;text-transform:uppercase;font-size:11px}
#tune .th i{font-style:normal;color:#A8DC2C}#tune .th span{margin-left:auto;color:#E4E2EA;font-weight:500;letter-spacing:.06em;text-transform:none}
#tune .tb{overflow-y:auto;padding:2px 12px 8px;display:grid;gap:9px}
#tune label{display:grid;gap:3px}#tune label div{display:flex;justify-content:space-between;gap:8px}#tune label b{color:#A8DC2C;font-weight:600}
#tune input[type=range]{width:100%;accent-color:#A8DC2C;margin:0}
#tune .tf{display:grid;grid-template-columns:1fr 1fr;gap:6px;padding:8px 12px 12px;border-top:1px solid rgba(255,255,255,.12)}
#tune button{all:unset;box-sizing:border-box;cursor:pointer;text-align:center;padding:9px 6px;border-radius:9px;font:700 11px Rubik,sans-serif;letter-spacing:.08em;text-transform:uppercase;background:rgba(255,255,255,.1)}
#tune button.go{background:#A8DC2C;color:#0F0E13;grid-column:1/-1}#tune button.on{background:#fff;color:#0F0E13}
#tune .msg{grid-column:1/-1;color:#E4E2EA;font-size:11px;line-height:1.4;min-height:15px}
body.tune-edit [data-te]{outline:1px dashed rgba(168,220,44,.7);outline-offset:3px;cursor:text}
@media(max-width:640px){#tune{left:6px;right:6px;top:auto;bottom:calc(var(--bar,190px) + 6px);width:auto;max-height:44vh}#tune.min{right:auto}}
</style>
<div class="th"><i>✦</i>Tune<span id="tmode"></span></div><div class="tb" id="tbody"></div>
<div class="tf"><button id="tedit">Edit text</button><button id="treset">Reset</button><button class="go" id="tcopy">Copy settings</button><div class="msg" id="tmsg"></div></div>`;
  document.body.appendChild(ui);
  const body=ui.querySelector('#tbody'), msg=ui.querySelector('#tmsg');
  ui.querySelector('.th').onclick=()=>ui.classList.toggle('min');

  function build(){const m=mode(); ui.querySelector('#tmode').textContent=(m==='phone'?'Phone':'Desktop')+' · '+innerWidth+'px';
    st.textContent=''; if(window.fitHero)window.fitHero();
    C.forEach(c=>{if(base[m][c.k]==null)base[m][c.k]=c.get()});
    apply();
    body.innerHTML=C.map(c=>{const v=val[m][c.k]!=null?val[m][c.k]:base[m][c.k];return `<label><div>${c.l()}<b id="tv-${c.k}">${v}</b></div><input type="range" data-k="${c.k}" min="${c.min}" max="${Math.max(c.max,v)}" step="${c.step}" value="${v}"></label>`}).join('')}
  body.addEventListener('input',e=>{const k=e.target.dataset.k;if(!k)return;const v=+e.target.value;val[mode()][k]=v;ui.querySelector('#tv-'+k).textContent=v;apply();store()});
  let lastMode=mode(); addEventListener('resize',()=>{if(mode()!==lastMode){lastMode=mode();build()}else ui.querySelector('#tmode').textContent=(lastMode==='phone'?'Phone':'Desktop')+' · '+innerWidth+'px'});

  // edit text in place
  const TXT='section h1,section h2,section h3,section p,.row b,.row small,.btn';
  const els=()=>[...document.querySelectorAll(TXT)].filter(e=>!e.closest('#tune,#sb-bar,dialog,#hd,#fab,.out')&&!e.querySelector('h1,h2,h3,p,li,form,input'));
  els().forEach((e,i)=>{e.dataset.te=i;e.dataset.orig=e.innerText.trim();if(edits[i]!=null&&edits[i].from===e.dataset.orig)e.innerText=edits[i].to});
  let editing=false;
  ui.querySelector('#tedit').onclick=ev=>{editing=!editing;ev.target.classList.toggle('on',editing);ev.target.textContent=editing?'Done editing':'Edit text';document.body.classList.toggle('tune-edit',editing);
    document.querySelectorAll('[data-te]').forEach(e=>{e.contentEditable=editing?'plaintext-only':'false'});msg.textContent=editing?'Tap any wording on the page and type over it.':''};
  document.addEventListener('click',e=>{if(editing&&e.target.closest('[data-te]')&&e.target.closest('a,button')){e.preventDefault();e.stopPropagation()}},true);
  document.addEventListener('input',e=>{const t=e.target.closest&&e.target.closest('[data-te]');if(!t)return;const now=t.innerText.trim();if(now===t.dataset.orig)delete edits[t.dataset.te];else edits[t.dataset.te]={from:t.dataset.orig,to:now};store();if(window.fitHero)window.fitHero()});

  ui.querySelector('#treset').onclick=()=>{val.phone={};val.desktop={};Object.keys(edits).forEach(k=>{const e=document.querySelector('[data-te="'+k+'"]');if(e)e.innerText=edits[k].from;delete edits[k]});store();build();msg.textContent='Back to the published design.'};
  ui.querySelector('#tcopy').onclick=()=>{const out=['BIGBACK TAKEOUT TUNE SETTINGS'];
    ['phone','desktop'].forEach(m=>{const ch=C.filter(c=>val[m][c.k]!=null&&val[m][c.k]!==base[m][c.k]);if(ch.length)out.push(m.toUpperCase()+': '+ch.map(c=>c.k+'='+val[m][c.k]+(base[m][c.k]!=null?' (was '+base[m][c.k]+')':'')).join(', '))});
    const ek=Object.keys(edits);if(ek.length)out.push('TEXT:',...ek.map(k=>'- "'+edits[k].from.replace(/\s+/g,' ')+'" -> "'+edits[k].to.replace(/\s+/g,' ')+'"'));
    if(out.length===1){msg.textContent='Nothing changed yet.';return}
    const text=out.join('\n');const done=()=>{msg.textContent='Copied. Paste it into the chat.'};
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(text).then(done,()=>fallback(text));else fallback(text);
    function fallback(t){const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;left:8px;right:8px;bottom:8px;height:40vh;z-index:10060;font:12px monospace';document.body.appendChild(a);a.select();try{document.execCommand('copy');a.remove();done()}catch(e){msg.textContent='Select the box of text and copy it, then tap it to close.';a.onblur=()=>a.remove()}}};
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>setTimeout(build,60));else build();
  addEventListener('load',()=>setTimeout(build,80));
})();
