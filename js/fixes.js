// Export modal (5 grouped sections + close button), "More" overflow menu, save status and sample-data badge
const sheet=document.createElement('div');
sheet.className='sheet';
sheet.setAttribute('role','dialog');
sheet.setAttribute('aria-modal','true');
sheet.setAttribute('aria-label','Export and backup');

const exPdf=$('pdf'),exOpenPdf=$('openpdf'),exDocx=$('docx'),exHtml=$('html'),exTex=$('tex'),exTexEdit=$('texedit'),exTxt=$('txt'),exBak=$('bak');
const exHint=exportBox.querySelector('.hint');

// Only Download PDF should be primary (.on); secondary export options render as clean readable cards
for(const b of [exOpenPdf,exDocx,exHtml,exTex,exTexEdit,exTxt,exBak])if(b)b.classList.remove('on');
if(exPdf)exPdf.classList.add('on');

// Build crisp icon labels while preserving existing button IDs and click handlers
if(exPdf)exPdf.innerHTML=`${ICON.down}<span><strong>Download PDF</strong><small>Print-ready, ATS-safe</small></span>`;
if(exOpenPdf)exOpenPdf.innerHTML=`${ICON.printer}<span><strong>Open PDF to print</strong><small>Opens in a new tab</small></span>`;
if(exDocx)exDocx.innerHTML=`${ICON.file}<span><strong>DOCX</strong><small>Edit in Word</small></span>`;
if(exHtml)exHtml.innerHTML=`${ICON.code}<span><strong>HTML</strong><small>Web preview</small></span>`;
if(exTex)exTex.innerHTML=`${ICON.code}<span><strong>LaTeX: exact</strong><small>Matches PDF</small></span>`;
if(exTexEdit)exTexEdit.innerHTML=`${ICON.edit}<span><strong>LaTeX: editable</strong><small>Clean source</small></span>`;
if(exTxt)exTxt.innerHTML=`${ICON.list}<span><strong>Plain TXT</strong><small>Paste into forms</small></span>`;
if(exBak)exBak.innerHTML=`${ICON.down}<span><strong>Back up JSON</strong><small>Save all resumes</small></span>`;

const mkGroup=(title,cls,...els)=>{
  const g=document.createElement('div');
  g.className='exgroup '+cls;
  g.innerHTML=`<div class="exgtitle">${title}</div>`;
  const row=document.createElement('div');
  row.className='exgrow';
  row.append(...els.filter(Boolean));
  g.append(row);
  return g;
};

const exRestore=document.createElement('button');
exRestore.type='button';
exRestore.id='eximp';
exRestore.innerHTML=`${ICON.up}<span><strong>Restore JSON</strong><small>Add from backup</small></span>`;
exRestore.onclick=()=>$('file').click();

const exBackdrop=document.createElement('div');
exBackdrop.id='exbackdrop';
exBackdrop.hidden=true;
document.body.append(exBackdrop);

const exSummary=exportBox.querySelector('summary');
if(exSummary)exSummary.innerHTML=`${ICON.down}<span>Export</span>`;

sheet.append(
  mkGroup('1. Primary PDF export','ex-pdf',exPdf,exOpenPdf),
  mkGroup('2. Document & Web','ex-pair',exDocx,exHtml),
  mkGroup('3. LaTeX source','ex-pair',exTex,exTexEdit),
  mkGroup('4. Plain text','ex-single',exTxt),
  mkGroup('5. JSON backup & restore','ex-pair',exBak,exRestore)
);
if(exHint)sheet.append(exHint);

exportBox.append(sheet);
exportBox.id='export';

