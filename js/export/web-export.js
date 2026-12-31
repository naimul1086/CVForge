function makeText(d){return blocks(d).map(([t,x])=>t==='h'?'\n'+x.toUpperCase():t==='li'?'- '+stripBold(normDash(x)):stripBold(normDash(x.replace('\t',' | ')))).join('\n')+'\n'}
function makeHtmlNavySerif(d){
  const s=styleOf(d),col='#'+s.c,h=v=>String(v||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const rich=v=>h(normDash(v)).replace(/\*\*([^*\n]+)\*\*/g,'<strong>$1</strong>');
  const normUrl=u=>/^https?:\/\//i.test(u)?u:'https://'+u;
  const parts=[];
  if((d.name||'').trim())parts.push(`<h1>${h(d.name.trim().toUpperCase())}</h1>`);
  if((d.title||'').trim())parts.push(`<p class="role">${h(normDash(d.title.trim()))}</p>`);
  if((d.contact||'').trim())parts.push(`<p class="contact">${h(d.contact.trim())}</p>`);
  const links=linkList(d);
  for(let i=0;i<links.length;i+=2){
    parts.push(`<p class="linkrow">${links.slice(i,i+2).map(l=>`${h(l.name)}: <a href="${h(l.url)}">${h(l.show)}</a>`).join(' | ')}</p>`);
  }
  const ul=t=>{const items=(t||'').split('\n').map(b=>b.trim().replace(/^[-•]\s*/,'')).filter(Boolean);return items.length?`<ul>${items.map(x=>`<li>${rich(x)}</li>`).join('')}</ul>`:''};
  for(const k of d.order){
    if(d.hide.includes(k)||!val(d,k).trim())continue;
    parts.push(`<h2>${h(label(d,k).toUpperCase())}</h2>`);
    if(k==='skills'){
      for(const line of d.skills.split('\n')){
        const t=line.trim();if(!t)continue;
        const ci=t.indexOf(':');
        parts.push(ci>0?`<p><strong>${h(t.slice(0,ci+1))}</strong> ${h(normDash(t.slice(ci+1).trim()))}</p>`:`<p>${rich(t)}</p>`);
      }
      continue;
    }
    if(k==='projects'){
      d.projects.forEach(p=>{
        if(!(p.name||p.tech||p.link||p.bullets))return;
        const ld=(p.link||'').trim().replace(/^https?:\/\/(www\.)?/i,'').replace(/\/$/,'');
        parts.push(`<div class="item">`);
        if((p.name||'').trim())parts.push(`<p class="ithead"><strong>${h(normDash(p.name.trim()))}</strong>${ld?` | <a href="${h(normUrl(p.link.trim()))}">${h(ld)}</a>`:''}</p>`);
        if((p.tech||'').trim())parts.push(`<p class="tech"><em>${h(normDash(p.tech.trim()))}</em></p>`);
        parts.push(ul(p.bullets)+`</div>`);
      });
      continue;
    }
    if(k==='education'){
      d.education.forEach(e=>{
        if(!(e.degree||e.school||e.year||e.gpa||e.bullets))return;
        const grade=formatGrade(e);
        parts.push(`<div class="edu">`);
        if((e.degree||'').trim()||(e.year||'').trim())parts.push(`<p><strong>${h(normDash((e.degree||'').trim()))}</strong>${(e.year||'').trim()?` | ${h(e.year.trim())}`:''}</p>`);
        if((e.school||'').trim()||grade)parts.push(`<p>${h(normDash([(e.school||'').trim(),grade].filter(Boolean).join(' | ')))}</p>`);
        parts.push(ul(e.bullets)+`</div>`);
      });
      continue;
    }
    if(k==='work'){
      d.work.forEach(w=>{
        if(!(w.role||w.company||w.place||w.start||w.end||w.bullets))return;
        const meta=[w.company,w.place,[w.start,w.end].filter(Boolean).join(' – ')].filter(Boolean).join(' | ');
        parts.push(`<div class="item"><p class="ithead"><strong>${h(normDash((w.role||'').trim()))}</strong>${meta?` | ${h(normDash(meta))}`:''}</p>${ul(w.bullets)}</div>`);
      });
      continue;
    }
    let inList=false,buf='';
    for(const raw of val(d,k).split('\n')){
      const t=raw.trim();if(!t)continue;
      if(/^[-•]\s*/.test(t)){if(!inList){buf+='<ul>';inList=true}buf+=`<li>${rich(t.replace(/^[-•]\s*/,''))}</li>`}
      else{if(inList){buf+='</ul>';inList=false}buf+=`<p>${t.startsWith('## ')?`<strong>${rich(t.slice(3))}</strong>`:rich(t)}</p>`}
    }
    parts.push(buf+(inList?'</ul>':''));
  }
  return `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${h(d.name)} - Resume</title><style>
body{max-width:210mm;margin:auto;padding:0.45in 0.55in 0.4in;font:10pt/1.18 "Times New Roman",Times,serif;color:#000;background:#fff;box-sizing:border-box}
h1{font-size:22pt;line-height:1.1;margin:0 0 1pt;color:${col};font-weight:700}
p{margin:0}p.role{font-size:12pt;font-weight:700;margin-bottom:3pt}
a{color:inherit;text-decoration:none}
h2{font-size:12pt;font-weight:700;color:${col};margin:8pt 0 3pt;padding-bottom:1.5pt;border-bottom:0.8pt solid ${col}}
.item{margin-top:4pt}.item:first-of-type,.edu:first-of-type{margin-top:0}.edu{margin-top:2.5pt}
.tech{font-style:italic}ul{margin:1.5pt 0 0;padding-left:13pt}li{margin-bottom:0.5pt}
@page{size:A4;margin:0.45in 0.55in 0.4in}@media print{body{padding:0;max-width:none}}
</style><body>${parts.join('')}</body></html>`;
}
function makeHtml(d){if(d.tpl==='navyserif')return makeHtmlNavySerif(d);
const s=styleOf(d),h=v=>v.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));let body='',list=false;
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
