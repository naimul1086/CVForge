// Logo, splash, first-run tour, mobile dock, desktop rail and mobile step navigator. Developed by Naimul Islam.
const CREDIT='Developed by Naimul Islam';
const LOGO='<svg class="logo" viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="16" fill="#ec5207"/><path d="M19 13h19l10 10v28a3 3 0 0 1-3 3H19a3 3 0 0 1-3-3V16a3 3 0 0 1 3-3z" fill="#fff"/><path d="M38 13v7a3 3 0 0 0 3 3h7z" fill="#ffd2bd"/><path class="ln" d="M24 29h16M24 36h11" stroke="#141414" stroke-width="3.5" stroke-linecap="round"/><path class="tick" d="M24 45l5 5 12-12" fill="none" stroke="#ec5207" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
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
// Mobile pill dock (Prev / Preview-Edit / Next in editor; nav links on other views)
document.body.insertAdjacentHTML('beforeend',`<nav id="dock" aria-label="Quick actions">
  <button type="button" data-nav="home">${ICON.home}<span>Home</span></button>
  <button type="button" data-nav="dashboard">${ICON.grid}<span>Overview</span></button>
  <button type="button" data-nav="resumes">${ICON.file}<span>Resumes</span></button>
  <button type="button" data-nav="templates">${ICON.layers}<span>Templates</span></button>
  <button type="button" id="dockprev" class="ed-stepbtn" data-step="-1">${ICON.left}<span>Prev</span></button>
  <button type="button" id="docknext" class="ed-stepbtn" data-step="1"><span>Next</span>${ICON.right}</button>
  <button type="button" id="dockx">${ICON.down}<span>Export</span></button>
</nav>`);
const tabBtn=$('tab');
if(typeof syncTabBtn==='function')syncTabBtn();
else tabBtn.innerHTML=`${ICON.eye}<span>Preview</span>`;
$('dock').insertBefore(tabBtn,$('docknext'));
const openExportModal=()=>{
  if(document.body.dataset.view!=='editor'){
    document.body.classList.add('exporting');
    $('export').open=true;
    return;
  }
  $('export').open=true;
};
$('dockx').onclick=openExportModal;
// Section shortcuts, completion meter, desktop rail & clean mobile step selector
function chips(){
  if(form.querySelector('#chips'))return;
  const list=[...form.querySelectorAll('details[data-id]')];if(!list.length)return;
  const c=report(d).cats.find(x=>x.name==='Completeness'),pct=Math.round(100*c.got/c.max);
  const items=list.map(x=>[x.dataset.id,esc(x.querySelector('summary').textContent.replace(' (hidden)','').trim())]);
  form.insertAdjacentHTML('afterbegin',`<div id="chips">
    <div class="chips-hd"><b>Sections</b><span>${pct}%</span></div>
    <div class="meter" role="progressbar" aria-label="Resume completeness" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct}%"></i></div>
    <div class="mobstepper" id="mobstepper" role="region" aria-label="Step navigation">
      <div class="step-top">
        <span class="step-count" id="stepcount">Step 1 of ${items.length}</span>
        <span class="step-rem" id="steprem">${items.length-1} left</span>
      </div>
      <select id="stepjump" aria-label="Jump to section">${items.map(([id,name],i)=>`<option value="${id}">${i+1}. ${name}</option>`).join('')}</select>
    </div>
    <div class="strip">${items.map(([id,name])=>`<button data-jump="${id}">${name}</button>`).join('')}</div>
  </div>`);
}
new MutationObserver(chips).observe(form,{childList:true});chips();
const only=el=>{for(const x of form.querySelectorAll('details[open]'))if(x!==el&&!el.contains(x))x.open=false};
form.addEventListener('click',e=>{
  const jump=e.target.closest('[data-jump]');
  if(jump){const el=form.querySelector(`details[data-id="${jump.dataset.jump}"]`);if(el){el.open=true;only(el);el.scrollIntoView({behavior:'smooth',block:'start'})}return}
  const s=e.target.closest('summary');
  if(s&&matchMedia('(max-width:1099px)').matches&&form.contains(s)){
    const det=s.parentElement;
    if(det.dataset.id&&det.parentElement===form){
      e.preventDefault();
      det.open=true;
      only(det);
    }
  }
});
