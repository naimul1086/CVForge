// App shell, independent sidebar routes, pinned theme toggles, hero auto-scroll banner, export modal close, editor tools, undo/redo and gallery extras
const APPVIEWS=[
  ['dashboard','grid','Overview'],
  ['resumes','file','My Resumes'],
  ['templates','layers','Templates'],
  ['ats','check','ATS Checker'],
  ['export','down','Export & Backup'],
  ['settings','gear','Settings']
];

// Apply saved UI accent color and density presets immediately
try{
  const acc=localStorage.getItem('cvforge-accent');
  if(acc&&['obsidian','cobalt','emerald','crimson'].includes(acc))document.documentElement.dataset.accent=acc;
  const den=localStorage.getItem('cvforge-density');
  if(den==='compact')document.documentElement.dataset.density='compact';
}catch(e){}

document.body.insertAdjacentHTML('afterbegin',`
<div id="mobnav" aria-label="Mobile header">
  <button type="button" class="brand" data-nav="home">${LOGO}<b>CVForge</b></button>
  <button type="button" id="mobtheme" class="iconbtn" aria-label="Toggle theme"></button>
</div>
<aside id="side" aria-label="App navigation">
  <div class="brand">${LOGO}<b>CVForge</b><button id="sidefold" aria-label="Collapse sidebar" title="Collapse sidebar">${ICON.panel}</button></div>
  <div class="sidelinks">
    ${APPVIEWS.map(([v,i,l])=>`<button type="button" data-side="${v}" data-label="${l}">${ICON[i]}<span>${l}</span></button>`).join('')}
  </div>
  <div class="sidefoot">
    <button type="button" id="sidetheme" class="iconbtn" aria-label="Toggle theme"></button>
    <p>Developed by Naimul Islam</p>
  </div>
</aside>
<nav id="landnav" aria-label="Main">
  <button type="button" class="brand" data-nav="home">${LOGO}<b>CVForge</b></button>
  <div class="landlinks" id="landlinks">
    <button type="button" data-scroll="features">Features</button>
    <button type="button" data-scroll="templates-preview">Templates</button>
    <button type="button" data-scroll="ats-preview">ATS Check</button>
    <button type="button" data-scroll="about">About</button>
  </div>
  <div class="landactions">
    <button type="button" id="landtheme" class="iconbtn" aria-label="Toggle theme"></button>
    <button type="button" class="on" data-nav="dashboard" id="start">${ICON.grid}<span>Dashboard</span></button>
    <button type="button" id="landmenu" class="iconbtn" aria-label="Menu" aria-expanded="false">${ICON.menu}</button>
  </div>
</nav>`);

$('sidefold').onclick=()=>document.body.classList.toggle('folded');
for(const id of ['landtheme','sidetheme','mobtheme'])$(id).onclick=()=>$('theme').click();
$('landmenu').onclick=()=>{
  const open=$('landnav').classList.toggle('open');
  $('landmenu').setAttribute('aria-expanded',open);
  $('landmenu').innerHTML=open?ICON.close:ICON.menu;
};
if(typeof syncThemeIcons==='function')syncThemeIcons();

// Active sidebar & mobile dock highlighting strictly tied to independent route
const markNav=()=>{
  const v=document.body.dataset.view;
  for(const b of $('side').querySelectorAll('[data-side]')){
    const on=b.dataset.side===v;
    b.classList.toggle('now',on);
    on?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current');
  }
  const dock=$('dock');
  if(dock){
    for(const b of dock.querySelectorAll('[data-nav]')){
      const on=b.dataset.nav===v;
      b.classList.toggle('now',on);
      on?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current');
    }
  }
};
new MutationObserver(markNav).observe(document.body,{attributes:true,attributeFilter:['data-view']});
markNav();

