var BAD=/[^\t\n\r\x20-\x7E\xA0-\xFF–—‘’“”•…€™]/;
function blocks(d){const out=[['name',d.name],['p',d.title],['p',d.contact],['links',linkList(d).map(l=>l.show).join(' | ')]];
for(const k of d.order){if(d.hide.includes(k)||!val(d,k).trim())continue;out.push(['h',label(d,k)]);
for(const l of val(d,k).split('\n')){const s=l.trim();if(!s)continue;/^[-•]\s*/.test(s)?out.push(['li',s.replace(/^[-•]\s*/,'')]):out.push([s.startsWith('## ')?'b':'p',s.replace(/^## /,'')])}}
return out.filter(x=>x[1].trim())}
function formatGrade(e){const raw=(e.gpa||'').trim();if(!raw)return '';if(/^(c?gpa)\s*:/i.test(raw))return raw;return (e.gpaType==='CGPA'?'CGPA':'GPA')+': '+raw}
const stripBold=s=>String(s||'').replace(/\*\*([^*\n]+)\*\*/g,'$1');
const normDash=s=>String(s||'').replace(/\s--\s/g,' – ');
function val(d,k){if(!Array.isArray(d[k]))return d[k];return d[k].map(e=>{const f=shape[k].map(x=>x[0]);
const dates=[e.start,e.end,e.year].filter(Boolean).join(' – ');
const head=[...f.filter(x=>x!=='start'&&x!=='end'&&x!=='year'&&x!=='gpaType').map(x=>x==='gpa'?formatGrade(e):e[x])].filter(Boolean).join(' | ')+(dates?'\t'+dates:'');
return [head&&'## '+head,...e.bullets.split('\n').filter(b=>b.trim()).map(b=>'- '+b.trim().replace(/^[-•]\s*/,''))].filter(Boolean).join('\n')}).join('\n')}

function label(d,k){return d.titles[k]||names[k]||'Section'}
const STYLE=Object.fromEntries(`classic|111111|rule|left|
navyserif|163a5f|rule|left|serif caps exacttex
software|1f3a68|rule|left|caps right
minimal|6b6b6b|plain|left|caps
compact|222222|band|left|small right
graduate|0f6b66|center|center|caps
experienced|7a1f2b|top|left|small caps right
backend|1e6b3c|bar|left|right
fullstack|3b2f8f|rule|band|caps right
frontend|7a2a9c|band|center|
android|2e7d1f|bar|line|caps
executive|14213d|center|center|serif caps right
academic|333333|plain|line|serif right
research|5a3a1a|top|center|serif caps
project|9a4d00|band|band|small right
visual|3d32a8|rule|left|photo
bdgeneral|1a1a1a|band|left|photo small right
nurse|0b6e79|rule|left|photo right
doctor|14213d|rule|center|serif caps right
teacher|5b2a6e|bar|left|photo right
moderator|1f4e9a|band|left|small right
trainee|2f5d3a|rule|center|caps
bigtech|000000|rule|center|serif caps small right
impact|000000|rule|left|caps small right
ailab|3a3a3a|plain|line|small right`.split('\n').map(l=>{const [id,c,h,head,f]=l.split('|');return[id,{c,h,head,...Object.fromEntries(f.split(' ').filter(Boolean).map(x=>[x,true]))}]}));
const headText=(t,s)=>s.caps?t.toUpperCase():t;
function entryHtml(x,s,e){const [a,b]=x.split('\t');return e(a)+(b?s.right?`<span class="d">${e(b)}</span>`:' | '+e(b):'')}
function templateCss(s,R){const c='#'+s.c,size=((s.small?12.5:14)*(s.k||1)).toFixed(1);return `${R}{font-family:${s.serif?'"Times New Roman",serif':'Arial,Helvetica,sans-serif'};font-size:${size}px;line-height:${s.ln||1.4};-webkit-print-color-adjust:exact;print-color-adjust:exact}
${R} h2{font-size:26px;color:${c};margin:0}${s.head==='band'?`${R} h2{background:${c};color:#fff;padding:8px 12px}`:''}${s.head==='center'?`${R} h2,${R}>p{text-align:center}${R} h3~p{text-align:left}`:''}${s.head==='line'?`${R} h2{border-bottom:4px solid ${c};padding-bottom:4px;margin-bottom:4px}`:''}
${R} h3{font-size:15px;margin:${Math.round(14*(s.gap||1))}px 0 6px;padding:0;border:0;color:${c};${s.caps?'text-transform:uppercase;':''}${{rule:`border-bottom:1px solid ${c}`,top:`border-top:2px solid ${c};padding-top:3px`,bar:`border-left:6px solid ${c};padding-left:8px`,band:'background:#e6e6ee;padding:3px 8px',center:`text-align:center;border-bottom:1px solid ${c}`,plain:'letter-spacing:1.5px'}[s.h]}}
${R} p.t .d{float:right;font-weight:400}`}
// Template style merged with the person's design choices
function styleOf(d){const s={...STYLE[d.tpl]},o=d.design;if(o.font)s.serif=o.font==='serif';if(o.color)s.c=o.color;
s.k={small:.92,large:1.08}[o.size]||1;s.ln={tight:1.22,relaxed:1.55}[o.line]||1.38;s.gap={tight:.6,relaxed:1.6}[o.line]||1;
s.pt={narrow:36,wide:68}[o.margin]||(s.small?40:54);if(typeof fitTight!=='undefined'&&fitTight){s.gap*=.6;s.ln=Math.min(s.ln,1.22);s.pt=Math.min(s.pt,36)}s.px=Math.round(s.pt*1.04);return s}
