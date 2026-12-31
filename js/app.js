const $=id=>document.getElementById(id);
const PKEY='cvforge-profiles';
let store,d,locked=false;
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const profile=(label,data)=>({id:uid(),label,data});
const emptyResume=()=>clean({name:'',title:'',contact:'',summary:'',skills:'',extra:'',work:[],projects:[],education:[]});
try{const raw=localStorage.getItem(PKEY);
if(raw){const s=JSON.parse(raw);store={active:s.active||'',list:(s.list||[]).map(p=>({id:p.id,label:p.label,updated:p.updated,data:clean(p.data)}))}}
else{const old=localStorage.getItem('cvforge-preview');if(old){const p=profile('My resume',clean(JSON.parse(old)));store={active:p.id,list:[p]}}else store={active:'',list:[]}}}
catch(e){locked=true}
if(!store||!Array.isArray(store.list))store={active:'',list:[]};
const current=()=>store.list.find(p=>p.id===store.active)||store.list[0]||null;
d=current()?current().data:emptyResume();
for(const p of store.list)Object.defineProperty(p,'seen',{value:JSON.stringify(p.data),writable:true,configurable:true});
const ensureProfile=()=>{let c=current();if(c)return c;const lbl=(typeof $('pname')?.value==='string'&&$('pname').value.trim()&&$('pname').value!=='My resume'?$('pname').value.trim():'')||(d.name&&d.name.trim())||'My resume';c=profile(lbl,d);c.updated=Date.now();store.list.push(c);store.active=c.id;if($('prof'))$('prof').innerHTML=store.list.map(p=>`<option value="${esc(p.id)}">${esc(p.label)}</option>`).join('');if($('prof'))$('prof').value=c.id;return c};
const save=()=>{if(locked){const sv=$('saved');if(sv){sv.textContent='Save off';sv.title='Browser storage unavailable — use Back up JSON'}return}const c=ensureProfile(),now=JSON.stringify(d);c.data=d;if(!c.seen||c.seen!==now)c.updated=Date.now();Object.defineProperty(c,'seen',{value:now,writable:true,configurable:true});try{localStorage.setItem(PKEY,JSON.stringify(store));const sv=$('saved');if(sv){sv.textContent='Saved';sv.classList.remove('err');sv.title='Saved locally in this browser'}}catch(e){const sv=$('saved');if(sv){sv.textContent='Save failed';sv.classList.add('err');sv.title='Storage full or blocked — use Back up JSON'}say('Could not save: browser storage is full or unavailable. Use Back up JSON.')}};
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const safePhoto=u=>typeof u==='string'&&/^data:image\/(png|jpe?g|webp|gif);base64,[a-z0-9+/=\s]+$/i.test(u)?u:'';
function body(text){let out='',list=false;for(const l of text.split('\n')){const s=l.trim(),b=/^[-•]\s*/.test(s);if(list&&!b){out+='</ul>';list=false}if(!s)continue;if(b){if(!list){out+='<ul>';list=true}out+='<li>'+esc(s.replace(/^[-•]\s*/,''))+'</li>'}else out+=`<p${s.startsWith('## ')?' class="t"':''}>${entryHtml(s.replace(/^## /,''),styleOf(d),esc)}</p>`}return out+(list?'</ul>':'')}
function render(){
const sec=k=>!d.hide.includes(k)&&val(d,k).trim()?`<section><h3>${esc(label(d,k))}</h3>${body(val(d,k))}</section>`:'';
const photo=safePhoto(d.photo);
const pic=STYLE[d.tpl].photo&&photo?`<img class="pic" src="${photo}" alt="Profile photo">`:'';
const head=pic+`<h2>${esc(d.name)}</h2><p>${esc(d.title)}</p><p>${esc(d.contact)}</p>${linksHtml(d)}`;
const side=['skills','education','extra'];
$('paper').className=d.tpl;
let css=$('tplcss');if(!css){css=document.head.appendChild(document.createElement('style'));css.id='tplcss'}css.textContent=templateCss(styleOf(d),'#paper')+`#paper{padding:${styleOf(d).px}px}`;
$('paper').innerHTML=head+(d.tpl==='visual'?`<div class="cols"><div>${d.order.filter(k=>side.includes(k)).map(sec).join('')}</div><div>${d.order.filter(k=>!side.includes(k)).map(sec).join('')}</div></div>`:d.order.map(sec).join(''));
paginate();fit()}
function fit(){$('paper').style.zoom=Math.min(1,($('wrap').clientWidth-4)/794||1)}
function field(k,label,area){return `<label>${label}${area?`<textarea data-k="${k}">${esc(d[k])}</textarea>`:`<input data-k="${k}" value="${esc(d[k])}">`}</label>`}
function entries(k){return d[k].map((e,i)=>`<fieldset><legend>${names[k]} ${i+1}</legend>${[...shape[k],['bullets','Bullet points, one per line']].map(([f,label])=>`<label>${label}${f==='bullets'?`<textarea data-k="${k}" data-i="${i}" data-f="${f}">${esc(e[f])}</textarea>`:f==='gpaType'?`<select data-k="${k}" data-i="${i}" data-f="${f}"><option value="GPA" ${e[f]!=='CGPA'?'selected':''}>GPA</option><option value="CGPA" ${e[f]==='CGPA'?'selected':''}>CGPA</option></select>`:`<input data-k="${k}" data-i="${i}" data-f="${f}" value="${esc(e[f])}"${f==='gpa'?' placeholder="e.g. 3.52 / 4.00 or 5.00 / 5.00"':''}>`}</label>`).join('')}<div class="row"><button data-eup="${k}" data-i="${i}">Move entry up</button><button data-del="${k}" data-i="${i}">Delete entry</button></div></fieldset>`).join('')+`<div class="row"><button data-add="${k}">Add entry</button></div>`}
function build(open=['personal']){
const box=(id,t,h)=>`<details data-id="${id}" ${open.includes(id)?'open':''}><summary>${t}</summary>${h}</details>`;
$('form').innerHTML=box('personal','Personal information',field('name','Full name')+field('title','Job title')+field('contact','Contact line: location, email, phone')+Object.keys(LINKS).map(k=>`<label>${LINKS[k].name} link (optional)<input data-link="${k}" value="${esc(d.links[k])}"></label>`).join('')+`<label>Show links as<select id="lstyle"><option value="address">Address (best for ATS)</option><option value="icon" ${d.linkStyle==='icon'?'selected':''}>Icons only</option></select></label>`)+d.order.map(k=>box(k,esc(label(d,k))+(d.hide.includes(k)?' (hidden)':''),(shape[k]?entries(k):k.startsWith('c_')?`<label>Section heading<input data-title="${k}" value="${esc(d.titles[k])}"></label>`+field(k,'Content, start bullet lines with -',1)+`<div class="row"><button data-drop="${k}">Delete section</button></div>`:field(k,'Content',1))+`<div class="row"><button data-up="${k}">Move section up</button><button data-down="${k}">Move section down</button><button data-hide="${k}">${d.hide.includes(k)?'Show':'Hide'} section</button></div>`)).join('')+`<div class="row"><select id="newsec" aria-label="New section type">${['Awards','Languages','Publications','Volunteer Experience','Leadership','Hackathons','Open Source Contributions','Custom Section'].map(x=>`<option>${x}</option>`).join('')}</select><button data-section="1">Add section</button></div>`;
$('tpl').value=d.tpl;
const cur=current();
$('prof').innerHTML=store.list.length?store.list.map(p=>`<option value="${esc(p.id)}">${esc(p.label)}</option>`).join(''):'<option value="">New resume</option>';
$('prof').value=cur?cur.id:'';
$('pname').value=cur?cur.label:'My resume'}
const redraw=()=>{const open=[...document.querySelectorAll('details[open]')].map(x=>x.dataset.id);save();build(open);render()};
$('form').oninput=e=>{if(e.target.id==='newsec'||e.target.id==='stepjump')return;if(e.target.id==='lstyle'){d.linkStyle=e.target.value;save();render();return}const lk=e.target.dataset.link;if(lk){d.links[lk]=e.target.value;save();render();return}const tk=e.target.dataset.title;if(tk){d.titles[tk]=e.target.value;save();render();return}const {k,i,f}=e.target.dataset;if(!k)return;if(f)d[k][i][f]=e.target.value;else d[k]=e.target.value;save();render()};
let pending='',pendTimer=null;
const twice=(el,key,msg='Click again to confirm')=>{if(pending===key){pending='';clearTimeout(pendTimer);return true}pending=key;const orig=el.textContent;el.textContent=msg;clearTimeout(pendTimer);pendTimer=setTimeout(()=>{if(pending===key){pending='';el.textContent=orig}},5000);return false};
$('form').onclick=e=>{const t=e.target,{up,down,hide,add,del,eup,i}=t.dataset,k=up||down||hide;
const {section,drop}=t.dataset;
if(section){const id='c_'+uid();d.titles[id]=$('newsec').value;d[id]='';d.order.push(id);save();build([id]);render();return}
if(drop){if(!twice(t,drop))return;d.order=d.order.filter(x=>x!==drop);d.hide=d.hide.filter(x=>x!==drop);delete d[drop];delete d.titles[drop]}
else if(add)d[add].push(blank(add));
else if(eup){const n=+i;if(!n)return;[d[eup][n-1],d[eup][n]]=[d[eup][n],d[eup][n-1]]}
else if(del){if(!twice(t,del+i))return;d[del].splice(+i,1)}
else if(hide)d.hide=d.hide.includes(k)?d.hide.filter(x=>x!==k):[...d.hide,k];
else if(k){const a=d.order.indexOf(k),b=a+(up?-1:1);if(b<0||b>=d.order.length)return;[d.order[a],d.order[b]]=[d.order[b],d.order[a]]}
else return;redraw()};
const open_=p=>{if(!p)return;store.active=p.id;d=p.data;pending='';$('delp').textContent='Delete profile';save();if(typeof syncUndoOwner==='function')syncUndoOwner();build();render()};
$('prof').onchange=e=>open_(store.list.find(p=>p.id===e.target.value));
$('pname').onchange=e=>{const c=ensureProfile();c.label=e.target.value.trim()||'Untitled';redraw()};
$('newp').onclick=()=>{const lbl=current()?current().label+' copy':'New resume copy';const p=profile(lbl,JSON.parse(JSON.stringify(d)));store.list.push(p);open_(p)};
$('delp').onclick=e=>{if(!store.list.length)return say('No saved resume to delete.');if(!twice(e.target,'p'+store.active))return;store.list=store.list.filter(p=>p.id!==store.active);if(!store.list.length){store.active='';d=emptyResume();try{localStorage.setItem(PKEY,JSON.stringify(store))}catch(err){}if(typeof go==='function')go('dashboard');else{build();render()}return}open_(store.list[0])};
$('tpl').onchange=e=>{d.tpl=e.target.value;save();render()};
$('theme').onclick=()=>{const r=document.documentElement,dark=r.dataset.theme?r.dataset.theme==='dark':matchMedia('(prefers-color-scheme: dark)').matches;r.dataset.theme=dark?'light':'dark'};
let armed=false;
$('reset').onclick=e=>{if(!armed){armed=true;e.target.textContent='Click again to replace your text';return}armed=false;e.target.textContent='Restore sample';d=sample();save();build();render()};
const syncTabBtn=()=>{const tb=$('tab');if(tb){const pv=document.body.classList.contains('pv');if(typeof ICON!=='undefined')tb.innerHTML=pv?`${ICON.edit}<span>Edit</span>`:`${ICON.eye}<span>Preview</span>`;else tb.textContent=pv?'Edit':'Preview'}if(typeof syncMobStepper==='function')syncMobStepper()};
$('tab').onclick=()=>{document.body.classList.toggle('pv');syncTabBtn();fit()};
addEventListener('resize',fit);
const say=t=>$('msg').textContent=t;
const dl=window.claude?.use?claude.use('downloads').catch(()=>null):null;
async function give(ext,data,fixed){const filename=fixed||(d.name.trim().replace(/[^\p{L}\p{M}\p{N}]+/gu,'_')||'resume')+'_Resume.'+ext;
const api=await dl;
if(api)await api.save({filename,data});
else if(window.claude)return say('Downloads are not available in this view.');
else{const a=document.createElement('a');a.href=URL.createObjectURL(data);a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
say(filename+' is ready.')}
async function run(fn){try{if(!d.name.trim())return say('Add your full name before exporting.');await fn()}catch(e){say('Export did not finish: '+(e.message||e.code||'unknown error'))}}
const pdfReady=async()=>{const text=blocks(d).map(x=>x[1]).join(' '),bad=[...new Set(text.match(BADPDF))];
if(bad.length){say(`The PDF cannot write: ${bad.slice(0,8).join(' ')} . Remove these characters, or download DOCX.`);return false}if(isBn(text))await bnLoad();return true};
$('pdf').onclick=()=>run(async()=>{if(await pdfReady())await give('pdf',makePdf(jspdf.jsPDF,d).output('blob'))});
$('docx').onclick=()=>run(async()=>give('docx',await docx.Packer.toBlob(makeDocx(docx,d))));
const latexOut=async(tex,editable)=>{const files=[],bn=tex.includes('NotoSansBengali'),photo=!editable&&STYLE[d.tpl].photo&&d.photo,base=(d.name.trim().replace(/[^\p{L}\p{M}\p{N}]+/gu,'_')||'resume')+'_Resume';
if(bn)for(const [k,n] of [['normal','Regular'],['bold','Bold']])files.push({name:`NotoSansBengali-${n}.ttf`,data:bytes(BNDATA[k])});
if(photo)files.push({name:photoName(d),data:bytes(d.photo.split(',')[1])});
if(!files.length)return give(window.claude?'tex.txt':'tex',new Blob([tex],{type:'text/plain'}));
files.unshift({name:base+'.tex',data:tex});files.push({name:'README.txt',data:`Overleaf: New project, Upload project, choose this ZIP${bn?', then Menu, Compiler, XeLaTeX':''}.\nLocal: unzip and run ${bn?'xelatex':'pdflatex'} ${base}.tex\n`});
await give('zip',zipStore(files));say(bn?'ZIP ready. In Overleaf choose the XeLaTeX compiler.':'ZIP ready with the .tex file and photo.')};
$('tex').onclick=()=>run(async()=>{if(await pdfReady())await latexOut(makeLatexExact(d))});
$('html').onclick=()=>run(()=>give('html',new Blob([makeHtml(d)],{type:'text/html'})));
$('txt').onclick=()=>run(()=>give('txt',new Blob([makeText(d)],{type:'text/plain'})));
$('texedit').onclick=()=>run(async()=>{if(!await pdfReady())return;const tex=makeLatex(d);await latexOut(isBn(blocks(d).map(x=>x[1]).join(' '))?bnDocument(tex):tex,true)});
$('bak').onclick=()=>run(()=>give('json',new Blob([JSON.stringify({version:2,...store},null,2)],{type:'application/json'})));
$('imp').onclick=()=>$('file').click();
$('file').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;
try{
  if(f.size>5*1024*1024)throw new Error('File is larger than 5 MB.');
  const x=JSON.parse(await f.text());
  if(!x||typeof x!=='object'||Array.isArray(x))throw new Error('Root must be a JSON object.');
  const isResumeObj=o=>o&&typeof o==='object'&&!Array.isArray(o)&&['name','title','contact','summary','skills','work','projects','education','order','tpl'].some(k=>k in o);
  let rawItems;
  if('list' in x){
    if(!Array.isArray(x.list)||!x.list.length)throw new Error('Backup list is empty.');
    rawItems=x.list.map(p=>{if(!p||typeof p!=='object'||!isResumeObj(p.data))throw new Error('Malformed profile entry.');return {label:typeof p.label==='string'&&p.label.trim()?p.label.trim().slice(0,80):'Restored resume',data:p.data}});
  }else if(isResumeObj(x)){
    rawItems=[{label:typeof x.name==='string'&&x.name.trim()?x.name.trim().slice(0,80):'Restored resume',data:x}];
  }else{
    throw new Error('Unrecognized backup format.');
  }
  const items=rawItems.map(p=>{const cd=clean(p.data);if(cd.photo&&!safePhoto(cd.photo))cd.photo='';return profile(p.label,cd)});
  store.list.push(...items);open_(items[0]);say(items.length+' profile(s) restored from backup.');
}catch(err){say('Invalid CVForge backup file. Nothing was changed.')}};
build();render();

