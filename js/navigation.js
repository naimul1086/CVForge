// Landing page and dashboard, routed by the address hash
document.body.insertAdjacentHTML('afterbegin','<div id="site"></div>');
document.querySelector('header h1').insertAdjacentHTML('afterend','<button data-nav="dashboard">Dashboard</button>');
const completion=data=>{const c=report(data).cats.find(x=>x.name==='Completeness');return Math.round(100*c.got/c.max)};
const blankResume=()=>clean({name:'',title:'',contact:'',summary:'',skills:'',extra:'',work:[],projects:[],education:[]});
function view(){const v=['dashboard','editor','templates'].includes(location.hash.slice(1))?location.hash.slice(1):'home';
document.body.dataset.view=v;pending='';
if(v==='editor'){build(['personal']);render();return}
if(v==='templates')return gallery();
$('site').innerHTML=v==='home'?`<div class="hero"><h1>CVForge</h1><p><b>Build Your Career. Present Your Potential.</b></p><p>Write once, check it against a job post, and download an ATS-friendly resume.</p><div class="row"><button class="on" data-new="blank">Create my resume</button><button data-new="sample">Start with a sample</button><button data-nav="dashboard">My resumes</button><button data-nav="templates">Explore templates</button></div></div>
<div class="cards">${[['ATS layouts','Single-column templates with selectable text.'],['Six formats','PDF, DOCX, LaTeX, HTML, TXT and a JSON backup.'],['Job matching','Keyword coverage and a rule-based quality check.'],['Private','Your resume data stays in your browser unless you explicitly export it or connect an external service.']].map(x=>`<div class="card"><h3>${x[0]}</h3><p>${x[1]}</p></div>`).join('')}</div><ol class="steps"><li>1. Enter your details</li><li>2. Pick a template</li><li>3. Check against the job</li><li>4. Download</li></ol><p class="foot">CVForge · Professional Resume Builder</p>`
:`<h2>My resumes</h2><div class="row"><button class="on" data-new="blank">Create new resume</button><button data-new="sample">Start with a sample</button><button data-nav="home">Home</button></div><div class="cards">${[...store.list].sort((a,b)=>(b.updated||0)-(a.updated||0)).map(p=>`<div class="card" data-id="${escHtml(p.id)}"><input aria-label="Resume name" value="${escHtml(p.label)}"><p>${completion(p.data)}% complete<br><small>${p.updated?'Edited '+new Date(p.updated).toLocaleString():'Not edited yet'}</small></p><div class="row"><button class="on" data-act="open">Open</button><button data-act="copy">Duplicate</button><button data-act="pdf">PDF</button><button data-act="del">Delete</button></div></div>`).join('')}</div>`}
const go=v=>{if(location.hash==='#'+v)view();else location.hash=v};
const select=p=>{store.active=p.id;d=p.data;save()};
document.addEventListener('click',e=>{const t=e.target.closest('[data-nav],[data-new],[data-act]')||e.target,{nav,act}=t.dataset,kind=t.dataset.new;
if(nav)return go(nav);
if(kind){const p=profile(kind==='sample'?'Sample resume':'Untitled resume',kind==='sample'?sample():blankResume());p.updated=Date.now();store.list.push(p);select(p);return go('editor')}
if(!act)return;const p=store.list.find(x=>x.id===t.closest('.card').dataset.id);
if(act==='open'){select(p);go('editor')}
if(act==='copy'){const c=profile(p.label+' copy',JSON.parse(JSON.stringify(p.data)));c.updated=Date.now();store.list.push(c);save();view()}
if(act==='pdf'){select(p);$('pdf').click()}
if(act==='del'){if(store.list.length<2)return say('Keep at least one resume.');if(!twice(t,'h'+p.id))return;store.list=store.list.filter(x=>x!==p);select(current());view()}});
$('site').onchange=e=>{const c=e.target.closest('.card');if(!c)return;const p=store.list.find(x=>x.id===c.dataset.id);p.label=e.target.value.trim()||'Untitled';save()};
addEventListener('hashchange',view);view();
