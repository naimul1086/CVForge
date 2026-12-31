function drawNavySerif(doc,d,pw,ph){
  const s=styleOf(d),o=d.design||{};
  const mx=o.margin==='narrow'?28:o.margin==='wide'?52:39.6;
  const mt=o.margin==='narrow'?24:o.margin==='wide'?46:32.4;
  const mb=o.margin==='narrow'?22:o.margin==='wide'?42:28.8;
  const font=o.font==='sans'?'helvetica':'times';
  const col='#'+s.c,ink='#000000';
  const base=9.85*s.k,hSize=11.95*s.k,nameSize=21.92*s.k,titleSize=11.95*s.k;
  const lineK=fitTight?1.09:({tight:1.07,relaxed:1.32}[o.line]||1.225);
  const lh=base*lineK;
  const secGap=fitTight?5.5:({tight:5.5,relaxed:13.5}[o.line]||9.2);
  const W=pw-2*mx,H=ph-mb;
  let y=mt;
  doc.setProperties({title:d.name+' - Resume',author:d.name});

  const ensurePage=need=>{if(y+need>H){doc.addPage();y=mt;return true}return false};
  const parseBold=str=>{
    const parts=[];
    const re=/\*\*([^*\n]+)\*\*/g;
    let last=0,m;
    while((m=re.exec(str))){
      if(m.index>last)parts.push({t:str.slice(last,m.index),b:false});
      parts.push({t:m[1],b:true});
      last=m.index+m[0].length;
    }
    if(last<str.length)parts.push({t:str.slice(last),b:false});
    return parts.length?parts:[{t:str,b:false}];
  };
  const toRuns=line=>{
    const runs=[];
    for(const tok of line){
      const prev=runs[runs.length-1];
      if(prev&&prev.b===tok.b)prev.t+=tok.t;
      else runs.push({t:tok.t,b:tok.b});
    }
    return runs;
  };
  const drawRuns=(runs,x0,size,color)=>{
    let cx=x0;
    for(const run of runs){
      doc.setFont(font,run.b?'bold':'normal').setFontSize(size).setTextColor(color);
      doc.text(run.t,cx,y);
      cx+=doc.getTextWidth(run.t);
    }
  };
  const drawRichText=(str,x0,maxW,size,lineH,color)=>{
    const segs=parseBold(normDash(str));
    const tokens=[];
    for(const seg of segs){
      for(const tok of seg.t.split(/(\s+)/)){
        if(!tok)continue;
        doc.setFont(font,seg.b?'bold':'normal').setFontSize(size);
        tokens.push({t:tok,b:seg.b,sp:/^\s+$/.test(tok),w:doc.getTextWidth(tok)});
      }
    }
    let line=[],lw=0;
    const flush=()=>{
      if(!line.length)return;
      while(line.length&&line[line.length-1].sp)line.pop();
      if(!line.length)return;
      ensurePage(lineH);
      y+=lineH;
      drawRuns(toRuns(line),x0,size,color);
      line=[];lw=0;
    };
    for(const tok of tokens){
      if(!line.length&&tok.sp)continue;
      if(line.length&&lw+tok.w>maxW&&!tok.sp){
        flush();
        if(tok.sp)continue;
      }
      line.push(tok);lw+=tok.w;
    }
    flush();
  };
  const drawPairLine=(left,right,linkUrl,size,lineH,leftBold=true)=>{
    ensurePage(lineH);
    y+=lineH;
    const lText=normDash(left),rText=normDash(right||'');
    doc.setFont(font,leftBold?'bold':'normal').setFontSize(size).setTextColor(ink);
    const lw=doc.getTextWidth(lText);
    const sep=rText?' | ':'';
    doc.setFont(font,'normal').setFontSize(size);
    const sepW=sep?doc.getTextWidth(sep):0;
    const rw=rText?doc.getTextWidth(rText):0;
    if(rText&&lw+sepW+rw>W){
      doc.setFont(font,leftBold?'bold':'normal').setTextColor(ink).text(lText,mx,y);
      ensurePage(lineH);y+=lineH;
      doc.setFont(font,'normal').setTextColor(ink).text(rText,mx,y);
      if(linkUrl)doc.link(mx,y-size+1,rw,size+2,{url:linkUrl});
      return;
    }
    doc.setFont(font,leftBold?'bold':'normal').setTextColor(ink).text(lText,mx,y);
    if(rText){
      doc.setFont(font,'normal').setTextColor(ink).text(sep,mx+lw,y);
      doc.text(rText,mx+lw+sepW,y);
      if(linkUrl)doc.link(mx+lw+sepW,y-size+1,rw,size+2,{url:linkUrl});
    }
  };
  const drawBullet=raw=>{
    const txt=normDash(raw.replace(/^[-•]\s*/,''));
    const bx=mx+4.5,tx=mx+13,bw=W-13;
    const segs=parseBold(txt);
    const tokens=[];
    for(const seg of segs){
      for(const tok of seg.t.split(/(\s+)/)){
        if(!tok)continue;
        doc.setFont(font,seg.b?'bold':'normal').setFontSize(base);
        tokens.push({t:tok,b:seg.b,sp:/^\s+$/.test(tok),w:doc.getTextWidth(tok)});
      }
    }
    let lines=[],cur=[],cw=0;
    for(const tok of tokens){
      if(!cur.length&&tok.sp)continue;
      if(cur.length&&cw+tok.w>bw&&!tok.sp){
        while(cur.length&&cur[cur.length-1].sp)cur.pop();
        if(cur.length)lines.push(cur);
        cur=[];cw=0;
        if(tok.sp)continue;
      }
      cur.push(tok);cw+=tok.w;
    }
    while(cur.length&&cur[cur.length-1].sp)cur.pop();
    if(cur.length)lines.push(cur);
    lines.forEach((ln,i)=>{
      ensurePage(lh);
      y+=lh;
      if(!i){
        doc.setFont(font,'normal').setFontSize(base).setTextColor(ink).text('•',bx,y);
      }
      drawRuns(toRuns(ln),tx,base,ink);
    });
  };
  const drawHeading=txt=>{
    ensurePage(hSize*2.6);
    y+=secGap;
    y+=hSize*0.92;
    doc.setFont(font,'bold').setFontSize(hSize).setTextColor(col).text(txt.toUpperCase(),mx,y);
    doc.setDrawColor(col).setLineWidth(0.8).line(mx,y+2.2,mx+W,y+2.2);
    y+=4.8;
  };
  const normalizeUrl=u=>{const v=(u||'').trim();if(!v)return'';return /^https?:\/\//i.test(v)?v:'https://'+v};

  // --- Header ---
  if((d.name||'').trim()){
    y+=nameSize*0.76;
    doc.setFont(font,'bold').setFontSize(nameSize).setTextColor(col).text(d.name.trim().toUpperCase(),mx,y);
    y+=2.4;
  }
  if((d.title||'').trim()){
    y+=titleSize*0.95;
    doc.setFont(font,'bold').setFontSize(titleSize).setTextColor(ink).text(normDash(d.title.trim()),mx,y);
    y+=3.4;
  }
  if((d.contact||'').trim()){
    const cRaw=d.contact.trim();
    const parts=cRaw.split(/\s*\|\s*/);
    const lines=[];
    doc.setFont(font,'normal').setFontSize(base);
    if(doc.getTextWidth(cRaw)<=W){lines.push(parts)}
    else{
      let cur=[];
      for(const p of parts){
        const cand=[...cur,p].join(' | ');
        if(cur.length&&doc.getTextWidth(cand)>W){lines.push(cur);cur=[p]}else cur.push(p);
      }
      if(cur.length)lines.push(cur);
    }
    for(const segs of lines){
      ensurePage(lh);y+=lh;
      let cx=mx;
      segs.forEach((p,idx)=>{
        if(idx){
          const sep=' | ';
          doc.setFont(font,'normal').setFontSize(base).setTextColor(ink).text(sep,cx,y);
          cx+=doc.getTextWidth(sep);
        }
        doc.setFont(font,'normal').setFontSize(base).setTextColor(ink).text(p,cx,y);
        const pw_=doc.getTextWidth(p);
        if(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p))doc.link(cx,y-base+1,pw_,base+2,{url:'mailto:'+p});
        cx+=pw_;
      });
    }
  }
  // Labeled links, 2 per line (matches exact LaTeX layout)
  const links=linkList(d);
  if(links.length){
    for(let i=0;i<links.length;i+=2){
      const pair=links.slice(i,i+2);
      ensurePage(lh);y+=lh;
      let cx=mx;
      pair.forEach((l,j)=>{
        if(j){
          const sep=' | ';
          doc.setFont(font,'normal').setFontSize(base).setTextColor(ink).text(sep,cx,y);
          cx+=doc.getTextWidth(sep);
        }
        if(l.icon){
          doc.addImage(iconPng(l.key),'PNG',cx,y-base+1.2,9.5,9.5);
          doc.link(cx,y-base+1,11,base+2,{url:l.url});
          cx+=12;
        }else{
          const lbl=l.name+': ';
          doc.setFont(font,'normal').setFontSize(base).setTextColor(ink).text(lbl,cx,y);
          cx+=doc.getTextWidth(lbl);
          doc.text(l.show,cx,y);
          const sw=doc.getTextWidth(l.show);
          doc.link(cx,y-base+1,sw,base+2,{url:l.url});
          cx+=sw;
        }
      });
    }
  }

  // --- Ordered Sections ---
  let firstSec=true;
  for(const k of d.order){
    if(d.hide.includes(k)||!val(d,k).trim())continue;
    if(firstSec){y+=1.5;firstSec=false}
    drawHeading(label(d,k));

    if(k==='skills'){
      for(const line of d.skills.split('\n')){
        const sLine=line.trim();if(!sLine)continue;
        const ci=sLine.indexOf(':');
        if(ci>0){
          const cat=sLine.slice(0,ci+1),rest=sLine.slice(ci+1).trim();
          drawRichText(`**${cat}** ${rest}`,mx,W,base,lh,ink);
        }else{
          drawRichText(sLine,mx,W,base,lh,ink);
        }
      }
      continue;
    }

    if(k==='projects'){
      d.projects.forEach((p,pi)=>{
        if(!(p.name||p.tech||p.link||p.bullets))return;
        if(pi)y+=fitTight?2:4.5;
        ensurePage(lh*2.2);
        const linkDisp=(p.link||'').trim().replace(/^https?:\/\/(www\.)?/i,'').replace(/\/$/,'');
        if((p.name||'').trim())drawPairLine(p.name.trim(),linkDisp,linkDisp?normalizeUrl(p.link):'',base,lh,true);
        if((p.tech||'').trim()){
          const tLines=doc.setFont(font,'italic').setFontSize(base).splitTextToSize(normDash(p.tech.trim()),W);
          for(const tl of tLines){
            ensurePage(lh);y+=lh;
            doc.setFont(font,'italic').setFontSize(base).setTextColor(ink).text(tl,mx,y);
          }
        }
        const blts=(p.bullets||'').split('\n').map(b=>b.trim()).filter(Boolean);
        if(blts.length)y+=1.2;
        blts.forEach((b,bi)=>{if(bi)y+=0.5;drawBullet(b)});
      });
      continue;
    }

    if(k==='education'){
      d.education.forEach((e,ei)=>{
        if(!(e.degree||e.school||e.year||e.gpa||e.bullets))return;
        if(ei)y+=fitTight?1.5:3.2;
        ensurePage(lh*2);
        if((e.degree||'').trim()||(e.year||'').trim()){
          drawPairLine((e.degree||'').trim(),(e.year||'').trim(),'',base,lh,true);
        }
        const grade=formatGrade(e);
        if((e.school||'').trim()||grade){
          drawPairLine((e.school||'').trim(),grade,'',base,lh,false);
        }
        const blts=(e.bullets||'').split('\n').map(b=>b.trim()).filter(Boolean);
        if(blts.length)y+=1;
        blts.forEach((b,bi)=>{if(bi)y+=0.5;drawBullet(b)});
      });
      continue;
    }

    if(k==='work'){
      d.work.forEach((w,wi)=>{
        if(!(w.role||w.company||w.place||w.start||w.end||w.bullets))return;
        if(wi)y+=fitTight?2:4.5;
        ensurePage(lh*2);
        const dates=[w.start,w.end].filter(Boolean).join(' – ');
        const meta=[w.company,w.place,dates].filter(Boolean).join(' | ');
        if((w.role||'').trim()||meta)drawPairLine((w.role||'').trim(),meta,'',base,lh,true);
        const blts=(w.bullets||'').split('\n').map(b=>b.trim()).filter(Boolean);
        if(blts.length)y+=1.2;
        blts.forEach((b,bi)=>{if(bi)y+=0.5;drawBullet(b)});
      });
      continue;
    }

    // Summary, Extra, or custom sections
    const raw=val(d,k);
    let inList=false;
    for(const line of raw.split('\n')){
      const t=line.trim();
      if(!t){inList=false;continue}
      if(/^[-•]\s*/.test(t)){
        if(inList)y+=0.5;else y+=1;
        drawBullet(t);
        inList=true;
      }else{
        inList=false;
        if(t.startsWith('## '))drawPairLine(t.slice(3),'','',base,lh,true);
        else drawRichText(t,mx,W,base,lh,ink);
      }
    }
  }
  return doc;
}