// Auto-scrolling hero banner controller
let hbIndex=0,hbTimer=null,hbPaused=false;
const hbShow=idx=>{
  const box=$('hbanner');if(!box)return;
  const slides=box.querySelectorAll('.hbslide'),dots=box.querySelectorAll('[data-hbdot]');
  hbIndex=(idx+slides.length)%slides.length;
  slides.forEach((s,i)=>s.classList.toggle('now',i===hbIndex));
  dots.forEach((dt,i)=>{dt.classList.toggle('now',i===hbIndex);dt.setAttribute('aria-selected',i===hbIndex)});
};
const hbStart=()=>{
  clearInterval(hbTimer);
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  hbTimer=setInterval(()=>{if(!hbPaused&&document.body.dataset.view==='home'&&$('hbanner'))hbShow(hbIndex+1)},4600);
};
new MutationObserver(()=>{if($('hbanner')){hbShow(hbIndex);hbStart()}}).observe($('site'),{childList:true});
document.addEventListener('pointerenter',e=>{if(e.target.closest?.('#hbanner'))hbPaused=true},true);
document.addEventListener('pointerleave',e=>{if(e.target.closest?.('#hbanner'))hbPaused=false},true);
hbStart();

document.addEventListener('click',e=>{
  const hb=e.target.closest('[data-hb]'),hd=e.target.closest('[data-hbdot]');
  if(hb){hbShow(hbIndex+(+hb.dataset.hb));hbStart();return}
  if(hd){hbShow(+hd.dataset.hbdot);hbStart();return}
  const s=e.target.closest('[data-side]'),sc=e.target.closest('[data-scroll]'),fix=e.target.closest('[data-fix]'),set=e.target.closest('[data-set]');
  if(s){
    const v=s.dataset.side;
    if(v==='export')return openExportModal();
    return go(v);
  }
  if(sc){
    $('landnav').classList.remove('open');
    $('landmenu').innerHTML=ICON.menu;
    $('landmenu').setAttribute('aria-expanded','false');
    $(sc.dataset.scroll)?.scrollIntoView({behavior:'smooth'});
    return;
  }
  if(fix){
    go('editor');
    setTimeout(()=>{
      const id=fix.dataset.fix;
      if(id==='template')return $('tpl').focus();
      const el=form.querySelector(`details[data-id="${id}"]`);
      if(el){el.querySelector('summary').click();el.scrollIntoView({block:'start'})}
    },80);
  }
  if(set){
    const a=set.dataset.set;
    if(a==='theme')$('theme').click();
    if(a==='bak')$('bak').click();
    if(a==='imp')$('file').click();
  }
  const ap=e.target.closest('[data-accent-pick]');
  if(ap){
    const val=ap.dataset.accentPick;
    if(val==='orange')delete document.documentElement.dataset.accent;
    else document.documentElement.dataset.accent=val;
    try{localStorage.setItem('cvforge-accent',val)}catch(err){say('Could not save accent preference in browser storage.')}
    for(const b of document.querySelectorAll('[data-accent-pick]')){
      const on=b.dataset.accentPick===val;
      b.classList.toggle('now',on);
      b.setAttribute('aria-pressed',on);
    }
    return;
  }
  const dp=e.target.closest('[data-density-pick]');
  if(dp){
    const val=dp.dataset.densityPick;
    if(val==='compact')document.documentElement.dataset.density='compact';
    else delete document.documentElement.dataset.density;
    try{localStorage.setItem('cvforge-density',val)}catch(err){say('Could not save density preference in browser storage.')}
    for(const b of document.querySelectorAll('[data-density-pick]')){
      const on=b.dataset.densityPick===val;
      b.classList.toggle('on',on);
      b.setAttribute('aria-pressed',on);
    }
    return;
  }
  if(e.target.closest('#atsmatch')){jobText=$('atsjd').value;showKeywords()}
  const ren=e.target.closest('[data-act=rename]');
  if(ren){const i=ren.closest('.card').querySelector('.rname');if(i){i.focus();i.select()}}
  if(e.target.closest('[data-new=blank]')&&defaultTpl()!=='classic')setTimeout(()=>{applyTemplate(d,TEMPLATES.find(t=>t.id===defaultTpl())||TEMPLATES[0]);redraw()},60);
});

