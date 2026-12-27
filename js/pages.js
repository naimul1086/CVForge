// Page templates: landing, dashboard, resumes, ATS checker and settings. All numbers come from real local data.
const ICON=Object.fromEntries(Object.entries({
  home:'M3 10.5 12 3l9 7.5V21h-6v-7H9v7H3z',
  grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  file:'M6 2h9l5 5v15H6zM14 2v6h6M9 13h8M9 17h6',
  layers:'m12 2 10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5',
  check:'M12 2 4 5v6c0 5 3.4 9 8 11 4.6-2 8-6 8-11V5zM8.5 12l2.5 2.5 4.5-5',
  down:'M12 3v12m-5-5 5 5 5-5M4 21h16',
  up:'M12 15V3m-5 5 5-5 5 5M4 21h16',
  gear:'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z',
  panel:'M3 4h18v16H3zM9 4v16',
  undo:'M9 14 4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3',
  redo:'m15 14 5-5-5-5M20 9H10a6 6 0 0 0 0 12h3',
  sun:'M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41',
  moon:'M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z',
  close:'M18 6 6 18M6 6l12 12',
  menu:'M3 6h18M3 12h18M3 18h18',
  more:'M5 12h.01M12 12h.01M19 12h.01',
  plus:'M12 5v14M5 12h14',
  search:'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.35-4.35',
  edit:'M12 20h9M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4Z',
  copy:'M9 9h11v11H9zM5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1',
  trash:'M3 6h18M8 6V4h8v2m3 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6',
  eye:'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  left:'M15 18l-6-6 6-6',
  right:'M9 18l6-6-6-6',
  arrowLeft:'M19 12H5m6 6-6-6 6-6',
  rotate:'M3 12a9 9 0 1 0 3-6.7L3 8m0-5v5h5',
  list:'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01',
  code:'m16 18 6-6-6-6M8 6l-6 6 6 6',
  db:'M12 8c4.97 0 9-1.34 9-3s-4.03-3-9-3-9 1.34-9 3 4.03 3 9 3zM3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3',
  target:'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
  printer:'M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z',
  tip:'M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.3h6c0-1 .4-1.8 1-2.3A7 7 0 0 0 12 2z',
  checkCircle:'M22 11.08V12a10 10 0 1 1-5.93-9.14M22 4 12 14.01l-3-3',
  alert:'M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0zM12 9v4M12 17h.01',
  xCircle:'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM15 9l-6 6M9 9l6 6',
  max:'M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7',
  min:'M4 14h6v6M20 10h-6V4M14 10l7-7M3 21l7-7',
  zoomIn:'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.35-4.35M11 8v6M8 11h6',
  zoomOut:'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.35-4.35M8 11h6',
  book:'M4 19.5A2.5 2.5 0 0 1 6.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z',
  star:'M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14 2 9.27l6.91-1.01z',
  keyboard:'M2 5h20v14H2zM6 9h.01M10 9h.01M14 9h.01M18 9h.01M7 13h10',
  columns:'M3 4h18v16H3zM12 4v16',
  palette:'M12 2a10 10 0 0 0 0 20c1.3 0 2-1 2-2 0-.5-.2-1-.5-1.3-.3-.3-.5-.7-.5-1.2 0-1 .8-1.8 1.8-1.8H17a5 5 0 0 0 5-5c0-4.9-4.5-8.7-10-8.7zM7.5 11.5h.01M10 7.5h.01M15 7.5h.01M17.5 11.5h.01'
}).map(([k,d_])=>[k,`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${d_}"/></svg>`]));

const mini=data=>{try{return exactPages(data).split('</svg>')[0]+'</svg>'}catch(e){return ''}};
const ring=score=>`<div class="ring" style="--p:${score}" role="img" aria-label="Score ${score} out of 100"><b>${score}</b><small>/ 100</small></div>`;
const FAQ=[
  ['Is my data uploaded?','No. Resumes are saved in your browser’s local storage. Clearing browser data removes them, so keep a JSON backup.'],
  ['Do I need an account or API key?','No. CVForge has no sign-in and uses no AI service.'],
  ['Will my resume pass every ATS?','No tool can promise that. CVForge offers single-column layouts and a rule-based check to help you.'],
  ['Can I write in Bangla?','Yes. PDF and DOCX support Bangla. LaTeX export with Bangla needs XeLaTeX.']
];

