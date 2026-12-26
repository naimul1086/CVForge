// Export menu, "More" menu, save status and sample-data label
const sheet=document.createElement('div');sheet.className='sheet';sheet.append(...[...exportBox.children].filter(c=>c.tagName!=='SUMMARY'));exportBox.append(sheet);exportBox.id='export';
const group=label=>head.querySelector(`.grp[aria-label="${label}"]`);
head.insertBefore(Object.assign(document.createElement('div'),{className:'grp',innerHTML:'<details id="more"><summary>More</summary><div class="sheet"></div></details>'}),$('tab'));
$('more').querySelector('.sheet').append($('newp'),$('delp'),$('imp'),$('file'),$('reset'));
group('Files').classList.add('end');head.insertBefore(group('Files'),$('tab'));head.insertBefore($('more').parentElement,$('tab'));
$('pname').insertAdjacentHTML('afterend','<small id="saved" role="status"></small>');
const status=()=>setTimeout(()=>$('saved').textContent=locked?'Not saved':'Saved',0);
for(const ev of ['input','change','click'])document.addEventListener(ev,status,true);status();
for(const box of [exportBox,$('more')]){
document.addEventListener('pointerdown',e=>{if(!box.contains(e.target))box.open=false});
box.addEventListener('keydown',e=>{if(e.key==='Escape'){box.open=false;box.querySelector('summary').focus()}})}
const isSample=data=>data.name==='Sample Candidate';
$('note').insertAdjacentHTML('beforebegin','<p id="samplebadge">Sample data. Replace it with your own details before sending.</p>');
const markSample=()=>{$('samplebadge').hidden=!isSample(d);for(const c of $('site').querySelectorAll('.card[data-id]')){const p=store.list.find(x=>x.id===c.dataset.id);if(p&&isSample(p.data)&&!c.querySelector('.tag'))c.querySelector('input').insertAdjacentHTML('afterend','<span class="tag">Sample data</span>')}};
new MutationObserver(markSample).observe($('paper'),{childList:true});new MutationObserver(markSample).observe($('site'),{childList:true});markSample();
// Explain the one-page result
$('note').insertAdjacentHTML('afterend','<div id="fitmsg" role="status"></div>');
function fitMessage(){const box=$('fitmsg');let html='';if(d.design.onepage){const r=layoutResume(d);if(r.fail){const longest=d.order.filter(k=>!d.hide.includes(k)).sort((a,b)=>val(d,b).length-val(d,a).length)[0];
html=d.design.onepage==='force'?`<p>Even very small text cannot fit this on one page. It needs ${r.fail} pages. Shorten “${esc(label(d,longest))}”.</p>`:`<p>This is too much for one readable page (8 pt minimum). It would still need ${r.fail} pages, so nothing was shrunk or removed. Shorten “${esc(label(d,longest))}”, or <button id="force">use very small text anyway</button></p>`}}
if(box.innerHTML!==html)box.innerHTML=html}
new MutationObserver(fitMessage).observe($('paper'),{childList:true});fitMessage();
$('fitmsg').onclick=e=>{if(e.target.id==='force'){d.design.onepage='force';save();render()}};
