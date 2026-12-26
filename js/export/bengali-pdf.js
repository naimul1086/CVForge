// Bengali needs shaping (conjuncts, vowel reordering). HarfBuzz shapes it, the PDF draws the
// glyph outlines, and an invisible Unicode text layer keeps it selectable.
const BN_CHARS='\\u0980-\\u09FF\\u0964\\u0965\\u200C\\u200D';
const isBn=t=>/[\u0980-\u09FF]/.test(t);
const BADPDF=/[^\t\n\r\x20-\x7E\xA0-\xFF–—‘’“”•…€™\u0980-\u09FF\u0964\u0965\u200C\u200D]/gu;
const bnRuns=t=>t.split(new RegExp(`([${BN_CHARS}]+(?: +[${BN_CHARS}]+)*)`)).filter(Boolean);
let hb=null,bnFonts={},bnPromise=null;
const bytes=b=>Uint8Array.from(atob(b),c=>c.charCodeAt(0));
function bnLoad(){return bnPromise??=new Promise((ok,no)=>{const s=document.createElement('script');s.src='vendor/bengali.js';s.onload=ok;s.onerror=()=>no(Error('Bengali PDF support is in the ZIP version. Download DOCX here.'));document.head.appendChild(s)})
.then(async()=>{const {instance}=await WebAssembly.instantiate(bytes(BNDATA.wasm));const h=hbjs(instance);
for(const k of ['normal','bold']){const face=h.createFace(h.createBlob(bytes(BNDATA[k]).buffer),0);bnFonts[k]={font:h.createFont(face),upem:face.upem}}hb=h}).catch(e=>{bnPromise=null;throw e})}
function bnShape(text,style){const f=bnFonts[style]||bnFonts.normal,buf=hb.createBuffer();buf.addText(text);buf.guessSegmentProperties();hb.shape(f.font,buf);const glyphs=buf.json();buf.destroy();
return{f,glyphs,advance:glyphs.reduce((a,g)=>a+g.ax,0)/f.upem}}
function svgPath(d,X,Y){const ops=[];let cur=[0,0];for(const [,c,args] of d.matchAll(/([MLQCZ])([^MLQCZ]*)/g)){const n=(args.match(/-?[\d.]+/g)||[]).map(Number),p=[];for(let i=0;i<n.length;i+=2)p.push([X(n[i]),Y(n[i+1])]);
if(c==='M'||c==='L'){ops.push({op:c.toLowerCase(),c:p[0]});cur=p[0]}
if(c==='C'){ops.push({op:'c',c:p.flat()});cur=p[2]}
if(c==='Q'){const [q,e]=p;ops.push({op:'c',c:[cur[0]+2/3*(q[0]-cur[0]),cur[1]+2/3*(q[1]-cur[1]),e[0]+2/3*(q[0]-e[0]),e[1]+2/3*(q[1]-e[1]),...e]});cur=e}
if(c==='Z')ops.push({op:'h'})}return ops}
function drawBn(doc,o){if(!doc.bnReady){for(const k of ['normal','bold']){doc.addFileToVFS(`bn-${k}.ttf`,BNDATA[k]);doc.addFont(`bn-${k}.ttf`,'NotoBN',k)}doc.bnReady=true}
let x=o.x;for(const run of bnRuns(o.t)){if(!isBn(run)){doc.setFont(o.font,o.style).setFontSize(o.size).setTextColor(o.color).text(run,x,o.y);x+=doc.getStringUnitWidth(run,{doKerning:false})*o.size;continue}
const {f,glyphs,advance}=bnShape(run,o.style),s=o.size/f.upem,width=advance*o.size;let pen=x;doc.setFillColor(o.color);
for(const g of glyphs){const path=f.font.glyphToPath(g.g),gx=pen+g.dx*s,gy=o.y-g.dy*s;const ops=svgPath(path,v=>gx+v*s,v=>gy-v*s);if(ops.length){doc.path(ops);doc.fill()}pen+=g.ax*s}
doc.setFont('NotoBN',o.style).setFontSize(o.size);doc.setFontSize(o.size*width/(doc.getTextWidth(run)||width));doc.text(run,x,o.y,{renderingMode:'invisible'});x+=width}}