const HERO_SLIDES=[
  {tag:'Create Resume',title:'Write once, edit live in real time',desc:'Structured editor with section shortcuts, undo/redo and instant A4 preview.',cta:'Create My Resume',act:'data-new="blank"',kind:'editor'},
  {tag:'24 Templates',title:'Switch layouts without retyping',desc:'ATS-friendly single-column, academic, executive, Bangladesh CV and two-column styles.',cta:'Explore Templates',act:'data-nav="templates"',kind:'templates'},
  {tag:'ATS Checker',title:'Spot gaps before you apply',desc:'Rule-based formatting checks and local job description keyword matching.',cta:'Open ATS Checker',act:'data-nav="ats"',kind:'ats'},
  {tag:'Export Anywhere',title:'Download crisp print-ready files',desc:'PDF, DOCX, LaTeX (exact & editable), HTML, TXT and full JSON backups.',cta:'Start with a sample',act:'data-new="sample"',kind:'export'}
];

function heroSlideBody(kind,demo,score){
  if(kind==='templates'){
    const ids=['software','executive','graduate','fullstack'];
    return `<div class="hslide-tpls">${ids.map(id=>{const t=TEMPLATES.find(x=>x.id===id),c=sample();applyTemplate(c,t);return `<div class="hmini"><div class="paper">${mini(c)}</div><span>${escHtml(t.name.replace(' Standard',''))}</span></div>`}).join('')}</div>`;
  }
  if(kind==='ats'){
    return `<div class="hslide-ats">${ring(score)}<div class="bars">${report(demo).cats.map(c=>`<label>${c.name}<span>${c.got}/${c.max}</span><i style="--w:${100*c.got/c.max}%"></i></label>`).join('')}</div></div>`;
  }
  if(kind==='export'){
    return `<div class="hslide-exp">${[['PDF','Ready to send','primary'],['DOCX','Edit in Word',''],['LaTeX','Exact & editable',''],['HTML','Web portfolio',''],['TXT','Plain paste',''],['JSON','Local backup','']].map(([f,s,c])=>`<div class="expchip ${c}">${ICON[f==='LaTeX'?'code':f==='JSON'?'db':'file']}<div><b>${f}</b><small>${s}</small></div></div>`).join('')}</div>`;
  }
  return `<div class="winbody"><ul>${['Personal','Summary','Skills','Experience','Projects','Education'].map((x,i)=>`<li class="${i===1?'now':''}">${x}</li>`).join('')}</ul><div class="paper">${mini({...demo,tpl:'software'})}</div></div>`;
}

