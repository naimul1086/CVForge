// Builds LaTeX source directly from resume data
function texEscape(s){const map={'\\':'\\textbackslash{}','~':'\\textasciitilde{}','^':'\\textasciicircum{}'};
return s.replace(/[\\~^&%$#_{}]/g,c=>map[c]||'\\'+c)}
// Words longer than 24 characters may break anywhere, so nothing runs off the page
function breakable(s){return s.split(/(\S{25,})/).map((p,i)=>i%2?[...p].map(texEscape).join('\\allowbreak{}'):texEscape(p)).join('')}
function texText(s){const link=/([\w.+-]+@[\w-]+(?:\.[\w-]+)+|(?:https?:\/\/)?(?:[\w-]+\.)+(?:com|org|net|io|dev|app|me)(?:\/[\w\-.\/]*[\w\/])?)/g;
return s.split(link).map((part,i)=>{if(!(i%2))return breakable(part);
const url=part.includes('@')?'mailto:'+part:/^https?:/.test(part)?part:'https://'+part;
return `\\href{${url.replace(/[%#]/g,'\\$&')}}{${breakable(part)}}`}).join('')}
function texRich(s){
  return s.split(/(\*\*[^*\n]+\*\*)/g).map(part=>{
    if(/^\*\*[^*\n]+\*\*$/.test(part))return `\\textbf{${texText(part.slice(2,-2))}}`;
    return texText(part);
  }).join('');
}
function makeLatexNavySerif(d){
  const s=styleOf(d),col=s.c.toUpperCase();
  const out=[
    '\\documentclass[10pt,a4paper]{article}',
    '\\usepackage[margin=0.55in,top=0.45in,bottom=0.4in]{geometry}',
    '\\usepackage[T1]{fontenc}',
    '\\usepackage[utf8]{inputenc}',
    '\\usepackage{mathptmx}',
    '\\usepackage{microtype}',
    '\\usepackage{enumitem}',
    '\\usepackage{titlesec}',
    '\\usepackage[hidelinks]{hyperref}',
    '\\usepackage{xcolor}',
    '\\ifdefined\\pdfgentounicode\\input{glyphtounicode}\\pdfgentounicode=1\\fi',
    `\\definecolor{heading}{HTML}{${col}}`,
    '\\pagestyle{empty}',
    '\\setlength{\\parindent}{0pt}',
    '\\setlength{\\parskip}{0pt}',
    '\\raggedright',
    '\\linespread{1.02}',
    '\\titleformat{\\section}{\\large\\bfseries\\color{heading}}{}{0pt}{}[\\vspace{1pt}{\\color{heading}\\titlerule[0.8pt]}]',
    '\\titlespacing*{\\section}{0pt}{7pt}{3pt}',
    '\\setlist[itemize]{leftmargin=13pt,itemsep=0.5pt,topsep=1.5pt,parsep=0pt,partopsep=0pt,label={\\textbullet}}',
    '\\newcommand{\\project}[3]{\\textbf{#1} \\textbar\\ \\href{#2}{#3}\\par}',
    '\\newcommand{\\edu}[4]{\\textbf{#1} \\textbar\\ #2\\par #3 \\textbar\\ #4\\par}',
    '\\newcommand{\\skill}[2]{\\textbf{#1:} #2\\par}',
    '\\begin{document}',
    `{\\fontsize{22}{26}\\selectfont\\bfseries\\color{heading} ${texEscape((d.name||'').trim().toUpperCase())}}\\par`,
    '\\vspace{1pt}'
  ];
  if((d.title||'').trim())out.push(`{\\large\\bfseries ${texEscape(normDash(d.title.trim()))}}\\par`,'\\vspace{3pt}');
  if((d.contact||'').trim())out.push(d.contact.trim().split(/\s*\|\s*/).map(p=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p)?`\\href{mailto:${p.replace(/[%#]/g,'\\$&')}}{${texEscape(p)}}`:texEscape(p)).join(' \\textbar\\ ')+'\\par');
  const links=linkList(d);
  for(let i=0;i<links.length;i+=2){
    const pair=links.slice(i,i+2);
    out.push(pair.map(l=>`${texEscape(l.name)}: \\href{${l.url.replace(/[%#]/g,'\\$&')}}{${texEscape(l.show)}}`).join(' \\textbar\\ ')+'\\par');
  }
  const addItems=text=>{
    const items=(text||'').split('\n').map(b=>b.trim().replace(/^[-•]\s*/,'')).filter(Boolean);
    if(!items.length)return;
    out.push('\\begin{itemize}');
    for(const it of items)out.push('  \\item '+texRich(it));
    out.push('\\end{itemize}');
  };
  for(const k of d.order){
    if(d.hide.includes(k)||!val(d,k).trim())continue;
    out.push('',`\\section{${texEscape(label(d,k).toUpperCase())}}`);
    if(k==='skills'){
      for(const line of d.skills.split('\n')){
        const t=line.trim();if(!t)continue;
        const ci=t.indexOf(':');
        if(ci>0)out.push(`\\skill{${texEscape(t.slice(0,ci))}}{${texEscape(t.slice(ci+1).trim())}}`);
        else out.push(texRich(t)+'\\par');
      }
      continue;
    }
    if(k==='projects'){
      d.projects.forEach((p,pi)=>{
        if(!(p.name||p.tech||p.link||p.bullets))return;
        if(pi)out.push('\\vspace{3pt}');
        const ld=(p.link||'').trim().replace(/^https?:\/\/(www\.)?/i,'').replace(/\/$/,'');
        if(ld){
          const url=/^https?:\/\//i.test(p.link.trim())?p.link.trim():'https://'+p.link.trim();
          out.push(`\\project{${texEscape(p.name.trim())}}{${url.replace(/[%#]/g,'\\$&')}}{${texEscape(ld)}}`);
        }else if((p.name||'').trim())out.push(`\\textbf{${texEscape(p.name.trim())}}\\par`);
        if((p.tech||'').trim())out.push(`\\textit{${texEscape(p.tech.trim())}}\\par`);
        addItems(p.bullets);
      });
      continue;
    }
    if(k==='education'){
      d.education.forEach((e,ei)=>{
        if(!(e.degree||e.school||e.year||e.gpa||e.bullets))return;
        if(ei)out.push('\\vspace{2pt}');
        out.push(`\\edu{${texEscape((e.degree||'').trim())}}{${texEscape((e.year||'').trim())}}{${texEscape((e.school||'').trim())}}{${texEscape(formatGrade(e))}}`);
        addItems(e.bullets);
      });
      continue;
    }
    if(k==='work'){
      d.work.forEach((w,wi)=>{
        if(!(w.role||w.company||w.place||w.start||w.end||w.bullets))return;
        if(wi)out.push('\\vspace{3pt}');
        const dates=[w.start,w.end].filter(Boolean).join(' -- ');
        const meta=[w.company,w.place,dates].filter(Boolean).map(texEscape).join(' \\textbar\\ ');
        out.push(`\\textbf{${texEscape((w.role||'').trim())}}${meta?' \\textbar\\ '+meta:''}\\par`);
        addItems(w.bullets);
      });
      continue;
    }
    let inList=false;
    for(const raw of val(d,k).split('\n')){
      const t=raw.trim();if(!t)continue;
      if(/^[-•]\s*/.test(t)){
        if(!inList){out.push('\\begin{itemize}');inList=true}
        out.push('  \\item '+texRich(t.replace(/^[-•]\s*/,'')));
      }else{
        if(inList){out.push('\\end{itemize}');inList=false}
        out.push((t.startsWith('## ')?`\\textbf{${texEscape(t.slice(3))}}`:texRich(t))+'\\par');
      }
    }
    if(inList)out.push('\\end{itemize}');
  }
  out.push('\\end{document}','');
  return out.join('\n');
}
function makeLatex(d){if(d.tpl==='navyserif')return makeLatexNavySerif(d);
const s=styleOf(d);let out=[],list=false,prev='';
const close=()=>{if(list){out.push('\\end{itemize}');list=false}};
const links=linkList(d).map(k=>`\\href{${k.url.replace(/[%#]/g,'\\$&')}}{${breakable(linkText(d,k))}}`).join(' \\quad{}');
for(const [t,raw] of blocks(d).slice(3)){if(t==='links')continue;
if(t==='li'){prev=t;if(!list){out.push('\\begin{itemize}');list=true}out.push('  \\item{} '+texText(raw));continue}
close();if(t==='b'&&prev!=='h')out.push('\\vspace{4pt}');prev=t;
const [a,b]=raw.split('\t'),date=b?(s.right?'\\hfill{\\mdseries '+texEscape(b)+'}':' | '+texEscape(b)):'';
if(t==='h')out.push('','\\cvsection{'+texEscape(headText(a,s))+'}');
else out.push((t==='b'?'\\textbf{'+texText(a)+date+'}':'{}'+texText(a)+date)+'\\par')}
close();
const title='{\\large\\bfseries\\color{acc}#1\\par}',rule=w=>'{\\color{acc}\\rule{\\linewidth}{'+w+'}}\\par';
const heading={rule:title+'\\nopagebreak\\vspace{-9pt}'+rule('0.6pt'),top:'\\nointerlineskip'+rule('1.5pt')+'\\nopagebreak'+title,
bar:'{\\color{acc}\\rule[-2pt]{4pt}{12pt}}\\hspace{6pt}'+title,band:'\\colorbox{black!9}{\\parbox{\\dimexpr\\linewidth-2\\fboxsep}{\\strut'+title.replace('\\par','')+'}}\\par',
center:'{\\centering'+title+'}\\nopagebreak\\vspace{-9pt}'+rule('0.6pt'),plain:title}[s.h];
const name='{\\LARGE\\bfseries\\color{acc} '+texEscape(d.name)+'}\\par';
return ['\\documentclass['+({small:'10pt',large:'12pt'}[d.design.size]||(s.small?'10pt':'11pt'))+',a4paper]{article}',
'\\usepackage[T1]{fontenc}','\\usepackage[utf8]{inputenc}','\\usepackage{lmodern,textcomp,xcolor,enumitem}',
'\\usepackage[margin='+Math.round(s.pt*.353)+'mm]{geometry}','\\linespread{'+(s.ln/1.38).toFixed(2)+'}','\\usepackage[hidelinks]{hyperref}',
...(s.serif?['\\usepackage{mathptmx}']:['\\usepackage{helvet}','\\renewcommand{\\familydefault}{\\sfdefault}']),
'\\ifdefined\\pdfgentounicode\\input{glyphtounicode}\\pdfgentounicode=1\\fi',
'\\definecolor{acc}{HTML}{'+s.c.toUpperCase()+'}','\\pagestyle{empty}','\\setlength{\\parindent}{0pt}','\\raggedright','\\emergencystretch=3em',
'\\setlist[itemize]{leftmargin=12pt,topsep=1pt,itemsep=0pt,parsep=0pt,partopsep=0pt}',
'\\newcommand{\\cvsection}[1]{\\par\\vspace{'+Math.round(9*s.gap)+'pt}'+heading+'\\nopagebreak\\vspace{1pt}}',
'\\begin{document}',...(s.head==='center'?['\\begin{center}']:[]),
s.head==='band'?'\\colorbox{acc}{\\parbox{\\dimexpr\\linewidth-2\\fboxsep}{\\strut\\LARGE\\bfseries\\color{white}'+texEscape(d.name)+'}}\\par':name,
...(s.head==='line'?['\\nointerlineskip\\vspace{3pt}'+rule('3pt')]:[]),
'{}'+texText(d.title)+'\\par','{}'+texText(d.contact)+'\\par',...(links?['{}'+links+'\\par']:[]),
...(s.head==='center'?['\\end{center}']:[]),...out,'\\end{document}',''].join('\n')}
