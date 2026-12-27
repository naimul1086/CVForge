// Local writing help and design controls. Nothing is added to a resume without a click.
const ROLES={'Software Engineer':'Java,Python,SQL,Git,Unit Testing,REST APIs','Java Developer':'Java,Spring Boot,Hibernate / JPA,Maven,JUnit,SQL','Spring Boot Developer':'Spring Boot,Spring Security,REST APIs,JWT Authentication,PostgreSQL,Docker',
'Backend Developer':'REST APIs,PostgreSQL,MySQL,Redis,Docker,Unit Testing','Frontend Developer':'HTML,CSS,JavaScript,TypeScript,React,Accessibility','Full Stack Developer':'JavaScript,React,Node.js,SQL,REST APIs,Git',
'Android Developer':'Kotlin,Jetpack Compose,MVVM,Room,Retrofit,Coroutines,Hilt,Firebase','Kotlin Developer':'Kotlin,Coroutines,Ktor,JUnit,Gradle','React Developer':'React,TypeScript,Redux,Next.js,Jest',
'Python Developer':'Python,Django,FastAPI,PostgreSQL,pytest','DevOps Engineer':'Linux,Docker,Kubernetes,CI/CD,Terraform,AWS','QA Engineer':'Test Planning,Selenium,Postman,API Testing,JIRA',
'Software Tester':'Manual Testing,Test Cases,Bug Reporting,Regression Testing','Mobile Application Developer':'Flutter,Kotlin,Swift,Firebase,REST APIs','Data Engineer':'Python,SQL,Spark,Airflow,Kafka','Machine Learning Engineer':'Python,PyTorch,TensorFlow,Pandas,SQL'};
const VERBS='Developed,Implemented,Designed,Optimized,Automated,Integrated,Built,Improved,Maintained,Deployed,Refactored,Tested,Delivered'.split(',');
const DESIGN={font:['Font',{'':'Template default',sans:'Sans-serif',serif:'Serif'}],size:['Text size',{'':'Normal',small:'Smaller',large:'Larger'}],
line:['Line and section spacing',{'':'Normal',tight:'Tight',relaxed:'Relaxed'}],margin:['Page margins',{'':'Template default',narrow:'Narrow',wide:'Wide'}],
color:['Accent colour',{'':'Template default','000000':'Black','1f3a68':'Navy','0f6b66':'Teal','1e6b3c':'Green','7a1f2b':'Maroon','3b2f8f':'Indigo'}]};
let lastBullet=null,tipsSugOpen=false;const opened=new Set();
const roleList=role=>ROLES[role].split(',').filter(s=>!d.skills.toLowerCase().includes(s.toLowerCase())).map(s=>`<label><input type="checkbox" style="display:inline;width:auto" value="${esc(s)}"> ${esc(s)}</label>`).join('')||'<p>These are already listed.</p>';
const panel=(id,title,html)=>`<details class="tool" data-id="${id}" ${opened.has(id)?'open':''}><summary>${title}</summary>${html}</details>`;
function tools(){if(form.querySelector('[data-id=help]'))return;const n=d.summary.trim().split(/\s+/).filter(Boolean).length;
const tipIcon=typeof ICON!=='undefined'&&ICON.tip?ICON.tip:'';
const helpSug=`<div class="ready"><button type="button" class="sug-toggle" data-tips-sug="1" aria-expanded="${tipsSugOpen}">${tipIcon}<span>${tipsSugOpen?'Hide suggestions':'Show suggestions'}</span></button>`+(tipsSugOpen?`<div class="sug-body"><p>Click in a bullet box, then pick a verb to start a new line.</p><div class="row">${VERBS.map(v=>`<button type="button" data-verb="${v}">${v}</button>`).join('')}</div><label>Suggest skills for a role<select id="role"><option value="">Choose a role</option>${Object.keys(ROLES).map(r=>`<option>${r}</option>`).join('')}</select></label><div id="sugg"></div><div class="row"><button type="button" id="addsk">Add ticked skills (only ones you know)</button></div></div>`:'')+'</div>';
form.insertAdjacentHTML('beforeend',panel('help','Resume Tips',`<p><b>Bullet:</b> action verb + what you did + technology + result. <b>STAR:</b> situation, task, action, result. Use only true numbers.</p><p><b>Summary</b> (${n} words, ${d.summary.length} characters; aim for 15 to 60 words). Pattern: [Role] with [real experience] in [skills], focused on [area].</p>${helpSug}`)+
panel('design','Design',Object.entries(DESIGN).map(([k,[label,opts]])=>`<label>${label}<select data-design="${k}">${Object.entries(opts).map(([v,t])=>`<option value="${v}" ${(d.design[k]||'')===v?'selected':''}>${t}</option>`).join('')}</select></label>`).join('')+'<div class="row"><button id="dreset">Reset design</button></div>'))}
new MutationObserver(tools).observe(form,{childList:true});tools();
form.addEventListener('toggle',e=>{if(e.target.classList?.contains('tool'))opened[e.target.open?'add':'delete'](e.target.dataset.id)},true);
form.addEventListener('focusin',e=>{const {f,k,i}=e.target.dataset;if(f==='bullets')lastBullet={k,i:+i}});
// keep panel controls away from the editor's own input handler
document.addEventListener('input',e=>{if(!e.target.closest?.('.tool'))return;e.stopPropagation();
const key=e.target.dataset.design;if(key){d.design[key]=e.target.value;save();render()}
if(e.target.id==='role')$('sugg').innerHTML=e.target.value?roleList(e.target.value):''},true);
form.addEventListener('click',e=>{const t=e.target;
if(t.closest('[data-tips-sug]')){tipsSugOpen=!tipsSugOpen;opened.add('help');form.querySelectorAll('[data-id=help],[data-id=design]').forEach(x=>x.remove());tools();return}
if(t.dataset.verb){const entry=lastBullet&&d[lastBullet.k][lastBullet.i];if(!entry)return say('Click inside a bullet box first.');
entry.bullets+=(entry.bullets.trim()?'\n':'')+t.dataset.verb+' ';const {k,i}=lastBullet;redraw();
const area=form.querySelector(`textarea[data-k="${k}"][data-i="${i}"]`);area.closest('details').open=true;area.focus();area.setSelectionRange(area.value.length,area.value.length)}
if(t.id==='addsk'){const add=[...form.querySelectorAll('#sugg input:checked')].map(x=>x.value);if(!add.length)return say('Tick at least one skill you really have.');
d.skills+=(d.skills.trim()?'\n':'')+'Other: '+add.join(', ');redraw()}
if(t.id==='dreset'){d.design={};redraw()}});