function landing(){
  const demo=sample(),r=report(demo),score=r.score,show=['fullstack','graduate','executive','nurse'];
  return `<div class="hero">
    <div class="htext">
      <p class="eyebrow">Free · No sign-up · Browser-only</p>
      <h1>Build a <em>Resume</em> That Gets You Hired.</h1>
      <p class="hero-desc">Create crisp, ATS-ready resumes with 24 real layouts, rule-based formatting checks, and total control over every word.</p>
      <div class="row hero-cta">
        <button class="on cta-primary" data-new="blank"><span>Create My Resume</span>${ICON.right}</button>
        <button class="cta-ghost" data-nav="templates">${ICON.layers}<span>Browse Templates</span></button>
      </div>
    </div>
    <div class="showcase" aria-label="Feature highlights">
      <div class="win hbanner" id="hbanner">
        <div class="winbar"><i></i><i></i><i></i><span class="wintitle">CVForge Workspace</span><div class="hbnav"><button type="button" data-hb="-1" aria-label="Previous slide">${ICON.left}</button><button type="button" data-hb="1" aria-label="Next slide">${ICON.right}</button></div></div>
        <div class="hbtrack" id="hbtrack">
          ${HERO_SLIDES.map((s,i)=>`<div class="hbslide ${i===0?'now':''}" data-slide="${i}">
            <div class="hbmeta"><span class="hbadge">${s.tag}</span><b>${s.title}</b><p>${s.desc}</p><button class="${i===0?'on':''}" ${s.act}>${s.cta} ${ICON.right}</button></div>
            <div class="hbvis">${heroSlideBody(s.kind,demo,score)}</div>
          </div>`).join('')}
        </div>
        <div class="hbdots" role="tablist" aria-label="Slides">${HERO_SLIDES.map((s,i)=>`<button type="button" role="tab" aria-selected="${i===0}" aria-label="${s.tag}" data-hbdot="${i}" class="${i===0?'now':''}"></button>`).join('')}</div>
      </div>
    </div>
  </div>
  <section id="templates-preview">
    <h2>Templates that stay readable</h2>
    <p class="sub">Real renders of the sample resume across ATS-ready, academic, executive and local CV layouts.</p>
    <div class="strip4">${show.map(id=>{const t=TEMPLATES.find(x=>x.id===id),c=sample();applyTemplate(c,t);return `<button class="tcard" data-nav="templates"><span class="tshot"><span class="paper">${mini(c)}</span></span><b>${escHtml(t.name)}</b><small>${escHtml(t.best)}</small></button>`}).join('')}</div>
    <div class="row center-row"><button class="on" data-nav="templates">${ICON.layers}<span>Browse all ${TEMPLATES.length} templates</span></button></div>
  </section>
  <section id="ats-preview" class="split">
    <div>
      <p class="eyebrow">Rule-based quality check</p>
      <h2>Know what to fix before you apply</h2>
      <p class="sub">Check formatting, completeness, relevance and readability — plus keyword matching against any job post, all inside your browser.</p>
      <div class="row"><button class="on" data-nav="ats">${ICON.check}<span>Open ATS Checker</span></button></div>
    </div>
    <div class="panel">${ring(score)}<div class="bars">${r.cats.map(c=>`<label>${c.name}<span>${c.got}/${c.max}</span><i style="--w:${100*c.got/c.max}%"></i></label>`).join('')}</div></div>
  </section>
  <section id="features">
    <h2>Everything you need</h2>
    <p class="sub">Designed to stay fast, private and easy to edit on both desktop and phone.</p>
    <div class="cards">${[
      ['file','Ready-made starting points','Summaries and skill sets for 32 jobs. Nothing is added until you click.'],
      ['layers','24 templates','Switch layouts at any time without retyping a single line.'],
      ['check','Fit and check','Fit to one page, ATS rule checks and job description matching.'],
      ['down','Real exports','PDF, DOCX, LaTeX, HTML, TXT and full JSON backup.'],
      ['grid','Multiple resumes','Keep tailored versions organized for every role.'],
      ['home','Offline & private','Zero backend, no sign-in. Your data stays in this browser.']
    ].map(x=>`<div class="card feat"><span class="ficon">${ICON[x[0]]}</span><h3>${x[1]}</h3><p>${x[2]}</p></div>`).join('')}</div>
    <ol class="steps">
      <li><b>01.</b><span>Enter details</span></li>
      <li><b>02.</b><span>Pick a template</span></li>
      <li><b>03.</b><span>Check &amp; match</span></li>
      <li><b>04.</b><span>Download</span></li>
    </ol>
  </section>
  <section id="formats">
    <h2>Export formats</h2>
    <div class="chips">${[['file','PDF'],['file','DOCX'],['code','LaTeX (exact)'],['code','LaTeX (editable)'],['code','HTML'],['list','TXT'],['db','JSON backup']].map(([ic,x])=>`<span>${ICON[ic]} ${x}</span>`).join('')}</div>
  </section>
  <section id="about">
    <div class="panel aboutbox">
      <h2>Private by design</h2>
      <p class="sub">CVForge runs completely in your browser with zero accounts, zero servers storing resumes, and no tracking.</p>
      <div class="row center-row"><button data-new="sample">${ICON.file}<span>Try a sample resume</span></button></div>
    </div>
  </section>
  <section id="faq">
    <h2>Questions</h2>
    ${FAQ.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}
  </section>
  <footer class="foot">
    <div class="foot-top">
      <div class="foot-brand">
        <div class="fb-row">${typeof LOGO!=='undefined'?LOGO:'<svg class="logo" viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="16" fill="#ec5207"/><path d="M19 13h19l10 10v28a3 3 0 0 1-3 3H19a3 3 0 0 1-3-3V16a3 3 0 0 1 3-3z" fill="#fff"/><path d="M38 13v7a3 3 0 0 0 3 3h7z" fill="#ffd2bd"/><path class="ln" d="M24 29h16M24 36h11" stroke="#141414" stroke-width="3.5" stroke-linecap="round"/><path class="tick" d="M24 45l5 5 12-12" fill="none" stroke="#ec5207" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'}<b>CVForge</b></div>
        <p>Free, private, browser-based resume builder. No sign-up, no server storage, no tracking.</p>
      </div>
      <div class="foot-cols">
        <div class="foot-col">
          <b>Product</b>
          <button type="button" data-nav="dashboard">Dashboard</button>
          <button type="button" data-nav="templates">Templates</button>
          <button type="button" data-nav="ats">ATS Checker</button>
        </div>
        <div class="foot-col">
          <b>Explore</b>
          <button type="button" data-scroll="features">Features</button>
          <button type="button" data-scroll="formats">Export formats</button>
          <button type="button" data-scroll="faq">FAQ</button>
          <button type="button" data-scroll="about">Privacy</button>
        </div>
        <div class="foot-col">
          <b>Project</b>
          <a href="https://github.com/naimul1086/CVForge" rel="noopener" target="_blank">GitHub Repository</a>
          <span class="foot-dev">By Naimul Islam</span>
        </div>
      </div>
    </div>
    <div class="foot-bot">
      <span>© 2026 CVForge · All data stays locally in your browser.</span>
    </div>
  </footer>`;
}