document.addEventListener('change',e=>{
  if(e.target.id==='atsprof'){select(store.list.find(p=>p.id===e.target.value));atsPage()}
  if(e.target.id==='deftpl'){try{localStorage.setItem('cvforge-default-tpl',e.target.value)}catch(err){say('Could not save default template in browser storage.')}}
});

// Remember the last export
const give0=give;give=async function(ext,data,fixed){await give0(ext,data,fixed);try{localStorage.setItem('cvforge-lastexport',JSON.stringify({ext,at:Date.now()}))}catch(e){}};

// Undo and redo: snapshots of the open resume
let past=[],future=[],snap=JSON.stringify(d),owner=store.active,htimer;
const syncUndoOwner=()=>{clearTimeout(htimer);if(owner!==store.active){owner=store.active;past=[];future=[];snap=JSON.stringify(d);buttons()}};
const buttons=()=>{$('undo').disabled=!past.length;$('redo').disabled=!future.length};
const commit=()=>{clearTimeout(htimer);const now=JSON.stringify(d);if(owner!==store.active){owner=store.active;past=[];future=[];snap=now}else if(now!==snap){past.push(snap);if(past.length>60)past.shift();future=[];snap=now}buttons()};
const record=()=>{clearTimeout(htimer);htimer=setTimeout(commit,350)};
const scheduleUndo=record;
function travel(from,to){commit();if(!from.length)return;to.push(snap);snap=from.pop();const open=[...form.querySelectorAll('details[open]')].map(x=>x.dataset.id);d=clean(JSON.parse(snap));if(current())current().data=d;save();build(open);render();snap=JSON.stringify(d);clearTimeout(htimer);buttons()}
$('pname').parentElement.insertAdjacentHTML('afterbegin',`<button type="button" id="undo" class="iconbtn" aria-label="Undo" title="Undo">${ICON.undo}</button><button type="button" id="redo" class="iconbtn" aria-label="Redo" title="Redo">${ICON.redo}</button>`);
for(const ev of ['input','change','click'])document.addEventListener(ev,e=>{if(!e.target.closest?.('#undo,#redo'))record()});
$('undo').onclick=()=>travel(past,future);$('redo').onclick=()=>travel(future,past);buttons();

// Editor toolbar matching icons (single clean line + overflow items inside 3-bar menu)
const dashNav=document.querySelector('header [data-nav=dashboard]');
const tplNav=document.querySelector('header [data-nav=templates]');
const matchBtn=$('match'),checkBtn=$('check');
if(dashNav){dashNav.innerHTML=`${ICON.arrowLeft}<span>Dashboard</span>`;dashNav.title='Back to Dashboard';dashNav.setAttribute('aria-label','Back to Dashboard')}
if(tplNav)tplNav.innerHTML=`${ICON.layers}<span>Templates</span>`;
if(matchBtn)matchBtn.innerHTML=`${ICON.target}<span>Match job</span>`;
if(checkBtn)checkBtn.innerHTML=`${ICON.check}<span>ATS Check</span><em id="atslive" class="atslive" aria-label="Live ATS score">0</em>`;
$('theme').classList.add('iconbtn');

// Live ATS score badge inside editor toolbar & overflow menu
const updateAtsLive=()=>{
  const sc=report(d).score,cls=sc>=75?'ok':sc>=50?'warn':'bad';
  const el=$('atslive');
  if(el){el.textContent=sc;el.className='atslive '+cls;el.title=`ATS score: ${sc}/100`}
  const ov=$('more')?.querySelector('.ov-ats');
  if(ov){ov.textContent=sc;ov.className='atslive ov-ats '+cls}
};
new MutationObserver(updateAtsLive).observe($('paper'),{childList:true});
document.addEventListener('input',()=>setTimeout(updateAtsLive,0));
document.addEventListener('change',()=>setTimeout(updateAtsLive,0));
setTimeout(updateAtsLive,0);

