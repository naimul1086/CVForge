// Toasts, mobile menu, export menu, skill categories and input warnings
let toastTimer;
new MutationObserver(()=>{const m=$('msg');m.classList.toggle('show',!!m.textContent);clearTimeout(toastTimer);toastTimer=setTimeout(()=>m.classList.remove('show'),5000)}).observe($('msg'),{childList:true,characterData:true,subtree:true});
document.querySelector('header h1').insertAdjacentHTML('afterend',`<button id="menu" aria-expanded="false" aria-label="Toggle menu">${ICON.menu}</button>`);
$('menu').onclick=()=>{
  const open=document.querySelector('header').classList.toggle('open');
  $('menu').setAttribute('aria-expanded',open);
  $('menu').innerHTML=open?ICON.close:ICON.menu;
};
const exportBox=document.querySelector('header details');
exportBox.insertAdjacentHTML('beforeend',(window.claude?'':'<button id="openpdf">Open PDF to print</button>')+'<p class="hint"><b>PDF</b>: ready to send. <b>LaTeX exact layout</b>: looks like the PDF. <b>LaTeX editable</b>: clean source you can change. <b>DOCX</b>: edit in Word. <b>HTML</b>: view in a browser. <b>TXT</b>: paste into forms. <b>JSON</b>: your backup.</p>');
if($('openpdf'))$('openpdf').onclick=()=>run(async()=>{if(await pdfReady())window.open(URL.createObjectURL(makePdf(jspdf.jsPDF,d).output('blob')),'_blank')});
// Skill categories are stored as "Name: skill, skill" lines
const skillRows=()=>d.skills.split('\n').map(l=>{const i=l.indexOf(':');return i<0?['',l]:[l.slice(0,i),l.slice(i+1).trim()]});
const writeSkills=rows=>{d.skills=rows.map(([n,s])=>n?n+': '+s:s).join('\n');const a=form.querySelector('textarea[data-k=skills]');if(a)a.value=d.skills;save();render()};
const drawSkills=box=>box.innerHTML=skillRows().map(([n,s],i)=>`<div class="skill" data-n="${i}"><input aria-label="Category name" placeholder="Category" value="${esc(n)}"><input aria-label="Skills, separated by commas" placeholder="Skills, separated by commas" value="${esc(s)}"><button data-sk="up" aria-label="Move category up">↑</button><button data-sk="del" aria-label="Remove category">✕</button></div>`).join('')+'<div class="row"><button data-sk="add">Add category</button></div>';
function skillEditor(){const sect=form.querySelector('details[data-id=skills]');if(!sect||sect.querySelector('.cats'))return;
sect.querySelector('summary').insertAdjacentHTML('afterend','<div class="cats"></div>');const box=sect.querySelector('.cats');drawSkills(box);
box.addEventListener('input',e=>{e.stopPropagation();writeSkills([...box.querySelectorAll('.skill')].map(r=>[...r.querySelectorAll('input')].map(x=>x.value.replace(/\n/g,' '))));if(typeof updateAtsLive==='function')updateAtsLive();if(typeof scheduleUndo==='function')scheduleUndo()});
sect.querySelector('textarea[data-k=skills]')?.addEventListener('input',()=>drawSkills(box));
box.addEventListener('click',e=>{const a=e.target.dataset.sk;if(!a)return;e.stopPropagation();const rows=skillRows(),i=+e.target.closest('.skill')?.dataset.n;
if(a==='add')rows.push(['New category','']);if(a==='del')rows.splice(i,1);if(a==='up'&&i)[rows[i-1],rows[i]]=[rows[i],rows[i-1]];writeSkills(rows);drawSkills(box);if(typeof updateAtsLive==='function')updateAtsLive();if(typeof scheduleUndo==='function')scheduleUndo()})}
new MutationObserver(skillEditor).observe(form,{childList:true});skillEditor();
// Warnings about things that would silently go wrong
$('note').insertAdjacentHTML('afterend','<div id="warn" role="status"></div>');
function warnings(){const out=[],ok=linkList(d).map(l=>l.key);
for(const [k,v] of Object.entries(d.links))if(v.trim()&&!ok.includes(k))out.push(`The ${LINKS[k].name} link is not a valid address, so it is left out.`);
for(const w of d.work){const a=Date.parse('1 '+w.start),b=Date.parse('1 '+w.end);if(a>b)out.push(`${w.role||'A job'}: the end date is before the start date.`)}
const html=out.map(x=>`<p>${esc(x)}</p>`).join('');if($('warn').innerHTML!==html)$('warn').innerHTML=html}
for(const ev of ['input','click','change'])document.addEventListener(ev,()=>setTimeout(warnings,0),true);warnings();
document.addEventListener('pointerdown',e=>{if(!exportBox.contains(e.target)&&!e.target.closest('#dockx,[data-side=export]'))exportBox.open=false});
exportBox.addEventListener('click',e=>{const b=e.target.closest('button');if(b&&b.id!=='exclose')setTimeout(()=>exportBox.open=false,0)});
