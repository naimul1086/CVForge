// Logo, splash, first-run tour, mobile dock and section shortcuts. Developed by Naimul Islam.
const CREDIT='Developed by Naimul Islam';
const LOGO='<svg class="logo" viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="15" fill="#5142d6"/><path d="M18 13h20l10 10v28H18z" fill="#fff"/><path d="M38 13v10h10z" fill="#cfc9ff"/><path class="ln" d="M24 29h18M24 36h12" stroke="#8a7cf8" stroke-width="3.5" stroke-linecap="round"/><path class="tick" d="M25 45l5 5 12-12" fill="none" stroke="#14b8a6" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
head.querySelector('h1').innerHTML=LOGO+'<span>CVForge<small>by Naimul Islam</small></span>';
document.body.insertAdjacentHTML('beforeend',`<footer id="credit">CVForge · ${CREDIT}</footer>`);
const store_=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}};
// First-run tour
const SLIDES=[['Build a resume that reads well','Pick your job and get ready-made summaries and skills to start from.'],['24 templates, live preview','Change the look at any time. Your details stay the same.'],['Check, fit and download','Match a job post, fit to one page, then save PDF, Word or LaTeX.'],['Your data stays with you','Resumes are saved in this browser. Nothing is uploaded.']];
let step=0;
function tour(){document.body.insertAdjacentHTML('beforeend','<dialog id="tour" aria-label="Welcome tour"></dialog>');const box=$('tour');
const draw=()=>{const [t,p]=SLIDES[step],last=step===SLIDES.length-1;box.innerHTML=`<div class="art a${step}">${LOGO}<i></i><i></i><i></i></div><h2>${t}</h2><p>${p}</p><div class="dots">${SLIDES.map((_,i)=>`<b class="${i===step?'now':''}"></b>`).join('')}</div><div class="row"><button data-t="skip">Skip</button><button class="on" data-t="next">${last?'Get started':'Next'}</button></div><small>${CREDIT}</small>`;box.querySelector('[data-t=next]').focus()};
box.onclick=e=>{const a=e.target.dataset.t;if(!a)return;if(a==='next'&&step<SLIDES.length-1){step++;return draw()}box.close()};
box.onclose=()=>{store_('cvforge-intro','done');box.remove()};step=0;box.showModal();draw()}
const forced=/[?&]intro/.test(location.search),skip=window.CVF_SKIP_INTRO&&!forced;
let seen=false;try{seen=sessionStorage.getItem('cvforge-splash');sessionStorage.setItem('cvforge-splash','1')}catch(e){}
if(!skip&&seen&&!forced&&!store_('cvforge-intro'))tour();
if(!skip&&(forced||!seen)){document.body.insertAdjacentHTML('beforeend',`<div id="splash" role="status" aria-label="Loading CVForge">${LOGO}<strong>CVForge</strong><span>Build Your Career. Present Your Potential.</span><div class="bar"><i></i></div><small>${CREDIT}</small></div>`);
let done=false;const end=()=>{if(done)return;done=true;$('splash').classList.add('out');setTimeout(()=>{$('splash').remove();if(forced||!store_('cvforge-intro'))tour()},350)};
$('splash').onclick=end;setTimeout(end,1900)}
// Mobile dock (44px+ touch targets)
document.body.insertAdjacentHTML('beforeend',`<nav id="dock" aria-label="Quick actions">
  <button data-nav="home">${ICON.home}<span>Home</span></button>
  <button data-nav="dashboard">${ICON.grid}<span>Overview</span></button>
  <button data-nav="resumes">${ICON.file}<span>Resumes</span></button>
  <button data-nav="templates">${ICON.layers}<span>Templates</span></button>
  <button id="dockx">${ICON.down}<span>Export</span></button>
</nav>`);
const tabBtn=$('tab');
tabBtn.innerHTML=`${ICON.eye}<span>Preview</span>`;
$('dock').insertBefore(tabBtn,$('dockx'));
tabBtn.addEventListener('click',()=>{
  const pv=document.body.classList.contains('pv');
  tabBtn.innerHTML=pv?`${ICON.edit}<span>Edit</span>`:`${ICON.eye}<span>Preview</span>`;
});
const openExportModal=()=>{
  if(document.body.dataset.view!=='editor'){
    document.body.classList.add('exporting');
    $('export').open=true;
    return;
  }
  $('export').open=true;
};
$('dockx').onclick=openExportModal;
// Section shortcuts and progress
function chips(){
  if(form.querySelector('#chips'))return;
  const list=[...form.querySelectorAll('details[data-id]')];if(!list.length)return;
  const c=report(d).cats.find(x=>x.name==='Completeness'),pct=Math.round(100*c.got/c.max);
  form.insertAdjacentHTML('afterbegin',`<div id="chips"><div class="chips-hd"><b>Sections</b><span>${pct}%</span></div><div class="meter" role="progressbar" aria-label="Resume completeness" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct}%"></i></div><div class="strip">${list.map(x=>`<button data-jump="${x.dataset.id}">${esc(x.querySelector('summary').textContent.replace(' (hidden)',''))}</button>`).join('')}</div></div>`);
}
new MutationObserver(chips).observe(form,{childList:true});chips();
const only=el=>{for(const x of form.querySelectorAll('details[open]'))if(x!==el&&!el.contains(x))x.open=false};
form.addEventListener('click',e=>{
  const jump=e.target.closest('[data-jump]');
  if(jump){const el=form.querySelector(`details[data-id="${jump.dataset.jump}"]`);el.open=true;only(el);el.scrollIntoView({behavior:'smooth',block:'start'});return}
  const s=e.target.closest('summary');
  if(s&&matchMedia('(max-width:800px)').matches)setTimeout(()=>{if(s.parentElement.open)only(s.parentElement)},0);
});