const lastExport=()=>{try{return JSON.parse(localStorage.getItem('cvforge-lastexport'))}catch(e){return null}};
const when=t=>t?new Date(t).toLocaleString([], {dateStyle:'medium',timeStyle:'short'}):'Not yet';

function resumeCard(p){
  const tplName=TEMPLATES.find(t=>t.id===p.data.tpl)?.name||'Classic';
  const r=report(p.data);
  const comp=r.cats.find(x=>x.name==='Completeness');
  const pct=comp?Math.round(100*comp.got/comp.max):0;
  const ats=r.score,atsCls=ats>=75?'ok':ats>=50?'warn':'bad';
  const sampleBadge=p.data.name==='Sample Candidate'?'<span class="badge sample" title="Pre-filled demo data">Demo sample</span>':'';
  return `<article class="card rcard" data-id="${escHtml(p.id)}">
    <button class="shot" data-act="open" aria-label="Edit ${escHtml(p.label)}">
      ${mini(p.data)}
      <span class="rc-ats ${atsCls}" title="ATS score: ${ats}/100">${ICON.check}${ats}</span>
      <span class="shot-ov">${ICON.edit} Open editor</span>
    </button>
    <div class="rmeta">
      <div class="rtitle-row"><input class="rname" aria-label="Resume name" value="${escHtml(p.label)}">${sampleBadge}</div>
      <div class="rsub"><span>${escHtml(tplName)}</span><span class="rpct">${pct}% complete</span></div>
      <div class="rbar" aria-hidden="true"><i style="width:${pct}%"></i></div>
      <small class="rtime">Edited: ${when(p.updated)}</small>
    </div>
    <div class="row racts">
      <button class="on" data-act="open">${ICON.edit}<span>Edit</span></button>
      <button data-act="pdf" title="Download PDF" aria-label="Download PDF">${ICON.down}</button>
      <button data-act="copy" title="Duplicate resume" aria-label="Duplicate resume">${ICON.copy}</button>
      <details class="rmore">
        <summary aria-label="More actions" title="More actions">${ICON.more}</summary>
        <div class="rmenu">
          <button type="button" data-act="rename">${ICON.edit}<span>Rename</span></button>
          <button type="button" data-act="ats">${ICON.check}<span>ATS Check</span></button>
          <button type="button" data-act="del">${ICON.trash}<span>Delete</span></button>
        </div>
      </details>
    </div>
  </article>`;
}

