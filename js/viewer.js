// Preview zoom, live layout switcher (Prev/Dropdown/Next), page jumps, fullscreen, and saved theme
let zoom='width',page=0;
const tplOptsHtml=()=>TEMPLATES.map((t,i)=>`<option value="${t.id}">${i+1}/${TEMPLATES.length} · ${escHtml(t.name)}${t.id==='visual'?' (Visual)':''}</option>`).join('');
$('note').insertAdjacentHTML('beforebegin',`<div id="pvtplbar" class="pvtplbar" role="group" aria-label="Switch template layout">
  <button type="button" data-tplnav="-1" class="iconbtn" aria-label="Previous layout" title="Previous layout">${ICON.left}</button>
  <select id="pvtpl" aria-label="Choose layout template">${tplOptsHtml()}</select>
  <button type="button" data-tplnav="1" class="iconbtn" aria-label="Next layout" title="Next layout">${ICON.right}</button>
</div>
<div id="bar" class="row">
  <span class="bgrp"><button data-view="out" aria-label="Zoom out" title="Zoom out">${ICON.zoomOut}</button><span id="zpct" class="zpct">100%</span><button data-view="in" aria-label="Zoom in" title="Zoom in">${ICON.zoomIn}</button></span>
  <span class="bgrp"><button data-view="width" aria-label="Fit width">Fit width</button><button data-view="page" aria-label="Fit page">Fit page</button></span>
  <span class="bsep" aria-hidden="true"></span>
  <span class="bgrp"><button data-view="prev" aria-label="Previous page" title="Previous page">${ICON.left}</button><span id="pgnum" class="pgnum">1 / 1</span><button data-view="next" aria-label="Next page" title="Next page">${ICON.right}</button></span>
  <span class="bsep" aria-hidden="true"></span>
  <span class="bgrp"><button data-view="exact" aria-label="Exact view">Exact</button><button data-view="one" aria-label="Fit to 1 page">1-Page: Off</button><button type="button" data-view="kbd" aria-label="Keyboard shortcuts" title="Keyboard shortcuts (?)">${ICON.keyboard}</button><button data-view="full" aria-label="Fullscreen" title="Fullscreen">${ICON.max}</button></span>
</div>`);

document.body.insertAdjacentHTML('beforeend',`<dialog id="kbdmodal" aria-label="Keyboard shortcuts">
  <div class="zoom-head">
    <div><b>Keyboard shortcuts</b><small>Quick actions while editing your resume</small></div>
    <button type="button" class="iconbtn" id="kbdclose" aria-label="Close shortcuts">${ICON.close}</button>
  </div>
  <div class="kbd-list">
    <div><kbd>Ctrl</kbd> + <kbd>S</kbd><span>Save check (auto-saved locally)</span></div>
    <div><kbd>Ctrl</kbd> + <kbd>P</kbd><span>Open Export &amp; PDF drawer</span></div>
    <div><kbd>Ctrl</kbd> + <kbd>Z</kbd><span>Undo last edit</span></div>
    <div><kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>Z</kbd><span>Redo last edit</span></div>
    <div><kbd>[</kbd> / <kbd>]</kbd><span>Previous / Next template layout</span></div>
    <div><kbd>?</kbd><span>Open this shortcuts guide</span></div>
    <div><kbd>Esc</kbd><span>Close dialog or exit fullscreen</span></div>
  </div>
</dialog>`);
const openKbd=()=>{const m=$('kbdmodal');if(m&&!m.open)m.showModal()};
$('kbdclose').onclick=()=>$('kbdmodal').close();
$('kbdmodal').onclick=e=>{if(e.target===$('kbdmodal'))$('kbdmodal').close()};

const syncPvTpl=()=>{if($('pvtpl'))$('pvtpl').value=d.tpl};
const switchTplTo=id=>{
  const t=TEMPLATES.find(x=>x.id===id);if(!t)return;
  applyTemplate(d,t);
  if($('tpl'))$('tpl').value=t.id;
  syncPvTpl();
  redraw();
};
$('pvtpl').onchange=e=>switchTplTo(e.target.value);
$('pvtplbar').onclick=e=>{
  const b=e.target.closest('[data-tplnav]');if(!b)return;
  const idx=TEMPLATES.findIndex(x=>x.id===d.tpl);
  const next=(idx+(+b.dataset.tplnav)+TEMPLATES.length)%TEMPLATES.length;
  switchTplTo(TEMPLATES[next].id);
};
new MutationObserver(syncPvTpl).observe($('paper'),{childList:true});
syncPvTpl();

let guideBusy=false;
const updatePageGuides=()=>{
  const paper=$('paper');
  if(!paper||guideBusy)return;
  if(paper.classList.contains('exact'))return;
  const count=Math.max(0,Math.ceil((paper.scrollHeight-24)/1123)-1);
  const existing=paper.querySelectorAll(':scope > .pg-guide');
  if(existing.length===count)return;
  guideBusy=true;
  for(const el of existing)el.remove();
  for(let i=1;i<=count;i++){
    const g=document.createElement('div');
    g.className='pg-guide';
    g.setAttribute('aria-hidden','true');
    g.style.top=(i*1123)+'px';
    g.innerHTML=`<span>Page ${i} end · Page ${i+1}</span>`;
    paper.appendChild(g);
  }
  guideBusy=false;
};
const updatePageInfo=()=>{
  const pages=Math.max(1,Math.round(($('paper').offsetHeight+16)/1139)||1);
  if(page>=pages)page=pages-1;
  if($('pgnum'))$('pgnum').textContent=`${page+1} / ${pages}`;
  updatePageGuides();
};

