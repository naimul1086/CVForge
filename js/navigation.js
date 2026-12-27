// Landing page and dashboard, routed by the address hash
document.body.insertAdjacentHTML('afterbegin','<div id="site"></div>');
document.querySelector('header h1').insertAdjacentHTML('afterend','<button data-nav="dashboard">Dashboard</button>');
const completion=data=>{const c=report(data).cats.find(x=>x.name==='Completeness');return Math.round(100*c.got/c.max)};
const blankResume=()=>clean({name:'',title:'',contact:'',summary:'',skills:'',extra:'',work:[],projects:[],education:[]});
function view(){const v=['dashboard','editor','templates','ats','settings'].includes(location.hash.slice(1))?location.hash.slice(1):'home';
document.body.dataset.view=v;pending='';
if(v==='editor'){build(['personal']);render();return}
if(v==='templates')return gallery();
if(v==='ats')return atsPage();if(v==='settings')return settingsPage();
$('site').innerHTML=v==='home'?landing():dashboard()}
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
