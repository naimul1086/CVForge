// One layout, three outputs: the PDF, the exact LaTeX file and the exact page view
function recorder(meter){const pages=[[]];let font='helvetica',style='normal',size=10,color='#111111',fill='#000000',draw='#000000',lw=.5;
const add=o=>pages[pages.length-1].push(o),use=()=>meter.setFont(font,style).setFontSize(size);
const r={pages,setProperties(){return r},setFont(f,s){font=f;style=s;return r},setFontSize(n){size=n;return r},setTextColor(c){color=c;return r},
setFillColor(c){fill=c;return r},setDrawColor(c){draw=c;return r},setLineWidth(n){lw=n;return r},addPage(){pages.push([]);return r},getNumberOfPages:()=>pages.length,
getTextWidth(t){use();if(!hb||!isBn(t))return meter.getTextWidth(t);return bnRuns(t).reduce((a,x)=>a+(isBn(x)?bnShape(x,style).advance*size:meter.getStringUnitWidth(x,{doKerning:false})*size),0)},
splitTextToSize(t,w){use();if(!hb||!isBn(t))return meter.splitTextToSize(t,w);const out=[];let line='';for(const word of t.split(' ')){const next=line?line+' '+word:word;if(line&&r.getTextWidth(next)>w){out.push(line);line=word}else line=next}out.push(line);return out},
text(t,x,y,o){const w=r.getTextWidth(t);if(o&&o.align==='center')x-=w/2;if(o&&o.align==='right')x-=w;add({k:'t',t,x,y,w,font,style,size,color});return r},
rect(x,y,w,h){add({k:'r',x,y,w,h,color:fill});return r},line(x1,y1,x2){add({k:'r',x:x1,y:y1-lw/2,w:x2-x1,h:lw,color:draw});return r},
link(x,y,w,h,o){add({k:'l',x,y,w,h,url:o.url});return r},addImage(data,type,x,y,w,h){add({k:'i',data,type,x,y,w,h});return r}};return r}
let fitCache={};var fitTight=false;
function layoutResume(d){const key=JSON.stringify(d)+!!hb;if(!hb&&isBn(key))bnLoad().then(()=>render(),()=>{});
if(fitCache.key===key)return fitCache;const meter=new jspdf.jsPDF({unit:'pt',format:'a4'}),mode=d.design.onepage;
const draw=(z,tight)=>{fitTight=tight;try{const rec=recorder(meter);drawResume(rec,d,595.28/z,841.89/z);return{key,z,tight,pages:rec.pages}}finally{fitTight=false}};
const full=draw(1,false);if(!mode||full.pages.length===1)return fitCache=full;
const s=STYLE[d.tpl],body=(s.small?10:10.5)*({small:.92,large:1.08}[d.design.size]||1),min=(mode==='force'?3:8)/body;
let r=draw(1,true);for(let z=.98;r.pages.length>1&&z>=min;z-=.02)r=draw(z,true);
if(r.pages.length>1)r={...full,fail:draw(Math.max(min,.3),true).pages.length};return fitCache=r}
const scaled=(o,z)=>({...o,x:o.x*z,y:o.y*z,w:o.w*z,h:o.h*z,size:o.size*z});
function makePdf(PDF,d){const {z,pages}=layoutResume(d),doc=new PDF({unit:'pt',format:'a4'});doc.setProperties({title:d.name+' - Resume',author:d.name});
pages.forEach((ops,n)=>{if(n)doc.addPage();for(const raw of ops){const o=scaled(raw,z);
if(o.k==='t'&&hb&&isBn(o.t))drawBn(doc,o);else if(o.k==='t')doc.setFont(o.font,o.style).setFontSize(o.size).setTextColor(o.color).text(o.t,o.x,o.y);
if(o.k==='r')doc.setFillColor(o.color).rect(o.x,o.y,o.w,o.h,'F');if(o.k==='l')doc.link(o.x,o.y,o.w,o.h,{url:o.url});if(o.k==='i')doc.addImage(o.data,o.type,o.x,o.y,o.w,o.h)}});return doc}
function makeLatexExact(d){const {z,pages}=layoutResume(d),f=n=>n.toFixed(2),hex=c=>c.slice(1).toUpperCase();
const bn=pages.some(p=>p.some(o=>o.k==='t'&&isBn(o.t)));
const body=pages.map(ops=>'\\noindent\\begin{picture}(595.28,841.89)(0,0)\n'+ops.map(raw=>{const o=scaled(raw,z),put=(y,s)=>`\\put(${f(o.x)},${f(841.89-y)}){${s}}`;
if(o.k==='t')return put(o.y,`\\makebox[0pt][l]{\\usefont{T1}{${o.font==='times'?'ptm':'phv'}}{${/bold/.test(o.style)?'b':'m'}}{${/italic/.test(o.style)?'it':'n'}}\\fontsize{${f(o.size)}bp}{${f(o.size)}bp}\\selectfont\\color[HTML]{${hex(o.color)}}${bn?bnWrap(texEscape(o.t)):texEscape(o.t)}}`);
if(o.k==='r')return put(o.y+o.h,`\\color[HTML]{${hex(o.color)}}\\rule{${f(o.w)}bp}{${f(o.h)}bp}`);
if(o.k==='l')return put(o.y+o.h,`\\href{${o.url.replace(/[%#]/g,'\\$&')}}{\\rule{0pt}{${f(o.h)}bp}\\hspace*{${f(o.w)}bp}}`);
if(o.data===d.photo)return put(o.y+o.h,`\\IfFileExists{${photoName(d)}}{\\includegraphics[width=${f(o.w)}bp,height=${f(o.h)}bp]{${photoName(d)}}}{\\framebox[${f(o.w)}bp]{\\rule{0pt}{${f(o.h-8)}bp}photo}}`);
const icon=linkList(d).find(l=>o.w<20&&iconPng(l.key)===o.data);return icon?put(o.y+o.h*.85,`\\usefont{T1}{phv}{m}{n}\\fontsize{${f(o.h*.55)}bp}{${f(o.h)}bp}\\selectfont ${icon.name.slice(0,2)}`):''}).join('\n')+'\n\\end{picture}');
const out=['% Exact-layout export: every line is placed where the PDF places it.','% For a file that is easy to edit, use "LaTeX (editable)".','\\documentclass{article}','\\usepackage[T1]{fontenc}','\\usepackage[utf8]{inputenc}','\\usepackage{textcomp,xcolor,graphicx}',
'\\usepackage[paperwidth=595.28bp,paperheight=841.89bp,margin=0pt]{geometry}','\\usepackage[hidelinks]{hyperref}','\\ifdefined\\pdfgentounicode\\input{glyphtounicode}\\pdfgentounicode=1\\fi',
'\\pagestyle{empty}','\\setlength{\\parindent}{0pt}','\\setlength{\\topskip}{0pt}','\\setlength{\\unitlength}{1bp}','\\begin{document}',body.join('\n\\newpage\n'),'\\end{document}',''];
if(bn){out.splice(out.indexOf('\\documentclass{article}')+1,0,...BN_LOAD);return[...BN_PREAMBLE,...out.filter(l=>!/inputenc|pdfgentounicode/.test(l))].join('\n')}
return out.join('\n')}
// Draws the same operations on screen
function exactPages(d){const {z,pages}=layoutResume(d),e=v=>String(v).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
return pages.map(ops=>`<svg viewBox="0 0 595.28 841.89" width="794" height="1123" role="img" aria-label="Resume page">${ops.map(raw=>{const o=scaled(raw,z);
if(o.k==='t')return `<text x="${o.x}" y="${o.y}" textLength="${o.w}" lengthAdjust="spacingAndGlyphs" xml:space="preserve" font-family="${o.font==='times'?'Times New Roman,Times,serif':'Helvetica,Arial,Noto Sans Bengali,sans-serif'}" font-weight="${/bold/.test(o.style)?700:400}" font-style="${/italic/.test(o.style)?'italic':'normal'}" font-size="${o.size}" fill="${o.color}">${e(o.t)}</text>`;
if(o.k==='r')return `<rect x="${o.x}" y="${o.y}" width="${o.w}" height="${o.h}" fill="${o.color}"/>`;
if(o.k==='i')return `<image href="${o.data}" x="${o.x}" y="${o.y}" width="${o.w}" height="${o.h}"/>`;return ''}).join('')}</svg>`).join('')}
const photoName=d=>(d.name.trim().replace(/[^A-Za-z0-9]+/g,'_')||'resume')+'_Resume.jpg';
