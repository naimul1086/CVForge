// App shell, editor tools, undo/redo and gallery extras
const APPVIEWS=[['dashboard','grid','Overview'],['dashboard','file','My Resumes'],['templates','layers','Templates'],['ats','check','ATS Checker'],['export','down','Export & Backup'],['settings','gear','Settings']];
document.body.insertAdjacentHTML('afterbegin',`<aside id="side" aria-label="Sections"><div class="brand">${LOGO}<b>CVForge</b><button id="sidefold" aria-label="Collapse sidebar">${ICON.panel}</button></div>${APPVIEWS.map(([v,i,l])=>`<button data-side="${v}" data-label="${l}">${ICON[i]}<span>${l}</span></button>`).join('')}<p>Developed by Naimul Islam</p></aside>
<nav id="landnav" aria-label="Main"><button class="brand" data-nav="home">${LOGO}<b>CVForge</b></button><div><button data-scroll="features">Features</button><button data-scroll="templates-preview">Templates</button><button data-scroll="about">About</button></div><button id="landtheme">Theme</button><button class="on" data-nav="dashboard" id="start">Get Started</button></nav>`);
$('sidefold').onclick=()=>document.body.classList.toggle('folded');
$('landtheme').onclick=()=>$('theme').click();
const markSide=()=>{let first=true;for(const b of $('side').querySelectorAll('[data-side]')){const on=b.dataset.side===document.body.dataset.view&&(b.dataset.side!=='dashboard'||first);if(b.dataset.side==='dashboard')first=false;b.classList.toggle('now',on);on?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current')}};
new MutationObserver(markSide).observe(document.body,{attributes:true,attributeFilter:['data-view']});markSide();
document.addEventListener('click',e=>{const s=e.target.closest('[data-side]'),sc=e.target.closest('[data-scroll]'),fix=e.target.closest('[data-fix]'),set=e.target.closest('[data-set]');
if(s){const v=s.dataset.side;if(v!=='export')return go(v);go('editor');setTimeout(()=>$('export').open=true,60)}
if(sc)$(sc.dataset.scroll)?.scrollIntoView({behavior:'smooth'});
if(fix){go('editor');setTimeout(()=>{const id=fix.dataset.fix;if(id==='template')return $('tpl').focus();const el=form.querySelector(`details[data-id="${id}"]`);if(el){el.querySelector('summary').click();el.scrollIntoView({block:'start'})}},80)}
if(set){const a=set.dataset.set;if(a==='theme')$('theme').click();if(a==='bak')$('bak').click();if(a==='imp')$('file').click()}
if(e.target.id==='atsmatch'){jobText=$('atsjd').value;showKeywords()}
const ren=e.target.closest('[data-act=rename]');if(ren){const i=ren.closest('.card').querySelector('input');i.focus();i.select()}
if(e.target.closest('[data-new=blank]')&&defaultTpl()!=='classic')setTimeout(()=>{applyTemplate(d,TEMPLATES.find(t=>t.id===defaultTpl())||TEMPLATES[0]);redraw()},60)});
document.addEventListener('change',e=>{if(e.target.id==='atsprof'){select(store.list.find(p=>p.id===e.target.value));atsPage()}if(e.target.id==='deftpl'){try{localStorage.setItem('cvforge-default-tpl',e.target.value)}catch(err){}}});
// remember the last export
const give0=give;give=async function(ext,data,fixed){await give0(ext,data,fixed);try{localStorage.setItem('cvforge-lastexport',JSON.stringify({ext,at:Date.now()}))}catch(e){}};
// Undo and redo: snapshots of the open resume
let past=[],future=[],snap=JSON.stringify(d),owner=store.active,htimer;
const buttons=()=>{$('undo').disabled=!past.length;$('redo').disabled=!future.length};
const commit=()=>{clearTimeout(htimer);const now=JSON.stringify(d);if(owner!==store.active){owner=store.active;past=[];future=[];snap=now}else if(now!==snap){past.push(snap);if(past.length>60)past.shift();future=[];snap=now}buttons()};
const record=()=>{clearTimeout(htimer);htimer=setTimeout(commit,350)};
function travel(from,to){commit();if(!from.length)return;to.push(snap);snap=from.pop();const open=[...form.querySelectorAll('details[open]')].map(x=>x.dataset.id);d=clean(JSON.parse(snap));current().data=d;save();build(open);render();snap=JSON.stringify(d);clearTimeout(htimer);buttons()}
$('pname').parentElement.insertAdjacentHTML('afterbegin',`<button id="undo" aria-label="Undo">${ICON.undo}</button><button id="redo" aria-label="Redo">${ICON.redo}</button>`);
for(const ev of ['input','change','click'])document.addEventListener(ev,e=>{if(!e.target.closest?.('#undo,#redo'))record()});
$('undo').onclick=()=>travel(past,future);$('redo').onclick=()=>travel(future,past);buttons();
document.querySelector('header [data-nav=dashboard]').textContent='← Dashboard';
// section rail: completion and visibility marks
const marksRail=()=>{for(const b of form.querySelectorAll('#chips [data-jump]')){const k=b.dataset.jump,v=k==='personal'?d.name:names[k]||d.titles[k]?val(d,k):null;b.classList.toggle('done',v!==null&&!!v.trim());b.classList.toggle('off',d.hide.includes(k));b.classList.toggle('now',!!form.querySelector(`details[data-id="${k}"][open]`))}};
new MutationObserver(marksRail).observe($('paper'),{childList:true});form.addEventListener('toggle',marksRail,true);setTimeout(marksRail,0);
// export panel shows the resume being exported
$('export').addEventListener('toggle',()=>{const box=$('export').querySelector('.sheet');box.querySelector('.exhead')?.remove();if($('export').open)box.insertAdjacentHTML('afterbegin',`<div class="exhead"><div class="paper">${mini(d)}</div><div><b>Export resume</b><small>A4 · ${escHtml(TEMPLATES.find(t=>t.id===d.tpl).name)}</small><small>Bangla: PDF and DOCX. LaTeX needs XeLaTeX.</small></div></div>`)});
// gallery: category chips and grid or list view
const CATS={Professional:['classic','software','experienced','bigtech','impact','bdgeneral'],Modern:['minimal','fullstack','visual','ailab'],Minimal:['minimal','classic','ailab'],Creative:['visual','project','frontend'],Academic:['academic','research'],Executive:['executive','experienced'],Technology:['software','compact','backend','fullstack','frontend','android','bigtech','project'],Featured:['software','classic','graduate','bdgeneral']};
for(const t of TEMPLATES)for(const [c,ids] of Object.entries(CATS))if(ids.includes(t.id)&&!t.tags.includes(c))t.tags.push(c);
function galleryExtras(){if(!$('grid')||$('catbar'))return;$('grid').insertAdjacentHTML('beforebegin',`<div id="catbar" class="chips">${['All templates',...Object.keys(CATS)].map(c=>`<button data-cat="${c}">${c}</button>`).join('')}<span class="views"><button data-layout="grid">Grid view</button><button data-layout="list">List view</button></span></div>`)}
new MutationObserver(galleryExtras).observe($('site'),{childList:true,subtree:true});
$('site').addEventListener('click',e=>{const c=e.target.dataset.cat,l=e.target.dataset.layout;if(c){$('tag').value=c;$('tag').dispatchEvent(new Event('change'));for(const b of $('catbar').querySelectorAll('[data-cat]'))b.classList.toggle('on',b===e.target)}if(l)$('grid').classList.toggle('list',l==='list')});
if(['home','dashboard','ats','settings','templates'].includes(document.body.dataset.view))view();