function dashboard(){
  const list=[...store.list].sort((a,b)=>(b.updated||0)-(a.updated||0)),ex=lastExport(),edited=list.filter(p=>p.updated);
  const onlySample=list.length>0&&list.every(p=>p.data.name===''||p.data.name==='Sample Candidate');
  return `<div class="welcome">
    <div><h2>Overview</h2><p>Saved unencrypted in this browser only — use JSON backup for copies.</p></div>
    <div class="row">
      <button class="on" data-new="blank">${ICON.plus}<span>Create New Resume</span></button>
      <button data-new="sample">${ICON.file}<span>Sample Resume</span></button>
      <button data-nav="templates">${ICON.layers}<span>Templates</span></button>
    </div>
  </div>
  <div class="stats4">
    <div class="stat"><span class="sic">${ICON.file}</span><div><small>Total resumes</small><b>${list.length}</b></div></div>
    <div class="stat"><span class="sic">${ICON.edit}</span><div><small>Recently edited</small><b>${edited.length?escHtml(edited[0].label):'Nothing yet'}</b></div></div>
    <div class="stat"><span class="sic">${ICON.layers}</span><div><small>Templates</small><b>${TEMPLATES.length}</b></div></div>
    <div class="stat"><span class="sic">${ICON.down}</span><div><small>Last export</small><b>${ex?`${escHtml(ex.ext.toUpperCase())} · ${when(ex.at)}`:'Not yet'}</b></div></div>
  </div>
  ${list.length===0?`<div class="empty">${ICON.file}<div><b>No resumes saved yet:</b> Your dashboard stays clean until you create your own resume or load a sample template.</div><div class="row"><button class="on" data-new="blank">${ICON.plus}<span>Create New Resume</span></button><button data-new="sample">${ICON.file}<span>Load Sample</span></button></div></div>`:''}
  ${onlySample?`<div class="empty">${ICON.tip}<div><b>Demo sample active:</b> This pre-filled sample shows how CVForge works. Create your own blank resume anytime or edit the sample directly.</div><button class="on" data-new="blank">${ICON.plus}<span>Create My Resume</span></button></div>`:''}
  <div class="sechead"><h3>Recent Resumes</h3><button data-nav="resumes">${ICON.file}<span>View all (${list.length})</span></button></div>
  <div class="cards resumes ${list.length<=1?'resumes-solo':''}">${list.slice(0,6).map(resumeCard).join('')}${list.length<3?`<button type="button" class="card new-slot" data-new="blank"><span class="ns-ic">${ICON.plus}</span><b>Create a new resume</b><small>Start blank or tailor a fresh version for a different role</small></button>`:''}${list.length<=1?`<button type="button" class="card new-slot tpl-slot" data-nav="templates"><span class="ns-ic">${ICON.layers}</span><b>Explore ${TEMPLATES.length} templates</b><small>Preview ATS-ready, academic, executive and local CV layouts</small></button>`:''}</div>
  <div class="dashbottom">
    <div class="panel">
      <h3>Recent activity</h3>
      <ul class="activity">${[
        ...edited.slice(0,4).map(p=>`<li><span>${ICON.edit} Edited <b>${escHtml(p.label)}</b></span><small>${when(p.updated)}</small></li>`),
        ex?`<li><span>${ICON.down} Exported <b>${escHtml(ex.ext.toUpperCase())}</b></span><small>${when(ex.at)}</small></li>`:''
      ].filter(Boolean).join('')||'<li><span class="none">No activity yet. Edit or export a resume to see updates here.</span></li>'}</ul>
    </div>
    <div class="panel">
      <h3>Quick actions</h3>
      <div class="qgrid">
        <button data-nav="ats">${ICON.check}<span>ATS Checker</span></button>
        <button data-nav="templates">${ICON.layers}<span>Template Gallery</span></button>
        <button data-set="bak">${ICON.down}<span>Back up JSON</span></button>
        <button data-set="imp">${ICON.up}<span>Restore JSON</span></button>
      </div>
    </div>
  </div>`;
}

