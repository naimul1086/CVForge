// id|name|best for|tags|flags|section order
const TEMPLATES=`classic|Classic Professional|Any role|Experienced|rule|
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
const atsLabel=t=>t.id==='visual'?'Visual: may parse less well':'ATS layout';
const applyTemplate=(data,t)=>{data.design??={};data.tpl=t.id;if(t.order.length)data.order=[...t.order,...data.order.filter(k=>!t.order.includes(k))]};
$('tpl').innerHTML=TEMPLATES.map(t=>`<option value="${t.id}">${t.name}${t.id==='visual'?' (visual)':''}</option>`).join('');
$('tpl').onchange=e=>{applyTemplate(d,TEMPLATES.find(t=>t.id===e.target.value));redraw()};
document.querySelector('header [data-nav]')?.insertAdjacentHTML('afterend','<button data-nav="templates">Templates</button>');
function preview(t,data){try{const copy=JSON.parse(JSON.stringify(data));applyTemplate(copy,t);if(t.id!=='visual')return exactPages(copy);
const b=blocks(copy),e=v=>escHtml(v.replace('\t',' | ')),side=['skills','education','extra'].map(k=>label(copy,k));let head='',cols=['',''],col=1,inHead=true;
for(const [type,x] of b){if(type==='h'){inHead=false;col=side.includes(x)?0:1;cols[col]+=`<h3>${e(x)}</h3>`;continue}const html=type==='name'?`<h2>${e(x)}</h2>`:type==='li'?`<ul><li>${e(x)}</li></ul>`:`<p>${type==='b'?'<b>'+e(x)+'</b>':e(x)}</p>`;if(inHead)head+=html;else cols[col]+=html}
return `<div class="two">${head}<div class="cols"><div>${cols[0]}</div><div>${cols[1]}</div></div></div>`}catch(err){return `<p role="alert">This preview could not be drawn: ${escHtml(err.message)}</p>`}}
const frame=(t,data,cls)=>{const html=preview(t,data);return `<div class="${cls}" role="img" aria-label="${t.name} preview">${cls==='mini'?html.split('</svg>')[0]+(html.startsWith('<svg')?'</svg>':''):html}</div>`};
function gallery(){const tags=['All templates','ATS Optimized',...new Set(TEMPLATES.flatMap(t=>t.tags))];
$('site').innerHTML=`<h2>Templates</h2><div class="row"><button data-nav="dashboard">My resumes</button><input id="q" aria-label="Search templates" placeholder="Search"><select id="tag" aria-label="Filter">${tags.map(x=>`<option>${x}</option>`).join('')}</select><select id="sort" aria-label="Sort"><option value="0">Recommended order</option><option value="1">Name A to Z</option></select></div><p>Choosing a template also sets its recommended section order. You can move sections afterwards.</p><div class="cards" id="grid"></div>`;
const fill=()=>{const q=$('q').value.toLowerCase(),tag=$('tag').value;
const list=TEMPLATES.filter(t=>(t.name+' '+t.best).toLowerCase().includes(q)&&(tag==='All templates'||(tag==='ATS Optimized'?t.id!=='visual':t.tags.includes(tag))));
if($('sort').value==='1')list.sort((a,b)=>a.name.localeCompare(b.name));
$('grid').innerHTML=list.map(t=>`<div class="card"><div class="thumb" role="button" tabindex="0" data-zoom="${t.id}" aria-label="Enlarge ${t.name}">${frame(t,sample(),'mini')}</div><h3>${t.name}</h3><p>${t.tags.join(', ')}<br><b>${atsLabel(t)}</b><br>Best for: ${t.best}<br>${t.id==='visual'?'Two columns':'One column'}, ${STYLE[t.id].serif?'serif':'sans-serif'}, A4</p><div class="row"><button class="on" data-use="${t.id}">Select template</button><button data-look="${t.id}">Preview with my data</button></div></div>`).join('')||'<p>No templates match.</p>'};
$('q').oninput=$('tag').onchange=$('sort').onchange=fill;fill()}
document.body.insertAdjacentHTML('beforeend','<dialog id="zoom" aria-label="Template preview"></dialog>');
function enlarge(id,data){const t=TEMPLATES.find(x=>x.id===id),box=$('zoom');
box.innerHTML=`<div class="row"><button class="on" data-use="${id}">Select template</button><button data-look="${id}">Show my data</button><button data-close="1">Close</button><b>${t.name}</b></div>${frame(t,data,'big')}`;
if(!box.open)box.showModal()}
document.addEventListener('click',e=>{const el=e.target.closest('[data-use],[data-look],[data-zoom],[data-close]');
if(e.target===$('zoom'))return $('zoom').close();if(!el)return;const {use,look,zoom,close}=el.dataset;
if(zoom)enlarge(zoom,sample());if(look)enlarge(look,d);if(close)$('zoom').close();
if(use){$('zoom').close();applyTemplate(d,TEMPLATES.find(t=>t.id===use));save();go('editor')}});
addEventListener('hashchange',()=>$('zoom').close());
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.dataset?.zoom){e.preventDefault();enlarge(e.target.dataset.zoom,sample())}});
