// Builds LaTeX source directly from resume data
function texEscape(s){const map={'\\':'\\textbackslash{}','~':'\\textasciitilde{}','^':'\\textasciicircum{}'};
return s.replace(/[\\~^&%$#_{}]/g,c=>map[c]||'\\'+c)}
// Words longer than 24 characters may break anywhere, so nothing runs off the page
function breakable(s){return s.split(/(\S{25,})/).map((p,i)=>i%2?[...p].map(texEscape).join('\\allowbreak{}'):texEscape(p)).join('')}
function texText(s){const link=/([\w.+-]+@[\w-]+(?:\.[\w-]+)+|(?:https?:\/\/)?(?:[\w-]+\.)+(?:com|org|net|io|dev|app|me)(?:\/[\w\-.\/]*[\w\/])?)/g;
return s.split(link).map((part,i)=>{if(!(i%2))return breakable(part);
const url=part.includes('@')?'mailto:'+part:/^https?:/.test(part)?part:'https://'+part;
return `\\href{${url.replace(/[%#]/g,'\\$&')}}{${breakable(part)}}`}).join('')}
function makeLatex(d){const s=styleOf(d);let out=[],list=false,prev='';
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
