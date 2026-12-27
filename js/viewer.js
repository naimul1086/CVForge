// Preview zoom, page jumps, fullscreen, saved theme, and clearing local data
let zoom='width',page=0;
$('note').insertAdjacentHTML('beforebegin','<div id="bar" class="row">'+[['out','Zoom out','−'],['in','Zoom in','+'],['width','Fit width'],['page','Fit page'],['prev','Previous page','‹'],['next','Next page','›'],['full','Fullscreen'],['exact','Exact view'],['one','Fit to 1 page: Off']].map(([id,label,icon])=>`<button data-view="${id}" aria-label="${label}">${icon||label}</button>`).join('')+'</div>');
fit=function(){const wide=Math.min(1,($('wrap').clientWidth-4)/794||1);
$('paper').style.zoom=zoom==='width'?wide:zoom==='page'?Math.min(wide,(innerHeight-130)/1123):zoom};
const full=on=>{$('wrap').classList.toggle('full',on);document.querySelector('[data-view=full]').textContent=on?'Exit fullscreen':'Fullscreen';fit()};
$('bar').onclick=e=>{const v=e.target.dataset.view;if(!v)return;const z=+$('paper').style.zoom||1;
if(v==='width'||v==='page')zoom=v;
if(v==='in'||v==='out')zoom=Math.min(2,Math.max(.3,z+(v==='in'?.15:-.15)));
if(v==='exact'){exactView=!exactView;render();return marks()}
if(v==='one'){d.design.onepage=d.design.onepage?'':'on';save();render();return marks()}
if(v==='full')return full(!$('wrap').classList.contains('full'));
if(v==='prev'||v==='next'){fit();const pages=Math.round(($('paper').offsetHeight+16)/1139)||1;page=Math.max(0,Math.min(pages-1,page+(v==='next'?1:-1)));
const box=getComputedStyle($('wrap')).position==='static'?window:$('wrap'),top=$('paper').getBoundingClientRect().top+page*1139*(+$('paper').style.zoom);
return box.scrollBy({top:top-60})}fit()};
addEventListener('keydown',e=>{if(e.key==='Escape'&&$('wrap').classList.contains('full'))full(false)});
addEventListener('hashchange',()=>full(false));
try{const t=localStorage.getItem('cvforge-theme');if(t==='dark'||t==='light')document.documentElement.dataset.theme=t}catch(e){}
$('theme').addEventListener('click',()=>{try{localStorage.setItem('cvforge-theme',document.documentElement.dataset.theme)}catch(e){}});
const clearButton=()=>{if(document.body.dataset.view==='dashboard'&&!$('clear'))$('site').insertAdjacentHTML('beforeend','<div class="row"><button id="clear">Clear all data in this browser</button></div>')};
new MutationObserver(clearButton).observe($('site'),{childList:true});clearButton();
$('site').addEventListener('click',e=>{if(e.target.id!=='clear'||!twice(e.target,'clear'))return;locked=true;
try{['cvforge-profiles','cvforge-preview','cvforge-theme','cvforge-intro','cvforge-lastexport','cvforge-default-tpl'].forEach(k=>localStorage.removeItem(k))}catch(err){}location.reload()});
fit();
function marks(){for(const [v,on] of [['exact',exactView||d.design.onepage],['one',d.design.onepage]]){const b=document.querySelector(`[data-view=${v}]`);b.classList.toggle('on',!!on);if(v==='one')b.textContent='Fit to 1 page: '+(on?'On':'Off');b.setAttribute('aria-pressed',!!on)}}
for(const ev of ['click','change'])document.addEventListener(ev,()=>setTimeout(marks,0));marks();