// Add overflow mirror shortcuts inside the 3-bar More menu (visible whenever items collapse off the 1-line bar)
const mq=$('more')?.querySelector('.more-quick');
if(mq){
  mq.insertAdjacentHTML('beforeend',`
    <button type="button" class="ov-nav" data-nav="dashboard">${ICON.arrowLeft}<span>Dashboard</span></button>
    <button type="button" class="ov-tpl" data-nav="templates">${ICON.layers}<span>Templates gallery</span></button>
    <button type="button" class="ov-tool" data-trigger="match">${ICON.target}<span>Match a job</span></button>
    <button type="button" class="ov-tool" data-trigger="check">${ICON.check}<span>ATS Check</span><em class="atslive ov-ats">0</em></button>
    <button type="button" class="ov-exp" data-trigger="export">${ICON.down}<span>Export & Backup</span></button>
    <button type="button" class="ov-kbd" data-trigger="kbd">${ICON.keyboard}<span>Keyboard shortcuts</span></button>
  `);
  mq.addEventListener('click',e=>{
    const tr=e.target.closest('[data-trigger]')?.dataset.trigger;
    if(!tr)return;
    if($('more'))$('more').open=false;
    if(tr==='match')$('match').click();
    if(tr==='check')$('check').click();
    if(tr==='export'&&$('export'))$('export').open=true;
    if(tr==='kbd'&&typeof openKbd==='function')openKbd();
  });
}

// Place Theme button between Export and the 3-bar More button inside the right-pinned Files group
const filesGrp=head.querySelector('.grp[aria-label="Files"]');
const moreGrp=$('more')?.parentElement;
if(filesGrp&&moreGrp){
  filesGrp.insertBefore($('theme'),moreGrp);
}
if(tplNav&&mq){
  tplNav.classList.add('nav-tpl-inline');
}

