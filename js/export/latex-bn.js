// Bengali needs XeLaTeX. Latin text keeps the same Helvetica/Times fonts as pdfLaTeX (helvet,
// mathptmx), so the only extra files are the two Noto Sans Bengali fonts shipped in the ZIP.
const BN_PREAMBLE=['% !TEX program = xelatex','% Compile with XeLaTeX. Keep the two NotoSansBengali .ttf files next to this file.'];
const BN_LOAD=['\\usepackage[no-math]{fontspec}','\\newfontfamily\\bnf[Script=Bengali,BoldFont=NotoSansBengali-Bold.ttf]{NotoSansBengali-Regular.ttf}'];
const TEXCHARS={'–':'\\textendash{}','—':'\\textemdash{}','’':"'",'‘':'`','“':'\\textquotedblleft{}','”':'\\textquotedblright{}','•':'\\textbullet{}','…':'\\ldots{}','€':'\\texteuro{}','™':'\\texttrademark{}','©':'\\textcopyright{}','®':'\\textregistered{}','°':'\\textdegree{}','×':'\\texttimes{}','÷':'\\textdiv{}','±':'\\textpm{}','§':'\\S{}','£':'\\pounds{}','ß':'\\ss{}','¥':'\\textyen{}','µ':'\\textmu{}','·':'\\textperiodcentered{}','\u00a0':'~'};
const ACCENTS={'\u0300':'`','\u0301':"'",'\u0302':'^','\u0303':'~','\u0308':'"','\u0327':'c ','\u030a':'r '};
const latinSafe=s=>s.replace(/[\u00a0-\u017f\u2013-\u2122]/g,c=>{if(TEXCHARS[c])return TEXCHARS[c];const [base,mark]=c.normalize('NFD');return ACCENTS[mark]?`\\${ACCENTS[mark]}{${base}}`:c});
const bnWrap=s=>bnRuns(s).map(x=>isBn(x)?`{\\bnf ${x}}`:latinSafe(x)).join('');
function bnDocument(tex){const lines=tex.split('\n').filter(l=>!/^\\(usepackage\[utf8\]|ifdefined\\pdfgentounicode)/.test(l));
lines.splice(lines.findIndex(l=>l.startsWith('\\documentclass'))+1,0,...BN_LOAD);const at=lines.indexOf('\\begin{document}');
return[...BN_PREAMBLE,...lines.map((l,n)=>n>at?bnWrap(l):l)].join('\n')}
