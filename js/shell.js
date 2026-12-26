// Navigation structure and keyboard focus
const head=document.querySelector('header');
for(const [label,ids] of [['Pages',['[data-nav=dashboard]','[data-nav=templates]']],['Resume profile',['#prof','#pname','#newp','#delp']],['Template',['#tpl']],['Tools',['#match','#check']],['Files',['details','#imp','#file']],['Preferences',['#theme','#reset']]]){
const found=ids.map(s=>head.querySelector(s)).filter(Boolean);if(!found.length)continue;const g=document.createElement('div');g.className='grp';g.setAttribute('role','group');g.setAttribute('aria-label',label);g.append(...found);head.insertBefore(g,$('tab'))}
head.setAttribute('aria-label','Main toolbar');document.querySelector('main').setAttribute('aria-label','Resume editor');
document.body.insertAdjacentHTML('afterbegin','<button id="skip">Skip to the form</button>');
$('skip').onclick=()=>{const s=document.querySelector(document.body.dataset.view==='editor'?'#form summary':'#site button');s?.focus()};
// a rebuilt form would otherwise lose keyboard focus
form.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const sel=Object.entries(b.dataset).map(([k,v])=>`[data-${k}="${CSS.escape(v)}"]`).join('');if(sel)setTimeout(()=>{if(document.activeElement===document.body)form.querySelector('button'+sel)?.focus()},0)},true);
new ResizeObserver(()=>document.documentElement.style.setProperty('--head',head.offsetHeight+'px')).observe(head);