// Section rail: completion, section count progress bar, and dismissible quick-start guide
let guideDismissed=new Set();
const syncQuickGuide=pct=>{
  const box=form.querySelector('#qguide');
  const shouldShow=document.body.dataset.view==='editor'&&pct<25&&!guideDismissed.has(store.active);
  if(!shouldShow){box?.remove();return}
  if(box)return;
  const anchor=form.querySelector('#chips');
  const html=`<div id="qguide" class="qguide" role="region" aria-label="Quick start guide">
    <div class="qguide-hd"><b>${ICON.tip} Quick start</b><button type="button" class="iconbtn" data-qact="dismiss" aria-label="Dismiss guide">${ICON.close}</button></div>
    <p>Jump straight into the 3 essentials to build a strong ATS-ready resume.</p>
    <div class="qguide-steps">
      <button type="button" data-jump="personal">1. Contact info</button>
      <button type="button" data-jump="summary">2. Summary</button>
      <button type="button" data-jump="work">3. Experience</button>
      <button type="button" data-qact="sample">${ICON.file} Load sample</button>
    </div>
  </div>`;
  if(anchor)anchor.insertAdjacentHTML('afterend',html);
  else form.insertAdjacentHTML('afterbegin',html);
};
form.addEventListener('click',e=>{
  const qa=e.target.closest('[data-qact]')?.dataset.qact;
  if(!qa)return;
  if(qa==='dismiss'){guideDismissed.add(store.active);form.querySelector('#qguide')?.remove()}
  if(qa==='sample'){
    if(!twice(e.target.closest('[data-qact]'),'qsample'))return;
    const tplKeep=d.tpl;
    d=clean(sample());
    d.tpl=tplKeep;
    current().data=d;
    save();build(['personal']);render();
  }
});
const CORE_SECS=['personal','summary','skills','work','projects','education'];
const syncMobStepper=()=>{
  const box=form.querySelector('#mobstepper');
  const secs=[...form.querySelectorAll('details[data-id]')];
  const dp=$('dockprev'),dn=$('docknext');
  const inPv=document.body.classList.contains('pv');
  if(inPv){
    const curTpl=TEMPLATES.find(x=>x.id===d.tpl)?.name||'Layout';
    if(dp){dp.disabled=false;dp.title=`Previous layout (current: ${curTpl})`;dp.querySelector('span').textContent='Layout'}
    if(dn){dn.disabled=false;dn.title=`Next layout (current: ${curTpl})`;dn.querySelector('span').textContent='Layout'}
  }
  if(!secs.length)return;
  let idx=secs.findIndex(x=>x.open);
  if(idx<0){idx=0;secs[0].open=true}
  const cur=secs[idx],prev=secs[idx-1],next=secs[idx+1],rem=secs.length-1-idx;
  const shortName=el=>el?el.querySelector('summary')?.textContent.replace(' (hidden)','').trim()||'':'';
  const cnt=$('stepcount'),remEl=$('steprem'),jmp=$('stepjump');
  if(cnt)cnt.textContent=`Step ${idx+1} of ${secs.length}`;
  if(remEl)remEl.textContent=rem?`${rem} left`:'Last step';
  if(jmp&&cur)jmp.value=cur.dataset.id;
  if(!inPv){
    if(dp){
      dp.disabled=!prev;
      dp.title=prev?`Previous: ${shortName(prev)}`:'Start';
      dp.querySelector('span').textContent='Prev';
    }
    if(dn){
      dn.disabled=!next;
      dn.title=next?`Next: ${shortName(next)}`:'Final step';
      dn.querySelector('span').textContent=next?'Next':'Done';
    }
  }
};
const goStep=targetId=>{
  const el=form.querySelector(`details[data-id="${targetId}"]`);if(!el)return;
  if(document.body.classList.contains('pv'))$('tab')?.click();
  el.open=true;
  if(typeof only==='function')only(el);
  if(el.classList.contains('tool')&&typeof opened!=='undefined')opened.add(targetId);
  syncMobStepper();
  window.scrollTo({top:0,behavior:'smooth'});
};
document.addEventListener('click',e=>{
  const stBtn=e.target.closest('[data-step]');
  if(!stBtn)return;
  if(document.body.classList.contains('pv')){
    const dir=+stBtn.dataset.step;
    const navBtn=$('pvtplbar')?.querySelector(`[data-tplnav="${dir}"]`);
    if(navBtn)navBtn.click();
    else if(typeof switchTplTo==='function'){
      const curIdx=TEMPLATES.findIndex(x=>x.id===d.tpl);
      switchTplTo(TEMPLATES[(curIdx+dir+TEMPLATES.length)%TEMPLATES.length].id);
    }
    syncMobStepper();
    return;
  }
  if(stBtn.disabled)return;
  const secs=[...form.querySelectorAll('details[data-id]')];if(!secs.length)return;
  let idx=secs.findIndex(x=>x.open);if(idx<0)idx=0;
  const nextIdx=Math.max(0,Math.min(secs.length-1,idx+(+stBtn.dataset.step)));
  goStep(secs[nextIdx].dataset.id);
});
form.addEventListener('change',e=>{
  if(e.target.id==='stepjump')goStep(e.target.value);
});
const marksRail=()=>{
  let doneCnt=0,totalCnt=0;
  for(const b of form.querySelectorAll('#chips [data-jump]')){
    const k=b.dataset.jump,v=k==='personal'?d.name:names[k]||d.titles[k]?val(d,k):null;
    const isDone=v!==null&&!!v.trim();
    const isOff=d.hide.includes(k);
    b.classList.toggle('done',isDone);
    b.classList.toggle('off',isOff);
    b.classList.toggle('now',!!form.querySelector(`details[data-id="${k}"][open]`));
    if(CORE_SECS.includes(k)){totalCnt++;if(isDone&&!isOff)doneCnt++}
  }
  const pct=totalCnt?Math.round(100*doneCnt/totalCnt):0;
  const meter=form.querySelector('#chips .meter i'),pctTxt=form.querySelector('#chips .chips-hd span');
  const mbar=form.querySelector('#chips .meter');
  if(meter)meter.style.width=pct+'%';
  if(mbar)mbar.setAttribute('aria-valuenow',pct);
  if(pctTxt)pctTxt.textContent=totalCnt?`${doneCnt}/${totalCnt} · ${pct}%`:`${pct}%`;
  syncQuickGuide(pct);
  syncMobStepper();
};
new MutationObserver(marksRail).observe($('paper'),{childList:true});
new MutationObserver(syncMobStepper).observe(form,{childList:true});
form.addEventListener('toggle',marksRail,true);
setTimeout(marksRail,0);

