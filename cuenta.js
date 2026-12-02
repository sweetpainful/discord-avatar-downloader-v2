/* Cuenta + Social para Avatar Studio. Cambia API por la URL de tu servicio en Render. */
(()=>{
const API='https://avatar-studio-api-kwaw.onrender.com';
const q=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const h=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
let TK=localStorage.getItem('tk'),ME=null;
const api=async(p,o={})=>{
  const r=await fetch(API+p,{method:o.method||'GET',headers:{'Content-Type':'application/json',...(TK?{Authorization:'Bearer '+TK}:{})},body:o.body?JSON.stringify(o.body):undefined});
  const d=await r.json().catch(()=>({}));if(!r.ok)throw new Error(d.error||'Error '+r.status);return d};
const need=()=>{if(TK&&ME)return true;alert('Inicia sesión primero.');go('cuenta');renderCuenta();return false};
const sbadges=l=>{const w=h('span','sbs');(l||[]).filter(x=>/^[\w-]+$/.test(x)).forEach(id=>{const i=new Image();i.src=`socialbagdes/${id}.png`;i.title=id;i.alt=id;i.onerror=()=>i.remove();w.appendChild(i)});return w};

/* estilos */
const st=document.createElement('style');st.textContent=`
input[type=password],textarea{flex:1;min-width:150px;padding:13px 15px;border-radius:14px;border:1px solid var(--line);background:#0e0e15;color:#fff;font:500 .95rem 'Plus Jakarta Sans',sans-serif;outline:0}
textarea{width:100%;min-height:84px;resize:vertical}
input[type=password]:focus,textarea:focus{border-color:var(--blurple);box-shadow:0 0 0 4px rgba(123,140,255,.2)}
.bgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(76px,1fr));gap:10px}
.bdg{aspect-ratio:1;border-radius:16px;background:var(--card2);border:1px solid var(--line);display:grid;place-items:center;overflow:hidden;font-size:.7rem;color:var(--mut)}
.bdg img{width:100%;height:100%;object-fit:contain;padding:8px;filter:grayscale(1);opacity:.25}
.bdg.on{border-color:#8b7bff;box-shadow:0 0 18px rgba(139,123,255,.35)}.bdg.on img{filter:none;opacity:1}
.sbs{display:inline-flex;gap:4px;margin-left:6px;vertical-align:middle}.sbs img{width:18px;height:18px;object-fit:contain}
.post .top2{display:flex;gap:12px;align-items:center}
.av{width:42px;height:42px;border-radius:50%;background:var(--g);display:grid;place-items:center;font-weight:800;color:#06060b;flex:none}
.pt{margin-top:12px;white-space:pre-wrap;word-break:break-word;line-height:1.55}
.pm{width:100%;max-height:520px;object-fit:contain;border-radius:18px;margin-top:12px;background:#000;display:block}
.acts{display:flex;gap:8px;margin-top:14px;flex-wrap:wrap}.acts .chip.on{background:var(--pink);border-color:var(--pink);color:#06060b}
.cms{margin-top:12px}.cm{padding:8px 12px;border-radius:12px;background:var(--card2);margin-top:6px;font-size:.88rem;word-break:break-word}.cm b{margin-right:6px}
.stories{display:flex;gap:14px;overflow-x:auto;padding:4px}
.sbub{flex:none;width:68px;text-align:center;font-size:.72rem;color:var(--mut);border:0;background:none;color:inherit}
.sbub i{display:grid;place-items:center;width:64px;height:64px;border-radius:50%;background:var(--g);padding:3px;margin-bottom:4px;overflow:hidden;font-style:normal;font-size:1.4rem}
.sbub i img,.sbub i video{width:100%;height:100%;border-radius:50%;object-fit:cover}
#sv{position:fixed;inset:0;z-index:60;background:rgba(0,0,0,.95);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;cursor:pointer}
#sv img,#sv video{max-width:92vw;max-height:80vh;border-radius:16px}`;
document.head.appendChild(st);

/* menú y secciones */
const nav=q('#nav');
[['cuenta','🔑','Cuenta'],['social','💬','Social']].forEach(([p,i,t])=>{
  const b=h('button');b.dataset.p=p;b.innerHTML=`<b>${i}</b>${t}`;
  b.onclick=()=>{go(p);history.replaceState(null,'','#'+p);p==='cuenta'?renderCuenta():loadSocial()};nav.appendChild(b);
  const s=h('section','page');s.id='p-'+p;q('.foot').before(s)});

/* ---------- CUENTA ---------- */
function renderCuenta(){
  const s=q('#p-cuenta');
  if(!TK||!ME){
    s.innerHTML=`<h1>Mi <em>cuenta</em></h1><p class="sub">Crea una cuenta o inicia sesión para publicar en la comunidad. Máximo 2 cuentas por conexión.</p>
    <div class="box"><div class="chips"><button class="chip sans on" data-m="login">Iniciar sesión</button><button class="chip sans" data-m="register">Crear cuenta</button></div>
    <div class="row" style="margin-top:14px"><input type="text" id="au" placeholder="Usuario" autocomplete="username" maxlength="20"><input type="password" id="ap" placeholder="Contraseña (8+ caracteres)" autocomplete="current-password"></div>
    <div class="row" style="margin-top:12px"><button class="pri" id="ago">Entrar</button></div><div class="err" id="aerr"></div></div>`;
    let mode='login';
    s.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{mode=b.dataset.m;s.querySelectorAll('[data-m]').forEach(x=>x.classList.toggle('on',x===b));q('#ago').textContent=mode==='login'?'Entrar':'Crear cuenta'});
    const run=async()=>{const b=q('#ago'),e=q('#aerr');e.classList.remove('on');b.textContent='Conectando… (puede tardar 30 s)';
      try{const d=await api('/'+mode,{method:'POST',body:{username:q('#au').value,password:q('#ap').value}});TK=d.token;ME=d.user;localStorage.setItem('tk',TK);renderCuenta()}
      catch(x){e.textContent=x.message;e.classList.add('on');b.textContent=mode==='login'?'Entrar':'Crear cuenta'}};
    q('#ago').onclick=run;q('#ap').onkeydown=e=>{if(e.key==='Enter')run()};return}
  const own=new Set(ME.badges);
  s.innerHTML=`<h1>Hola, <em>${esc(ME.username)}</em></h1><p class="sub">Cuenta creada el ${new Date(ME.created).toLocaleDateString('es',{year:'numeric',month:'long',day:'numeric'})}.</p>
  <div class="box"><h2>Perfil <span id="sb"></span></h2><label>Biografía</label><div class="row" style="margin-top:8px"><input type="text" id="bio" maxlength="160" placeholder="Cuéntales algo a quienes te busquen" value="${esc(ME.bio)}"><button class="sec" id="bsv">Guardar</button></div>
  <div class="row" style="margin-top:12px"><button class="sec" id="lo">Cerrar sesión</button></div></div>
  <div class="box"><h2>Insignias</h2><p class="hint">${own.size} de 42 desbloqueadas</p><div class="bgrid" id="bg"></div></div>`;
  q('#sb').appendChild(sbadges(ME.social));
  const g=q('#bg');for(let n=1;n<=42;n++){const id='b'+String(n).padStart(2,'0'),d=h('div','bdg'+(own.has(id)?' on':'')),i=new Image();i.src=`bagdes/${id}.png`;i.alt=id;i.onerror=()=>{i.remove();d.textContent=n};d.appendChild(i);g.appendChild(d)}
  q('#bsv').onclick=async e=>{try{ME=await api('/me',{method:'PUT',body:{bio:q('#bio').value}});e.target.textContent='¡Guardado!';setTimeout(()=>e.target.textContent='Guardar',1300)}catch(x){alert(x.message)}};
  q('#lo').onclick=()=>{TK=ME=null;localStorage.removeItem('tk');renderCuenta()};
}

/* ---------- SOCIAL ---------- */
async function up(f){
  if(!/^(image|video)\//.test(f.type))throw new Error('Solo fotos, videos o gifs');
  const lim=f.type.startsWith('video')?50:10;if(f.size>lim*1048576)throw new Error('Máximo '+lim+' MB');
  const g=await api('/sign-upload'),fd=new FormData();
  fd.append('file',f);fd.append('api_key',g.key);fd.append('timestamp',g.timestamp);fd.append('folder',g.folder);fd.append('signature',g.signature);
  const r=await fetch(`https://api.cloudinary.com/v1_1/${g.cloud}/auto/upload`,{method:'POST',body:fd}),d=await r.json();
  if(!r.ok)throw new Error((d.error&&d.error.message)||'No se pudo subir el archivo');
  return{url:d.secure_url,type:d.resource_type==='video'?'video':'image'}}
const mediaEl=m=>{let e;if(m.type==='video'){e=h('video','pm');e.src=m.url;e.controls=true;e.preload='metadata'}else{e=new Image();e.className='pm';e.src=m.url;e.loading='lazy';e.alt=''}return e};
function who(a,by){const w=h('div');const b=h('b',null,a?a.username:by);w.append(b,sbadges(a&&a.social));return w}

function card(p){
  const c=h('div','box post'),t=h('div','top2'),nm=p.author?p.author.username:p.by;
  const info=who(p.author,p.by);info.appendChild(h('div','mut',new Date(p.t).toLocaleString('es')));
  t.append(h('div','av',nm[0].toUpperCase()),info);c.appendChild(t);
  if(p.text)c.appendChild(h('div','pt',p.text));(p.media||[]).forEach(m=>c.appendChild(mediaEl(m)));
  const ac=h('div','acts'),lk=h('button','chip sans'+(p.liked?' on':''),(p.liked?'♥ ':'♡ ')+p.likes),cm=h('button','chip sans','💬 '+p.comments),sh=h('button','chip sans','↗ Compartir'),cb=h('div','cms');cb.hidden=true;
  lk.onclick=async()=>{if(!need())return;try{const d=await api(`/posts/${p.id}/like`,{method:'POST'});lk.textContent=(d.liked?'♥ ':'♡ ')+d.likes;lk.classList.toggle('on',d.liked)}catch(x){alert(x.message)}};
  sh.onclick=async()=>{const u=location.origin+location.pathname+'#social',tx=(p.text||'Mira esta publicación').slice(0,100);
    try{if(navigator.share)await navigator.share({title:'Avatar Studio',text:tx,url:u});else{await navigator.clipboard.writeText(u);sh.textContent='¡Enlace copiado!';setTimeout(()=>sh.textContent='↗ Compartir',1300)}}catch{}};
  cm.onclick=async()=>{cb.hidden=!cb.hidden;if(cb.hidden||cb.dataset.l)return;cb.dataset.l=1;cb.textContent='Cargando…';
    try{const l=await api(`/posts/${p.id}/comments`);cb.textContent='';const lst=h('div');l.forEach(x=>{const d=h('div','cm');d.append(h('b',null,x.by),document.createTextNode(x.text));lst.appendChild(d)});cb.appendChild(lst);
      const r=h('div','row');r.style.marginTop='8px';const i=h('input');i.type='text';i.placeholder='Escribe un comentario…';i.maxLength=300;const b=h('button','sec','Enviar');
      b.onclick=async()=>{if(!need()||!i.value.trim())return;try{const x=await api(`/posts/${p.id}/comments`,{method:'POST',body:{text:i.value}});const d=h('div','cm');d.append(h('b',null,x.by),document.createTextNode(x.text));lst.appendChild(d);i.value='';cm.textContent='💬 '+(++p.comments)}catch(e){alert(e.message)}};
      r.append(i,b);cb.appendChild(r)}catch(x){cb.textContent=x.message;delete cb.dataset.l}};
  ac.append(lk,cm,sh);
  if(ME&&p.by===ME.username.toLowerCase()){const d=h('button','chip sans','🗑 Borrar');d.onclick=async()=>{if(!confirm('¿Borrar esta publicación?'))return;try{await api('/posts/'+p.id,{method:'DELETE'});c.remove()}catch(x){alert(x.message)}};ac.appendChild(d)}
  c.append(ac,cb);return c}

function viewStory(s){
  const v=h('div');v.id='sv';v.append(h('b',null,s.by),mediaEl({...s}));const m=v.querySelector('.pm');m.className='';if(s.type==='video'){m.autoplay=true;m.controls=false;m.onended=()=>v.remove()}
  v.onclick=()=>v.remove();document.body.appendChild(v);if(s.type!=='video')setTimeout(()=>v.remove(),6000)}

async function loadStories(){
  const box=q('#st');if(!box)return;
  try{const l=await api('/stories');box.textContent='';
    if(!l.length)box.appendChild(h('span','mut','Nadie ha subido historias en las últimas 24 horas.'));
    l.forEach(s=>{const b=h('button','sbub'),i=h('i');if(s.type==='video')i.textContent='🎬';else{const im=new Image();im.src=s.url;im.alt='';i.appendChild(im)}b.append(i,h('div',null,s.by));b.onclick=()=>viewStory(s);box.appendChild(b)})}
  catch(x){box.textContent='No se pudieron cargar las historias.'}}

async function loadFeed(){
  const box=q('#feed');box.textContent='';box.appendChild(h('p','mut','Cargando… (la primera vez puede tardar 30 s)'));
  try{const l=await api('/feed');box.textContent='';if(!l.length)box.appendChild(h('p','mut','Todavía no hay publicaciones. ¡Haz la primera!'));l.forEach(p=>box.appendChild(card(p)))}
  catch(x){box.textContent='';box.appendChild(h('p','mut','No se pudo conectar con el servidor.'))}}

function loadSocial(){
  const s=q('#p-social');
  s.innerHTML=`<h1>Comunidad <em>social</em></h1><p class="sub">Publica fotos, videos, gifs y mensajes. Las historias duran 24 horas.</p>
  <div class="box"><h2>Historias</h2><div class="stories" id="st"></div></div>
  <div class="box" id="comp"></div><div id="feed"></div>`;
  const c=q('#comp');
  if(!TK||!ME){c.innerHTML='<p class="mut">Inicia sesión para publicar, dar like y comentar.</p>';const b=h('button','pri','Ir a mi cuenta');b.style.marginTop='12px';b.onclick=()=>{go('cuenta');renderCuenta()};c.appendChild(b)}
  else{c.innerHTML=`<textarea id="pt" maxlength="1000" placeholder="¿Qué quieres compartir?"></textarea><div class="row" style="margin-top:10px"><input type="file" id="pf" accept="image/*,video/*" style="padding:10px"></div>
    <div class="row" style="margin-top:12px"><button class="pri" id="pp">Publicar</button><button class="sec" id="ps">Subir como historia</button></div><div class="err" id="perr"></div>`;
    const go2=async(story)=>{const e=q('#perr'),f=q('#pf').files[0],tx=q('#pt').value.trim();e.classList.remove('on');
      const bt=story?q('#ps'):q('#pp'),o=bt.textContent;bt.textContent='Subiendo…';
      try{if(story&&!f)throw new Error('Elige una foto o video para la historia');const m=f?await up(f):null;
        if(story)await api('/stories',{method:'POST',body:m});else await api('/posts',{method:'POST',body:{text:tx,media:m?[m]:[]}});
        q('#pt').value='';q('#pf').value='';story?loadStories():loadFeed()}
      catch(x){e.textContent=x.message;e.classList.add('on')}bt.textContent=o};
    q('#pp').onclick=()=>go2(false);q('#ps').onclick=()=>go2(true)}
  loadStories();loadFeed()}

/* inicio */
if(TK)api('/me').then(u=>{ME=u}).catch(()=>{TK=null;localStorage.removeItem('tk')});
const H=location.hash;if(H==='#cuenta'){go('cuenta');renderCuenta()}else if(H==='#social'){go('social');loadSocial()}
})();
