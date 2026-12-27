function makeText(d){return blocks(d).map(([t,x])=>t==='h'?'\n'+x.toUpperCase():t==='li'?'- '+x:x.replace('\t',' | ')).join('\n')+'\n'}
function makeHtml(d){const s=styleOf(d),h=v=>v.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));let body='',list=false;
blocks(d).forEach(([t,x])=>{if(list&&t!=='li'){body+='</ul>';list=false}
if(t==='links'){body+=linksHtml(d);return}
if(t==='li'){if(!list){body+='<ul>';list=true}body+=`<li>${h(x)}</li>`;return}
if(t==='name')body+=`<h2>${h(x)}</h2>`;else if(t==='h')body+=`<h3>${h(x)}</h3>`;else body+=`<p${t==='b'?' class="t"':''}>${entryHtml(x,s,h)}</p>`});
if(list)body+='</ul>';
if(STYLE[d.tpl].photo&&/^data:image\/(png|jpe?g|webp|gif);base64,[a-z0-9+/=\s]+$/i.test(d.photo||''))body=`<img class="pic" src="${d.photo}" alt="Profile photo">`+body;
return `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${h(d.name)} - Resume</title><style>
body{max-width:794px;margin:auto;padding:40px 24px;line-height:1.45;color:#111;background:#fff;overflow-wrap:anywhere}
p,ul{margin:0}ul{padding-left:18px}p.t{font-weight:700;margin-top:6px}.pic{float:right;width:90px;height:90px}
${templateCss(s,'body')}
@page{size:A4;margin:15mm}@media print{body{padding:0}}</style><body>${body}</body></html>`}