let resQuery='',resSort='recent';
function resumesPage(){
  const raw=[...store.list].filter(p=>{
    if(!resQuery.trim())return true;
    const t=TEMPLATES.find(x=>x.id===p.data.tpl)?.name||'';
    return (p.label+' '+t+' '+(p.data.title||'')).toLowerCase().includes(resQuery.toLowerCase());
  });
  if(resSort==='name')raw.sort((a,b)=>a.label.localeCompare(b.label));
  else if(resSort==='complete')raw.sort((a,b)=>completion(b.data)-completion(a.data));
  else raw.sort((a,b)=>(b.updated||0)-(a.updated||0));

  return `<div class="welcome">
    <div><h2>My Resumes</h2><p>${store.list.length} saved locally in this browser.</p></div>
    <div class="row">
      <button class="on" data-new="blank">${ICON.plus}<span>Create New</span></button>
      <button data-new="sample">${ICON.file}<span>Add Sample</span></button>
      <button data-set="imp">${ICON.up}<span>Restore JSON</span></button>
    </div>
  </div>
  <div class="toolbar-row">
    <label class="searchbox">${ICON.search}<input id="rq" aria-label="Search resumes" placeholder="Search resumes..." value="${escHtml(resQuery)}"></label>
    <select id="rsort" aria-label="Sort resumes">
      <option value="recent" ${resSort==='recent'?'selected':''}>Recently edited</option>
      <option value="name" ${resSort==='name'?'selected':''}>Name A–Z</option>
      <option value="complete" ${resSort==='complete'?'selected':''}>Most complete</option>
    </select>
  </div>
  <div class="cards resumes">${raw.map(resumeCard).join('')||`<div class="panel empty-state">${ICON.file}<h3>${store.list.length?'No resumes match':'No saved resumes yet'}</h3><p>${store.list.length?'Try a different search or create a new resume.':'Create a fresh blank resume or load a sample template to get started.'}</p><div class="row"><button class="on" data-new="blank">${ICON.plus}<span>Create New Resume</span></button><button data-new="sample">${ICON.file}<span>Load Sample</span></button></div></div>`}</div>
  <div class="panel dangerzone">
    <div><b>Reset browser storage</b><small>Removes all locally saved resumes, theme preference, and history.</small></div>
    <button id="clear">${ICON.trash}<span>Clear all data</span></button>
  </div>`;
}

