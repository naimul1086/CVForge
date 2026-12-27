// Landing page, dashboard, resumes library and app views, routed independently by address hash
document.body.insertAdjacentHTML('afterbegin','<div id="site"></div>');
document.querySelector('header h1').insertAdjacentHTML('afterend','<button data-nav="dashboard">Dashboard</button>');
const completion=data=>{const c=report(data).cats.find(x=>x.name==='Completeness');return Math.round(100*c.got/c.max)};
const blankResume=()=>clean({name:'',title:'',contact:'',summary:'',skills:'',extra:'',work:[],projects:[],education:[]});
function view(){
  const raw=location.hash.slice(1);
  const v=['dashboard','resumes','editor','templates','ats','settings'].includes(raw)?raw:'home';
  const ex=$('export'),mo=$('more'),bk=$('exbackdrop');
  if(ex)ex.open=false;
  if(mo)mo.open=false;
  if(bk)bk.hidden=true;
  document.body.classList.remove('exporting');
  document.body.dataset.view=v;
  pending='';
  window.scrollTo({top:0,behavior:'instant'});
  if(v==='editor'){build(['personal']);render();return}
  if(v==='templates')return gallery();
  if(v==='ats')return atsPage();
  if(v==='settings')return settingsPage();
  if(v==='resumes'){$('site').innerHTML=resumesPage();return}
  $('site').innerHTML=v==='home'?landing():dashboard();
}
const go=v=>{if(location.hash==='#'+v)view();else location.hash=v};
const select=p=>{store.active=p.id;d=p.data;save();if(typeof syncUndoOwner==='function')syncUndoOwner()};
document.addEventListener('click',e=>{
  const t=e.target.closest('[data-nav],[data-new],[data-act],[data-atsf]')||e.target;
  if(t.dataset?.atsf){atsFilter=t.dataset.atsf;return atsPage()}
  const {nav,act}=t.dataset||{},kind=t.dataset?.new;
  if(nav)return go(nav);
  if(kind){const p=profile(kind==='sample'?'Sample resume':'Untitled resume',kind==='sample'?sample():blankResume());p.updated=Date.now();store.list.push(p);select(p);return go('editor')}
  if(!act)return;
  const card=t.closest('.card');if(!card)return;
  const p=store.list.find(x=>x.id===card.dataset.id);if(!p)return;
  const menu=t.closest('details.rmore');if(menu&&act!=='del')menu.open=false;
  if(act==='open'){select(p);go('editor')}
  if(act==='ats'){select(p);go('ats')}
  if(act==='copy'){const c=profile(p.label+' copy',JSON.parse(JSON.stringify(p.data)));c.updated=Date.now();store.list.push(c);save();view()}
  if(act==='pdf'){select(p);$('pdf').click()}
  if(act==='del'){if(!twice(t,'h'+p.id))return;store.list=store.list.filter(x=>x!==p);if(!store.list.length){store.active='';d=blankResume();try{localStorage.setItem(PKEY,JSON.stringify(store))}catch(e){}view();return}select(current());view()}
});
$('site').addEventListener('input',e=>{
  if(e.target.id==='rq'){resQuery=e.target.value;const pos=e.target.selectionStart;$('site').innerHTML=resumesPage();const i=$('rq');if(i){i.focus();i.setSelectionRange(pos,pos)}}
});
$('site').onchange=e=>{
  if(e.target.id==='rsort'){resSort=e.target.value;$('site').innerHTML=resumesPage();return}
  const c=e.target.closest('.card');if(!c||!e.target.classList.contains('rname'))return;
  const p=store.list.find(x=>x.id===c.dataset.id);if(!p)return;
  p.label=e.target.value.trim()||'Untitled';save();
};
addEventListener('hashchange',view);view();