const group=label=>head.querySelector(`.grp[aria-label="${label}"]`);
const moreWrap=Object.assign(document.createElement('div'),{className:'grp moregrp',innerHTML:`<details id="more"><summary class="iconbtn" aria-label="More options" title="More options">${ICON.menu}</summary><div class="sheet more-sheet"></div></details>`});
const tabRef=head.contains($('tab'))?$('tab'):null;
head.insertBefore(moreWrap,tabRef);
const moreSheet=$('more').querySelector('.sheet');
const profWrap=document.createElement('div');
profWrap.className='more-prof';
profWrap.innerHTML='<span class="more-lbl">Switch resume</span>';
profWrap.append($('prof'));
const moreQuick=document.createElement('div');
moreQuick.className='more-quick';
moreQuick.innerHTML=`<div class="more-lbl">Tools & views</div>`;
$('newp').innerHTML=`${ICON.copy}<span>Duplicate profile</span>`;
$('delp').innerHTML=`${ICON.trash}<span>Delete profile</span>`;
$('imp').innerHTML=`${ICON.up}<span>Restore JSON</span>`;
$('reset').innerHTML=`${ICON.rotate}<span>Restore sample</span>`;
moreSheet.append(profWrap,moreQuick,Object.assign(document.createElement('div'),{className:'more-sep'}),$('newp'),$('imp'),$('file'),$('reset'),$('delp'));

const fg=group('Files');
if(fg){
  fg.classList.add('end');
  head.insertBefore(fg,tabRef);
  fg.append($('more').parentElement);
}

$('pname').insertAdjacentHTML('afterend','<small id="saved" role="status"></small>');
const status=()=>setTimeout(()=>$('saved').textContent=locked?'Not saved':'Saved',0);
for(const ev of ['input','change','click'])document.addEventListener(ev,status,true);status();

const syncExportBackdrop=()=>{
  exBackdrop.hidden=!exportBox.open;
  document.body.classList.toggle('exporting',exportBox.open);
};
exportBox.addEventListener('toggle',syncExportBackdrop);
exBackdrop.onclick=()=>{exportBox.open=false;syncExportBackdrop()};
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){
    if(exportBox.open){exportBox.open=false;syncExportBackdrop()}
    if($('more').open)$('more').open=false;
  }
});

for(const box of [exportBox,$('more')]){
  document.addEventListener('pointerdown',e=>{if(!box.contains(e.target)&&!e.target.closest('#dockx,[data-side=export],.ov-exp'))box.open=false});
}
$('more')?.addEventListener('click',e=>{
  const btn=e.target.closest('button');
  if(btn&&btn.id!=='delp'&&btn.id!=='reset')setTimeout(()=>{$('more').open=false},0);
});

const isSample=data=>data.name==='Sample Candidate';
$('note').insertAdjacentHTML('beforebegin','<p id="samplebadge">Sample data. Replace it with your own details before sending.</p>');
const markSample=()=>{
  $('samplebadge').hidden=!isSample(d);
  for(const c of $('site').querySelectorAll('.card[data-id]')){
    const p=store.list.find(x=>x.id===c.dataset.id);
    if(p&&isSample(p.data)&&!c.querySelector('.badge.sample')){
      c.querySelector('.rtitle-row')?.insertAdjacentHTML('beforeend','<span class="badge sample">Sample</span>');
    }
  }
};
new MutationObserver(markSample).observe($('paper'),{childList:true});
new MutationObserver(markSample).observe($('site'),{childList:true});
markSample();

// Explain the one-page result
$('note').insertAdjacentHTML('afterend','<div id="fitmsg" role="status"></div>');
function fitMessage(){
  const box=$('fitmsg');let html='';
  if(d.design.onepage){
    const r=layoutResume(d);
    if(r.fail){
      const longest=d.order.filter(k=>!d.hide.includes(k)).sort((a,b)=>val(d,b).length-val(d,a).length)[0];
      html=d.design.onepage==='force'
        ?`<p>Even very small text cannot fit this on one page. It needs ${r.fail} pages. Shorten “${esc(label(d,longest))}”.</p>`
        :`<p>This is too much for one readable page (8 pt minimum). It would still need ${r.fail} pages, so nothing was shrunk or removed. Shorten “${esc(label(d,longest))}”, or <button id="force">use very small text anyway</button></p>`;
    }
  }
  if(box.innerHTML!==html)box.innerHTML=html;
}
new MutationObserver(fitMessage).observe($('paper'),{childList:true});fitMessage();
$('fitmsg').onclick=e=>{if(e.target.id==='force'){d.design.onepage='force';save();render()}};