fit=function(){
  const wide=Math.min(1,($('wrap').clientWidth-12)/794||1);
  const val=zoom==='width'?wide:zoom==='page'?Math.min(wide,(innerHeight-150)/1123):zoom;
  const clamped=Math.max(0.25,val||1);
  $('paper').style.zoom=clamped;
  if($('zpct'))$('zpct').textContent=Math.round(clamped*100)+'%';
  updatePageInfo();
};

const full=on=>{
  $('wrap').classList.toggle('full',on);
  const btn=document.querySelector('[data-view=full]');
  if(btn){btn.innerHTML=on?ICON.min:ICON.max;btn.setAttribute('aria-label',on?'Exit fullscreen':'Fullscreen');btn.title=on?'Exit fullscreen':'Fullscreen'}
  fit();
};

$('bar').onclick=e=>{
  const btn=e.target.closest('[data-view]');if(!btn)return;
  const v=btn.dataset.view,z=+$('paper').style.zoom||1;
  if(v==='width'||v==='page')zoom=v;
  if(v==='in'||v==='out')zoom=Math.min(2,Math.max(.3,z+(v==='in'?.15:-.15)));
  if(v==='exact'){exactView=!exactView;render();return marks()}
  if(v==='one'){d.design.onepage=d.design.onepage?'':'on';save();render();return marks()}
  if(v==='kbd')return openKbd();
  if(v==='full')return full(!$('wrap').classList.contains('full'));
  if(v==='prev'||v==='next'){
    fit();
    const pages=Math.max(1,Math.round(($('paper').offsetHeight+16)/1139)||1);
    page=Math.max(0,Math.min(pages-1,page+(v==='next'?1:-1)));
    const box=getComputedStyle($('wrap')).position==='static'?window:$('wrap');
    const top=$('paper').getBoundingClientRect().top+page*1139*(+$('paper').style.zoom);
    updatePageInfo();
    return box.scrollBy({top:top-70,behavior:'smooth'});
  }
  fit();
};
addEventListener('keydown',e=>{
  if(e.key==='Escape'&&$('wrap').classList.contains('full'))full(false);
  if(e.key==='Escape'&&$('kbdmodal')?.open)$('kbdmodal').close();
  const inField=/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName)||document.activeElement?.isContentEditable;
  const mod=e.ctrlKey||e.metaKey;
  if(document.body.dataset.view==='editor'){
    if(mod&&e.key.toLowerCase()==='s'){e.preventDefault();save();if(typeof say==='function')say(locked?'Not saved (storage full)':'All changes saved locally');return}
    if(mod&&e.key.toLowerCase()==='p'){e.preventDefault();$('export').open=true;return}
    if(mod&&e.key.toLowerCase()==='z'&&!inField){e.preventDefault();$(e.shiftKey?'redo':'undo')?.click();return}
    if(mod&&e.key.toLowerCase()==='y'&&!inField){e.preventDefault();$('redo')?.click();return}
    if(!mod&&!inField&&(e.key==='['||e.key===']')){
      const idx=TEMPLATES.findIndex(x=>x.id===d.tpl);
      const next=(idx+(e.key===']'?1:-1)+TEMPLATES.length)%TEMPLATES.length;
      switchTplTo(TEMPLATES[next].id);
      return;
    }
  }
  if(!mod&&!inField&&e.key==='?'){e.preventDefault();openKbd()}
});
addEventListener('hashchange',()=>full(false));

const isDarkNow=()=>document.documentElement.dataset.theme?document.documentElement.dataset.theme==='dark':matchMedia('(prefers-color-scheme: dark)').matches;
const syncThemeIcons=()=>{
  const dark=isDarkNow(),ic=dark?ICON.sun:ICON.moon,label=dark?'Switch to light mode':'Switch to dark mode';
  for(const id of ['theme','landtheme','sidetheme','mobtheme']){
    const el=$(id);
    if(el){el.innerHTML=ic;el.setAttribute('aria-label',label);el.title=label}
  }
  const st=$('settheme');
  if(st)st.innerHTML=`${ic}<span>${label}</span>`;
};
try{const t=localStorage.getItem('cvforge-theme');if(t==='dark'||t==='light')document.documentElement.dataset.theme=t}catch(e){}
$('theme').addEventListener('click',()=>{
  try{localStorage.setItem('cvforge-theme',document.documentElement.dataset.theme)}catch(e){}
  syncThemeIcons();
});
matchMedia('(prefers-color-scheme: dark)').addEventListener('change',syncThemeIcons);
syncThemeIcons();

$('site').addEventListener('click',e=>{
  const clearBtn=e.target.closest('#clear');
  if(!clearBtn||!twice(clearBtn,'clear','Click again to erase all data'))return;
  locked=true;
  try{['cvforge-profiles','cvforge-preview','cvforge-theme','cvforge-intro','cvforge-lastexport','cvforge-default-tpl','cvforge-accent','cvforge-density','cvforge-favs'].forEach(k=>localStorage.removeItem(k))}catch(err){}
  location.reload();
});

new MutationObserver(()=>setTimeout(updatePageInfo,0)).observe($('paper'),{childList:true});
fit();

function marks(){
  for(const [v,on] of [['exact',exactView||d.design.onepage],['one',d.design.onepage]]){
    const b=document.querySelector(`[data-view=${v}]`);if(!b)continue;
    b.classList.toggle('on',!!on);
    if(v==='one')b.textContent='1-Page: '+(on?'On':'Off');
    b.setAttribute('aria-pressed',!!on);
  }
}
for(const ev of ['click','change'])document.addEventListener(ev,()=>setTimeout(marks,0));marks();