function drawResume(doc,d,pw,ph){if(d.tpl==='navyserif')return drawNavySerif(doc,d,pw,ph);
const s=styleOf(d),m=s.pt,base=(s.small?10:10.5)*s.k,font=s.serif?'times':'helvetica',W=pw-2*m,H=ph-m;let y=m,prev='';
const col='#'+s.c,mid=m+W/2,pic=STYLE[d.tpl].photo&&d.photo;if(pic)doc.addImage(pic,'JPEG',m+W-70,m,70,70);doc.setProperties({title:d.name+' - Resume',author:d.name});
blocks(d).forEach(([t,raw],n)=>{const size=t==='name'?20:t==='h'?12:base,lh=size*s.ln,center=s.head==='center'&&n<4;
if(t==='links'){doc.setFont(font,'normal').setFontSize(base).setTextColor('#111111');const items=linkList(d).map(l=>({...l,w:l.icon?11:doc.getTextWidth(linkText(d,l))}));
const total=items.reduce((a,l)=>a+l.w+12,-12);let x=center&&total<W?mid-total/2:m;y+=lh;
for(const l of items){if(!l.icon&&l.w>W){if(x>m)y+=base*1.35;doc.splitTextToSize(linkText(d,l),W).forEach((part,i)=>{if(i)y+=base*1.35;doc.text(part,m,y);doc.link(m,y-10,doc.getTextWidth(part),13,{url:l.url})});x=m+W+1;continue}if(x+l.w>m+W&&x>m){x=m;y+=lh}if(l.icon)doc.addImage(iconPng(l.key),'PNG',x,y-9,11,11);else doc.text(linkText(d,l),x,y);doc.link(x,y-10,l.w,13,{url:l.url});x+=l.w+12}return}
let [text,date]=raw.split('\t');if(date&&!s.right){text+=' | '+date;date=''}if(t==='h')text=headText(text,s);
doc.setFont(font,['name','h','b'].includes(t)?'bold':'normal').setFontSize(size);
const indent=t==='li'?12:t==='h'&&(s.h==='bar'||s.h==='band')?9:0,lines=doc.splitTextToSize(text,W-(pic&&n<4?80:0)-indent-(date?doc.getTextWidth(date)+12:0));
if(t==='h'){if(pic&&doc.getNumberOfPages()===1)y=Math.max(y,m+74);y+=9*s.gap}if(t==='b'&&prev!=='h')y+=5;prev=t;
if(y+lh*(t==='h'?3:t==='b'?2:1)>H){doc.addPage();y=m}
lines.forEach((line,i)=>{if(y+lh>H){doc.addPage();y=m}y+=lh;
if(t==='name'&&s.head==='band'){doc.setFillColor(col).rect(m,y-size-2,W,lh+4,'F')}
if(t==='h'&&s.h==='band')doc.setFillColor('#e6e6ee').rect(m,y-size-1,W,lh+2,'F');
if(t==='h'&&s.h==='bar')doc.setFillColor(col).rect(m,y-size+1,4,size+2,'F');
if(t==='h'&&s.h==='top')doc.setDrawColor(col).setLineWidth(1.5).line(m,y-size-2,m+W,y-size-2);
doc.setTextColor(t==='name'&&s.head==='band'?'#ffffff':t==='name'||t==='h'?col:'#111111');
if(t==='li'&&!i)doc.text('•',m,y);
if(center||(t==='h'&&s.h==='center'))doc.text(line,mid,y,{align:'center'});else doc.text(line,m+(t==='name'&&s.head==='band'?8:indent),y);
if(date&&!i){doc.setFont(font,'normal');doc.text(date,m+W,y,{align:'right'});doc.setFont(font,'bold')}});
if(t==='name'&&s.head==='line'){doc.setDrawColor(col).setLineWidth(3).line(m,y+6,m+W,y+6);y+=9}
if(t==='name'&&s.head==='band')y+=4;
if(t==='h'){if(s.h==='rule'||s.h==='center')doc.setDrawColor(col).setLineWidth(.7).line(m,y+4,m+W,y+4);y+=5}});
return doc}