// Export modal header with thumbnail + Close (×) icon button
$('export').addEventListener('toggle',()=>{
  const box=$('export').querySelector('.sheet');
  box.querySelector('.exhead')?.remove();
  if($('export').open){
    box.insertAdjacentHTML('afterbegin',`<div class="exhead">
      <div class="paper">${mini(d)}</div>
      <div class="exinfo">
        <b>Export & Backup</b>
        <small>A4 · ${escHtml(TEMPLATES.find(t=>t.id===d.tpl)?.name||'')}</small>
        <small>Bangla: PDF & DOCX (LaTeX uses XeLaTeX)</small>
      </div>
      <button type="button" id="exclose" class="iconbtn" aria-label="Close export dialog">${ICON.close}</button>
    </div>`);
    $('exclose').onclick=()=>{$('export').open=false};
    $('exclose').focus();
  }
});

// Close dashboard card overflow menus when clicking outside
document.addEventListener('pointerdown',e=>{
  for(const m of document.querySelectorAll('details.rmore[open]'))if(!m.contains(e.target))m.open=false;
});

// Gallery: category chips and grid or list view (contained, no page horizontal overflow)
const CATS={
  Professional:['classic','navyserif','software','experienced','bigtech','impact','bdgeneral'],
  Modern:['minimal','fullstack','visual','ailab'],
  Minimal:['minimal','classic','navyserif','ailab'],
  Creative:['visual','project','frontend'],
  Academic:['academic','research','navyserif'],
  Executive:['executive','experienced'],
  Technology:['navyserif','software','compact','backend','fullstack','frontend','android','bigtech','project'],
  Bangladesh:['bdgeneral','nurse','doctor','teacher','moderator','trainee']
};
for(const t of TEMPLATES)for(const [c,ids] of Object.entries(CATS))if(ids.includes(t.id)&&!t.tags.includes(c))t.tags.push(c);

function galleryExtras(){
  if(!$('grid')||$('catbar'))return;
  const bar=document.createElement('div');
  bar.id='catbar';
  bar.className='catbar';
  const favN=typeof getFavs==='function'?getFavs().length:0;
  bar.innerHTML=`<div class="catchips" role="group" aria-label="Template categories">
    <button type="button" class="on" data-cat="All templates">All</button>
    <button type="button" data-cat="Favorites">${ICON.star}<span>Favorites</span><b id="favcount" class="fav-cnt">${favN}</b></button>
    <button type="button" data-cat="ATS Optimized">ATS Ready</button>
    ${Object.keys(CATS).map(c=>`<button type="button" data-cat="${c}">${c}</button>`).join('')}
  </div>
  <div class="views" role="group" aria-label="Layout view">
    <button type="button" class="iconbtn on" data-layout="grid" aria-label="Grid view" title="Grid view">${ICON.grid}</button>
    <button type="button" class="iconbtn" data-layout="list" aria-label="List view" title="List view">${ICON.list}</button>
  </div>`;
  const target=$('featsec')||$('grid');
  target.insertAdjacentElement('beforebegin',bar);
}
new MutationObserver(galleryExtras).observe($('site'),{childList:true,subtree:true});

$('site').addEventListener('click',e=>{
  const cb=e.target.closest('[data-cat]'),lb=e.target.closest('[data-layout]');
  if(cb){
    const c=cb.dataset.cat;
    $('tag').value=c;
    $('tag').dispatchEvent(new Event('change'));
    for(const b of $('catbar').querySelectorAll('[data-cat]'))b.classList.toggle('on',b===cb);
  }
  if(lb){
    const isList=lb.dataset.layout==='list';
    $('grid').classList.toggle('list',isList);
    for(const b of $('catbar').querySelectorAll('[data-layout]'))b.classList.toggle('on',b===lb);
  }
});

if(['home','dashboard','resumes','ats','settings','templates'].includes(document.body.dataset.view))view();
