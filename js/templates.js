// id|name|best for|tags|flags|section order
const TEMPLATES=`classic|Classic Professional|Any role|Experienced|rule|
navyserif|Classic Navy Serif|Software, Backend & Android (LaTeX)|Software Engineer,Backend,Android,Entry Level,Academic|serif caps rule|summary,skills,projects,education,work
software|Software Engineer Standard|Software engineers|Software Engineer,QA,DevOps|rule caps|summary,skills,work,projects,education
minimal|Modern Minimal|A clean, quiet look|Minimal,Modern||
compact|Technical Compact|Long skill and project lists|Software Engineer,DevOps,QA|small caps norule|
graduate|Graduate / Fresher|Students and new graduates|Entry Level|center rule|summary,education,projects,skills,work
experienced|Experienced Engineer|Several years of work|Experienced|small rule|summary,work,skills,projects,education
backend|Backend Developer|APIs and databases|Backend|rule|summary,skills,work,projects,education
fullstack|Full Stack Developer|Front and back end|Full Stack|caps rule|summary,skills,projects,work,education
frontend|Frontend Developer|UI work and demos|Frontend|center norule|summary,skills,projects,work,education
android|Android Developer|Apps and mobile work|Android|caps norule|summary,skills,projects,work,education
executive|Executive Professional|Senior and lead roles|Experienced|serif center caps rule|summary,work,skills,education,projects
academic|Academic CV|Teaching and study|Academic|serif rule|summary,education,work,projects,skills
research|Research and Thesis|Research applications|Academic|serif caps norule|summary,education,projects,skills,work
project|Project-Focused Developer|Portfolio-led applications|Entry Level,Software Engineer|small rule|summary,projects,skills,work,education
bigtech|Big Tech One-Page|Large tech company applications|Big Tech style,Software Engineer|summary,skills,work,projects,education
impact|Impact First|Measured results and experience|Big Tech style,Experienced|summary,work,projects,skills,education
ailab|AI and Research Lab|AI labs and research engineering|Big Tech style,Academic|summary,projects,work,skills,education
bdgeneral|Bangladesh Job CV|Local job applications with photo|Bangladesh,General|summary,work,education,skills,extra
nurse|Nurse CV|Nursing and health staff|Bangladesh,Healthcare|summary,extra,work,education,skills
doctor|Doctor CV|Doctors and interns|Bangladesh,Healthcare|summary,education,extra,work,skills
teacher|Teacher CV|School and college teaching|Bangladesh,Education|summary,education,work,extra,skills
moderator|Moderator and Support CV|Page moderation and support|Bangladesh,General|summary,skills,work,education,extra
trainee|Trainee and Intern CV|Freshers and trainees|Bangladesh,Entry Level,General|summary,education,skills,work,extra
visual|Clean Modern Two-Column|Direct sharing with people|Modern|rule|`.split('\n').map(l=>{const parts=l.split('|'),[id,name,best,tags]=parts,flags=parts.length>5?parts[4]:'',order=parts.length>4?parts.at(-1):'';return{id,name,best,tags:tags.split(','),flags:flags.split(' ').filter(Boolean),order:order?order.split(','):[]}});
const FEATURED_IDS=['navyserif','software','classic','graduate'];
const getFavs=()=>{try{const v=JSON.parse(localStorage.getItem('cvforge-favs')||'[]');return Array.isArray(v)?v:[]}catch(e){return []}};
const saveFavs=arr=>{try{localStorage.setItem('cvforge-favs',JSON.stringify(arr))}catch(e){}};
const isFav=id=>getFavs().includes(id);
const atsLabel=t=>t.id==='visual'?'Visual':'ATS';
const applyTemplate=(data,t)=>{data.design??={};data.tpl=t.id;if(t.order.length)data.order=[...t.order,...data.order.filter(k=>!t.order.includes(k))]};
$('tpl').innerHTML=TEMPLATES.map(t=>`<option value="${t.id}">${t.name}${t.id==='visual'?' (visual)':''}</option>`).join('');
$('tpl').onchange=e=>{applyTemplate(d,TEMPLATES.find(t=>t.id===e.target.value));redraw()};
document.querySelector('header [data-nav]')?.insertAdjacentHTML('afterend','<button data-nav="templates">Templates</button>');
function preview(t,data){try{const copy=JSON.parse(JSON.stringify(data));applyTemplate(copy,t);if(t.id!=='visual')return exactPages(copy);
const b=blocks(copy),e=v=>escHtml(v.replace('\t',' | ')),side=['skills','education','extra'].map(k=>label(copy,k));let head='',cols=['',''],col=1,inHead=true;
for(const [type,x] of b){if(type==='h'){inHead=false;col=side.includes(x)?0:1;cols[col]+=`<h3>${e(x)}</h3>`;continue}const html=type==='name'?`<h2>${e(x)}</h2>`:type==='li'?`<ul><li>${e(x)}</li></ul>`:`<p>${type==='b'?'<b>'+e(x)+'</b>':e(x)}</p>`;if(inHead)head+=html;else cols[col]+=html}
return `<div class="two">${head}<div class="cols"><div>${cols[0]}</div><div>${cols[1]}</div></div></div>`}catch(err){return `<p role="alert">This preview could not be drawn: ${escHtml(err.message)}</p>`}}
const frame=(t,data,cls)=>{const html=preview(t,data);return `<div class="${cls}" role="img" aria-label="${t.name} preview">${cls==='mini'?html.split('</svg>')[0]+(html.startsWith('<svg')?'</svg>':''):html}</div>`};
function templateCard(t,isFeat){
  const active=d.tpl===t.id,fav=isFav(t.id);
  return `<article class="card tgallery-card ${active?'active-tpl':''}">
    <div class="thumb" role="button" tabindex="0" data-zoom="${t.id}" aria-label="Preview ${escHtml(t.name)}">
      ${frame(t,sample(),'mini')}
      <span class="tbadges">
        <span class="tbadge ${t.id==='visual'?'vis':'ats'}">${atsLabel(t)}</span>
        ${isFeat||FEATURED_IDS.includes(t.id)?'<span class="tbadge feat">Featured</span>':''}
        ${active?'<span class="tbadge cur">In use</span>':''}
      </span>
      <button type="button" class="star-btn ${fav?'on':''}" data-fav="${t.id}" aria-label="${fav?'Remove from favorites':'Add to favorites'}" aria-pressed="${fav}" title="${fav?'Remove favorite':'Save favorite'}">${ICON.star}</button>
    </div>
    <div class="tcard-body">
      <h3>${escHtml(t.name)}</h3>
      <p class="tbest">${escHtml(t.best)}</p>
      <p class="tmeta">${t.id==='visual'?'Two columns':'Single column'} · ${STYLE[t.id].serif?'Serif':'Sans-serif'} · A4</p>
      <div class="row tacts">
        <button class="on" data-use="${t.id}">${active?'Use again':'Select template'}</button>
        <button data-look="${t.id}" aria-label="Preview ${escHtml(t.name)} with my data">${ICON.eye}<span>Preview</span></button>
      </div>
    </div>
  </article>`;
}
function gallery(){
  const tags=['All templates','Favorites','ATS Optimized',...new Set(TEMPLATES.flatMap(t=>t.tags))];
  $('site').innerHTML=`<div class="welcome">
    <div><h2>Templates</h2><p>All ${TEMPLATES.length} layouts rendered live. Star favorites or compare two side by side.</p></div>
    <button data-nav="resumes">${ICON.file}<span>My Resumes</span></button>
  </div>
  <div class="toolbar-row tpl-toolbar">
    <label class="searchbox">${ICON.search}<input id="q" aria-label="Search templates" placeholder="Search templates or roles..."></label>
    <select id="tag" aria-label="Filter" hidden>${tags.map(x=>`<option>${x}</option>`).join('')}</select>
    <select id="sort" aria-label="Sort"><option value="0">Recommended order</option><option value="1">Name A to Z</option></select>
  </div>
  <section id="featsec" class="featsec">
    <div class="sechead"><h3>Featured picks</h3><small>Popular starting points</small></div>
    <div class="cards featgrid">${FEATURED_IDS.map(id=>TEMPLATES.find(t=>t.id===id)).filter(Boolean).map(t=>templateCard(t,true)).join('')}</div>
  </section>
  <div class="sechead"><h3 id="tplcount">All templates (${TEMPLATES.length})</h3></div>
  <div class="cards" id="grid"></div>`;
  const fill=()=>{
    const q=$('q').value.toLowerCase(),tag=$('tag').value,favs=getFavs();
    const list=TEMPLATES.filter(t=>(t.name+' '+t.best+' '+t.tags.join(' ')).toLowerCase().includes(q)&&(
      tag==='All templates'||
      (tag==='Favorites'?favs.includes(t.id):tag==='ATS Optimized'?t.id!=='visual':t.tags.includes(tag))
    ));
    if($('sort').value==='1')list.sort((a,b)=>a.name.localeCompare(b.name));
    const showFeat=!q.trim()&&tag==='All templates';
    if($('featsec'))$('featsec').hidden=!showFeat;
    if($('tplcount'))$('tplcount').textContent=`${tag==='All templates'?'All templates':tag} (${list.length})`;
    const emptyMsg=tag==='Favorites'
      ?`<div class="panel empty-state">${ICON.star}<h3>No favorites yet</h3><p>Click the star icon on any template card to save it here for quick access.</p><button type="button" class="on" data-cat="All templates">Browse all templates</button></div>`
      :`<div class="panel empty-state">${ICON.search}<h3>No templates match</h3><p>Try a different search or filter.</p></div>`;
    $('grid').innerHTML=list.map(t=>templateCard(t,false)).join('')||emptyMsg;
  };
  $('q').oninput=$('tag').onchange=$('sort').onchange=fill;
  fill();
}
document.body.insertAdjacentHTML('beforeend','<dialog id="zoom" aria-label="Template preview"></dialog>');
let cmpMode=false,cmpRight='classic';
function enlarge(id,data){
  const t=TEMPLATES.find(x=>x.id===id),box=$('zoom'),usingSample=data!==d;
  if(cmpRight===id)cmpRight=TEMPLATES.find(x=>x.id!==id)?.id||'classic';
  const t2=TEMPLATES.find(x=>x.id===cmpRight)||TEMPLATES[0];
  box.classList.toggle('comparing',cmpMode);
  const bodyHtml=cmpMode
    ?`<div class="cmp-grid">
        <div class="cmp-pane">
          <div class="cmp-bar"><b>${escHtml(t.name)}</b><button type="button" class="on" data-use="${t.id}">Select this</button></div>
          <div class="cmp-frame">${frame(t,data,'big')}</div>
        </div>
        <div class="cmp-pane">
          <div class="cmp-bar">
            <select id="cmpsel" aria-label="Compare with template">${TEMPLATES.map(x=>`<option value="${x.id}" ${x.id===t2.id?'selected':''}>${escHtml(x.name)}</option>`).join('')}</select>
            <button type="button" data-use="${t2.id}">Select this</button>
          </div>
          <div class="cmp-frame">${frame(t2,data,'big')}</div>
        </div>
      </div>`
    :frame(t,data,'big');
  box.innerHTML=`<div class="zoom-head">
    <div><b>${cmpMode?'Compare layouts':escHtml(t.name)}</b><small>${cmpMode?`${escHtml(t.name)} vs ${escHtml(t2.name)}`:`${t.id==='visual'?'Visual two-column layout':'Single-column ATS layout'} · ${escHtml(t.best)}`}</small></div>
    <button type="button" class="iconbtn" data-close="1" aria-label="Close preview">${ICON.close}</button>
  </div>
  <div class="zoom-body">${bodyHtml}</div>
  <div class="zoom-foot">
    <div class="row">
      <button type="button" class="${usingSample?'on':''}" data-zoom="${id}">${ICON.file}<span>Sample data</span></button>
      <button type="button" class="${!usingSample?'on':''}" data-look="${id}">${ICON.eye}<span>My data</span></button>
      <button type="button" class="${cmpMode?'on':''}" data-cmp="${id}" aria-pressed="${cmpMode}">${ICON.columns}<span>${cmpMode?'Single view':'Compare'}</span></button>
    </div>
    ${cmpMode?'':`<button type="button" class="on" data-use="${id}">${ICON.checkCircle}<span>Select template</span></button>`}
  </div>`;
  const sel=$('cmpsel');
  if(sel)sel.onchange=e=>{cmpRight=e.target.value;enlarge(id,data)};
  if(!box.open)box.showModal();
}
document.addEventListener('click',e=>{
  const favBtn=e.target.closest('[data-fav]');
  if(favBtn){
    e.stopPropagation();
    const fid=favBtn.dataset.fav,favs=getFavs();
    const next=favs.includes(fid)?favs.filter(x=>x!==fid):[...favs,fid];
    saveFavs(next);
    const active=next.includes(fid);
    for(const b of document.querySelectorAll(`[data-fav="${fid}"]`)){
      b.classList.toggle('on',active);
      b.setAttribute('aria-pressed',active);
      b.setAttribute('aria-label',active?'Remove from favorites':'Add to favorites');
      b.title=active?'Remove favorite':'Save favorite';
    }
    const fc=$('favcount');if(fc)fc.textContent=next.length;
    if($('tag')?.value==='Favorites')$('tag').dispatchEvent(new Event('change'));
    return;
  }
  const el=e.target.closest('[data-use],[data-look],[data-zoom],[data-close],[data-cmp]');
  if(e.target===$('zoom')){cmpMode=false;return $('zoom').close()}
  if(!el)return;
  const {use,look,zoom,close,cmp}=el.dataset;
  if(cmp){cmpMode=!cmpMode;const usingSample=!!$('zoom').querySelector('[data-zoom].on');return enlarge(cmp,usingSample?sample():d)}
  if(zoom)enlarge(zoom,sample());
  if(look)enlarge(look,d);
  if(close){cmpMode=false;$('zoom').close()}
  if(use){cmpMode=false;$('zoom').close();const t=TEMPLATES.find(x=>x.id===use);if(t){if(!store.list.length){const p=profile('My resume',blankResume());p.updated=Date.now();store.list.push(p);select(p)}applyTemplate(d,t);save();go('editor')}}
});
addEventListener('hashchange',()=>{cmpMode=false;$('zoom').close()});
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.dataset?.zoom&&!e.target.closest('[data-fav]')){e.preventDefault();enlarge(e.target.dataset.zoom,sample())}});