let jobText='',atsFilter='all';
function atsPage(){
  const r=report(d),all=analyze(d),crit=all.filter(x=>!x[2]&&x[3]==='High'),warn=all.filter(x=>!x[2]&&x[3]!=='High'),ok=all.filter(x=>x[2]);
  const OK={
    'A two-column layout is selected.':'Single-column layout',
    'Some job dates are not in month and year form.':'Consistent job dates',
    'Emoji or decorative symbols are used.':'No decorative symbols',
    'Your name is missing.':'Name present',
    'No email address was found.':'Email present',
    'No phone number was found.':'Phone present',
    'The professional summary is empty or hidden.':'Summary present',
    'Technical skills are empty or hidden.':'Skills present',
    'There is no work experience or project.':'Experience or projects present',
    'Education is empty or hidden.':'Education present'
  };
  const item=(x,kind)=>`<div class="issue ${kind}">
    <div class="issue-hd">${kind==='pass'?ICON.checkCircle:kind==='crit'?ICON.xCircle:ICON.alert}<b>${escHtml(kind==='pass'?OK[x[5]]||x[0]+' rule passed':x[5])}</b></div>
    ${kind==='pass'?'':`<p>${escHtml(x[6])}</p><button data-fix="${x[4]}">${ICON.edit}<span>Fix this</span></button>`}
  </div>`;
  const showCol=k=>atsFilter==='all'||atsFilter===k;

  const isDemo=d.name==='Sample Candidate';
  const hasSaved=store.list.length>0;
  const isEmpty=![d.name,d.title,d.contact,d.summary,d.skills,...(d.work||[]).map(w=>w.role+w.company+w.bullets),...(d.projects||[]).map(p=>p.name+p.bullets),...(d.education||[]).map(ed=>ed.degree+ed.school)].some(s=>String(s||'').trim());
  $('site').innerHTML=`<div class="welcome">
    <div><h2>ATS Checker</h2><p>Rule-based quality checks. Not a guarantee of passing any employer’s ATS.</p></div>
    <div class="row">
      <select id="atsprof" aria-label="Resume to check">${hasSaved?store.list.map(p=>`<option value="${escHtml(p.id)}" ${p.id===store.active?'selected':''}>${escHtml(p.label)}${p.data.name==='Sample Candidate'?' (Demo)':''}</option>`).join(''):'<option value="">No saved resumes yet</option>'}</select>
      <button class="on" data-nav="editor">${ICON.edit}<span>Edit Resume</span></button>
    </div>
  </div>
  ${isDemo?`<div class="empty demo-banner">${ICON.alert}<div><b>Demo sample selected</b> — This score (${r.score}/100) reflects the built-in <i>Sample Candidate</i> demo resume, not your personal resume.</div><button type="button" class="on" data-new="blank">${ICON.plus}<span>Create my resume</span></button></div>`:''}
  ${!hasSaved?`<div class="empty demo-banner">${ICON.file}<div><b>No saved resumes yet</b> — Create your own resume or load a sample template to calculate a full ATS score (currently 0/100).</div><div class="row"><button type="button" class="on" data-new="blank">${ICON.plus}<span>Create New Resume</span></button><button type="button" data-new="sample">${ICON.file}<span>Load Sample</span></button></div></div>`:isEmpty?`<div class="empty demo-banner">${ICON.tip}<div><b>Empty resume</b> — Add your name, contact info, summary, and experience to calculate a meaningful ATS score (currently 0/100).</div><button type="button" class="on" data-nav="editor">${ICON.edit}<span>Open Editor</span></button></div>`:''}
  <div class="atsgrid">
    <div class="panel scorepanel">
      <div class="score-top">
        ${ring(r.score)}
        <div class="bars">${r.cats.map(c=>`<label>${c.name}<span>${c.got}/${c.max}</span><i style="--w:${100*c.got/c.max}%"></i></label>`).join('')}</div>
      </div>
      <div class="ats-pills">
        <button class="apill crit ${atsFilter==='crit'?'now':''}" data-atsf="crit">${ICON.xCircle}<b>${crit.length}</b><span>Critical</span></button>
        <button class="apill warn ${atsFilter==='warn'?'now':''}" data-atsf="warn">${ICON.alert}<b>${warn.length}</b><span>Warnings</span></button>
        <button class="apill pass ${atsFilter==='pass'?'now':''}" data-atsf="pass">${ICON.checkCircle}<b>${ok.length}</b><span>Passed</span></button>
        <button class="apill ${atsFilter==='all'?'now':''}" data-atsf="all">${ICON.check}<b>${all.length}</b><span>All</span></button>
      </div>
    </div>
    <div class="panel kwpanel">
      <h3>${ICON.target} Job keyword matcher</h3>
      <textarea id="atsjd" aria-label="Job description" placeholder="Paste a job description to check skill & keyword coverage...">${escHtml(jobText)}</textarea>
      <div class="row"><button class="on" id="atsmatch">${ICON.search}<span>Match keywords</span></button></div>
      <div id="atsjr"></div>
    </div>
  </div>
  <div class="cols3 ${atsFilter!=='all'?'single':''}">
    ${showCol('crit')?`<div class="colbox"><h3>${ICON.xCircle} Critical (${crit.length})</h3><div class="colscroll">${crit.map(x=>item(x,'crit')).join('')||'<p class="none">No critical issues found.</p>'}</div></div>`:''}
    ${showCol('warn')?`<div class="colbox"><h3>${ICON.alert} Warnings (${warn.length})</h3><div class="colscroll">${warn.map(x=>item(x,'warn')).join('')||'<p class="none">No warnings found.</p>'}</div></div>`:''}
    ${showCol('pass')?`<div class="colbox"><h3>${ICON.checkCircle} Passed (${ok.length})</h3><div class="colscroll">${ok.map(x=>item(x,'pass')).join('')||'<p class="none">No rules passed yet.</p>'}</div></div>`:''}
  </div>`;
  if(jobText.trim())showKeywords();
}