if(locked)say('Saved data could not be read, so auto-save is off to protect it.');
// ATS health panel
function health(){const box=$('health');if(box.hidden)return;const r=report(d),rank={High:0,Medium:1,Low:2};
box.innerHTML=`<h2>Resume quality: ${r.score} / 100</h2><p>${r.cats.map(c=>`${c.name}: ${c.got} of ${c.max}`).join('<br>')}</p><p><small>This is a rule-based resume quality assessment, not a guarantee of passing any employer's ATS. It does not check spelling or grammar.</small></p>`+
(r.issues.sort((a,b)=>rank[a[3]]-rank[b[3]]).map(x=>`<div class="issue"><b>${x[3]}:</b> ${esc(x[5])} ${esc(x[6])}<br><button data-go="${x[4]}">${x[4]==='template'?'Change layout':'Go to section'}</button></div>`).join('')||'<p>No issues found by these rules.</p>')}
$('check').onclick=e=>{const box=$('health');box.hidden=!box.hidden;e.target.textContent=box.hidden?'Check resume':'Close check';document.body.classList.toggle('pv',!box.hidden);syncTabBtn();health();fit()};
$('health').onclick=e=>{const go=e.target.dataset.go;if(!go)return;
document.body.classList.remove('pv');syncTabBtn();
if(go==='template')return $('tpl').focus();
const el=document.querySelector(`details[data-id="${go}"]`);el.open=true;el.scrollIntoView({block:'start'});el.querySelector('summary').focus()};
let timer;for(const ev of ['input','click','change'])document.addEventListener(ev,()=>{clearTimeout(timer);timer=setTimeout(health,300)});
// Job description panel
$('check').insertAdjacentHTML('beforebegin','<button id="match">Match a job</button>');
$('wrap').insertAdjacentHTML('afterbegin','<section id="jobs" hidden><h2>Match a job</h2><label>Paste the job description<textarea id="jd"></textarea></label><div class="row"><button class="on" id="analyze">Analyze</button></div><div id="jr"></div></section>');
$('match').onclick=e=>{const box=$('jobs');box.hidden=!box.hidden;e.target.textContent=box.hidden?'Match a job':'Close job match';document.body.classList.toggle('pv',!box.hidden);fit()};
function showMatch(){const r=matchJob($('jd').value,d);
if(!r.items.length)return $('jr').innerHTML='<p>No known technical terms were found. Paste the full requirements list.</p>';
const list=(title,a,extra)=>a.length?`<div class="issue"><b>${title}</b>${a.map(x=>`<br>${esc(x.name)} (${x.kind})${extra?extra(x):''}`).join('')}</div>`:'';
const gaps=r.items.filter(x=>x.status!=='matched');
$('jr').innerHTML=`<h2>Keyword coverage: ${r.coverage}%</h2><p><small>Local keyword rules, not AI. A match does not prove you qualify.</small></p>`+
list('Matched',r.items.filter(x=>x.status==='matched'),x=>x.weak?'. Only listed; show it in a job or project bullet if you used it':'')+
list('Partly matched',r.items.filter(x=>x.status==='partial'),x=>'. You list '+esc(x.related.join(', ')))+
list('Missing',r.items.filter(x=>x.status==='missing'))+
(r.projects.length?`<div class="issue"><b>Relevant projects</b><br>${r.projects.map(esc).join('<br>')}</div>`:'')+
(r.facts.length?`<div class="issue"><b>Check these requirements yourself</b><br>${r.facts.map(esc).join('<br>')}</div>`:'')+
(gaps.length?`<div class="issue"><b>Tick only skills you really have</b>${gaps.map(x=>`<label><input type="checkbox" style="display:inline;width:auto" value="${esc(x.name)}"> ${esc(x.name)}</label>`).join('')}</div>`:'')+
'<div class="row"><button id="tailor">Create tailored copy</button></div><p><small>Your current profile stays unchanged. Ticked skills are added only to the copy.</small></p>'}
$('jobs').onclick=e=>{if(e.target.id==='analyze')showMatch();
if(e.target.id!=='tailor')return;
const add=[...document.querySelectorAll('#jr input:checked')].map(x=>x.value),p=profile(current().label+' (tailored)',JSON.parse(JSON.stringify(d)));
if(add.length)p.data.skills+=(p.data.skills.trim()?'\n':'')+'Additional: '+add.join(', ');
store.list.push(p);open_(p);showMatch();say('Created '+p.label+'. Your original profile was not changed.')};
// A4 page view: pushes blocks that would cross a page edge onto the next sheet
var exactView;
function paginate(){
const exact=exactView||d.design.onepage||d.tpl==='navyserif';$('paper').classList.toggle('exact',!!exact);
if(exact){const p=$('paper');p.style.zoom=1;p.classList.remove('paged');p.innerHTML=exactPages(d);const {z,pages}=layoutResume(d),pt=d.tpl==='navyserif'?'10.0':((styleOf(d).small?10:10.5)*styleOf(d).k*z).toFixed(1);p.style.minHeight='0';
$('note').textContent=(d.tpl==='navyserif'&&!exactView&&!d.design.onepage?'Exact LaTeX-matched ATS layout. ':'Exact view: the PDF and LaTeX downloads look like this. ')+`${pages.length} page${pages.length>1?'s':''}, body text ${pt} pt.`+(+pt<9?' This is too small to read comfortably. Remove some content.':'');return}const p=$('paper'),H=1123,G=16,m=styleOf(d).px;p.style.zoom=1;p.style.minHeight=H+'px';p.classList.remove('paged');
let pages=1,info='';
if(d.tpl!=='visual'){for(const el of p.querySelectorAll('h2,h3,p,li')){const top=el.offsetTop,page=Math.floor(top/(H+G)),end=page*(H+G)+H-m,need=el.offsetHeight+(el.tagName==='H3'||el.classList.contains('t')?36:0);
if(top+need>end&&need<H-2*m){const gap=(page+1)*(H+G)+m-top;el.style.marginTop=gap+'px';el.dataset.push=1}
pages=Math.max(pages,Math.floor(el.offsetTop/(H+G))+1)}
p.classList.add('paged');p.style.minHeight=pages*(H+G)-G+'px'}
try{const n=makePdf(jspdf.jsPDF,d).getNumberOfPages();info=` PDF length: ${n} page${n>1?'s':''}.`}catch(e){}
$('note').textContent=(d.tpl==='visual'?'Visual layouts may be less compatible with some ATS parsers. Downloads use a single-column layout.':'Single-column ATS layout. Page breaks here are approximate.')+(d.linkStyle==='icon'?' Icon-only links may not be read by ATS.':'')+info}