function showKeywords(){
  const r=matchJob(jobText,d);
  $('atsjr').innerHTML=r.items.length
    ?`<div class="kwres"><div class="kwhead"><b>${r.coverage}% keyword coverage</b><small>${r.items.filter(x=>x.status==='matched').length}/${r.items.length} matched</small></div><div class="chips">${r.items.map(x=>`<span class="kw ${x.status}">${escHtml(x.name)} · ${x.status}</span>`).join('')}</div></div>`
    :'<p class="none">No known keywords found in this description.</p>';
}

const defaultTpl=()=>{try{return localStorage.getItem('cvforge-default-tpl')||'classic'}catch(e){return 'classic'}};
const UI_ACCENTS=[
  ['orange','Blaze Orange','#e34b05'],
  ['obsidian','Obsidian','#141414'],
  ['cobalt','Cobalt','#2563eb'],
  ['emerald','Emerald','#0f7d5c'],
  ['crimson','Crimson','#c81e3a']
];
const curAccent=()=>{try{const a=localStorage.getItem('cvforge-accent');return UI_ACCENTS.some(x=>x[0]===a)?a:'orange'}catch(e){return 'orange'}};
const curDensity=()=>{try{return localStorage.getItem('cvforge-density')||'cozy'}catch(e){return 'cozy'}};
function settingsPage(){
  const dark=document.documentElement.dataset.theme?document.documentElement.dataset.theme==='dark':matchMedia('(prefers-color-scheme: dark)').matches;
  const acc=curAccent(),den=curDensity();
  $('site').innerHTML=`<div class="welcome"><div><h2>Settings</h2><p>Preferences are stored locally in this browser only.</p></div></div>
  <div class="setgrid">
    <div class="panel"><h3>${dark?ICON.sun:ICON.moon} Appearance</h3><p>Switch between light and dark themes across all pages.</p><button data-set="theme" id="settheme">${dark?ICON.sun:ICON.moon}<span>${dark?'Switch to light mode':'Switch to dark mode'}</span></button></div>
    <div class="panel"><h3>${ICON.palette} Accent color</h3><p>Pick a brand color preset for buttons, highlights and active tabs.</p><div class="swatches" role="group" aria-label="Accent color presets">${UI_ACCENTS.map(([id,name,hex])=>`<button type="button" class="swatch ${acc===id?'now':''}" data-accent-pick="${id}" aria-pressed="${acc===id}"><i style="--sw:${hex}"></i><span>${name}</span></button>`).join('')}</div></div>
    <div class="panel"><h3>${ICON.panel} Interface density</h3><p>Choose comfortable spacing or a tighter layout for smaller screens.</p><div class="den-toggle" role="group" aria-label="Interface density"><button type="button" class="${den==='cozy'?'on':''}" data-density-pick="cozy" aria-pressed="${den==='cozy'}">Cozy</button><button type="button" class="${den==='compact'?'on':''}" data-density-pick="compact" aria-pressed="${den==='compact'}">Compact</button></div></div>
    <div class="panel"><h3>${ICON.layers} Default template</h3><label>Used when creating new resumes<select id="deftpl">${TEMPLATES.map(t=>`<option value="${t.id}" ${t.id===defaultTpl()?'selected':''}>${t.name}</option>`).join('')}</select></label></div>
    <div class="panel"><h3>${ICON.db} Backup & restore</h3><p>Restore adds resumes to your list. It never overwrites existing ones.</p><div class="row"><button class="on" data-set="bak">${ICON.down}<span>Back up JSON</span></button><button data-set="imp">${ICON.up}<span>Restore JSON</span></button></div></div>
    <div class="panel"><h3>${ICON.check} Data & privacy</h3><p>Resumes are stored unencrypted in localStorage. Anyone with access to this browser profile can read them.</p><div class="row"><button data-new="sample">${ICON.file}<span>Add sample resume</span></button><button data-nav="resumes">${ICON.grid}<span>Manage resumes</span></button></div></div>
  </div>
  <div class="panel dangerzone">
    <div><b>Clear all browser data</b><small>Deletes all locally stored resumes and resets settings.</small></div>
    <button id="clear">${ICON.trash}<span>Clear all data</span></button>
  </div>`;
}
