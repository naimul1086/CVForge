function makeDocxNavySerif(D,d){
  const s=styleOf(d),o=d.design||{},z=layoutResume(d).z<1?layoutResume(d).z*.98:1;
  const c=s.c.toUpperCase(),font=o.font==='sans'?'Arial':'Times New Roman';
  const mx=Math.round((o.margin==='narrow'?28:o.margin==='wide'?52:39.6)*20*z);
  const mt=Math.round((o.margin==='narrow'?24:o.margin==='wide'?46:32.4)*20*z);
  const mb=Math.round((o.margin==='narrow'?22:o.margin==='wide'?42:28.8)*20*z);
  const base=Math.round(20*s.k*z),hSize=Math.round(24*s.k*z),nameSize=Math.round(44*s.k*z),titleSize=Math.round(24*s.k*z);
  const lineSpacing=Math.round(240*({tight:0.96,relaxed:1.22}[o.line]||1.02));
  const parseRuns=(str,opts={})=>{
    const out=[],re=/\*\*([^*\n]+)\*\*/g;let last=0,m;
    const t=normDash(str);
    while((m=re.exec(t))){
      if(m.index>last)out.push(new D.TextRun({text:t.slice(last,m.index),font,size:base,color:'000000',...opts}));
      out.push(new D.TextRun({text:m[1],font,size:base,color:'000000',...opts,bold:true}));
      last=m.index+m[0].length;
    }
    if(last<t.length||!out.length)out.push(new D.TextRun({text:t.slice(last),font,size:base,color:'000000',...opts}));
    return out;
  };
  const kids=[];
  if((d.name||'').trim())kids.push(new D.Paragraph({spacing:{before:0,after:20},children:[new D.TextRun({text:d.name.trim().toUpperCase(),font,size:nameSize,bold:true,color:c})]}));
  if((d.title||'').trim())kids.push(new D.Paragraph({spacing:{before:0,after:60},children:[new D.TextRun({text:normDash(d.title.trim()),font,size:titleSize,bold:true,color:'000000'})]}));
  if((d.contact||'').trim())kids.push(new D.Paragraph({spacing:{before:0,after:0},children:[new D.TextRun({text:d.contact.trim(),font,size:base,color:'000000'})]}));
  const links=linkList(d);
  for(let i=0;i<links.length;i+=2){
    const pair=links.slice(i,i+2),ch=[];
    pair.forEach((l,j)=>{
      if(j)ch.push(new D.TextRun({text:' | ',font,size:base,color:'000000'}));
      if(l.icon){
        ch.push(new D.ExternalHyperlink({link:l.url,children:[new D.ImageRun({data:Uint8Array.from(atob(iconPng(l.key).split(',')[1]),x=>x.charCodeAt(0)),transformation:{width:12,height:12},altText:{title:l.name,description:l.name,name:l.name}})]}));
      }else{
        ch.push(new D.TextRun({text:l.name+': ',font,size:base,color:'000000'}));
        ch.push(new D.ExternalHyperlink({link:l.url,children:[new D.TextRun({text:l.show,font,size:base,color:'000000'})]}));
      }
    });
    kids.push(new D.Paragraph({spacing:{before:0,after:0},children:ch}));
  }
  const addHead=t=>kids.push(new D.Paragraph({
    spacing:{before:140,after:60},
    keepNext:true,
    border:{bottom:{style:'single',size:6,color:c,space:1}},
    children:[new D.TextRun({text:t.toUpperCase(),font,size:hSize,bold:true,color:c})]
  }));
  const addBullets=text=>{
    for(const raw of (text||'').split('\n')){
      const b=raw.trim().replace(/^[-•]\s*/,'');if(!b)continue;
      kids.push(new D.Paragraph({numbering:{reference:'b',level:0},spacing:{before:0,after:10},children:parseRuns(b)}));
    }
  };
  for(const k of d.order){
    if(d.hide.includes(k)||!val(d,k).trim())continue;
    addHead(label(d,k));
    if(k==='skills'){
      for(const line of d.skills.split('\n')){
        const sLine=line.trim();if(!sLine)continue;
        const ci=sLine.indexOf(':');
        if(ci>0){
          kids.push(new D.Paragraph({spacing:{before:0,after:0},children:[new D.TextRun({text:sLine.slice(0,ci+1)+' ',font,size:base,bold:true,color:'000000'}),new D.TextRun({text:normDash(sLine.slice(ci+1).trim()),font,size:base,color:'000000'})]}));
        }else kids.push(new D.Paragraph({spacing:{before:0,after:0},children:parseRuns(sLine)}));
      }
      continue;
    }
    if(k==='projects'){
      d.projects.forEach((p,pi)=>{
        if(!(p.name||p.tech||p.link||p.bullets))return;
        const ld=(p.link||'').trim().replace(/^https?:\/\/(www\.)?/i,'').replace(/\/$/,'');
        const url=ld?(/^https?:\/\//i.test(p.link.trim())?p.link.trim():'https://'+p.link.trim()):'';
        const ch=[];
        if((p.name||'').trim())ch.push(new D.TextRun({text:normDash(p.name.trim()),font,size:base,bold:true,color:'000000'}));
        if(ld){
          ch.push(new D.TextRun({text:' | ',font,size:base,color:'000000'}));
          ch.push(new D.ExternalHyperlink({link:url,children:[new D.TextRun({text:ld,font,size:base,color:'000000'})]}));
        }
        if(ch.length)kids.push(new D.Paragraph({spacing:{before:pi?60:0,after:0},children:ch}));
        if((p.tech||'').trim())kids.push(new D.Paragraph({spacing:{before:0,after:20},children:[new D.TextRun({text:normDash(p.tech.trim()),font,size:base,italics:true,color:'000000'})]}));
        addBullets(p.bullets);
      });
      continue;
    }
    if(k==='education'){
      d.education.forEach((e,ei)=>{
        if(!(e.degree||e.school||e.year||e.gpa||e.bullets))return;
        if((e.degree||'').trim()||(e.year||'').trim()){
          const ch=[];
          if((e.degree||'').trim())ch.push(new D.TextRun({text:normDash(e.degree.trim()),font,size:base,bold:true,color:'000000'}));
          if((e.year||'').trim()){
            if(ch.length)ch.push(new D.TextRun({text:' | ',font,size:base,color:'000000'}));
            ch.push(new D.TextRun({text:e.year.trim(),font,size:base,color:'000000'}));
          }
          kids.push(new D.Paragraph({spacing:{before:ei?40:0,after:0},children:ch}));
        }
        const grade=formatGrade(e);
        if((e.school||'').trim()||grade){
          const line=[e.school?.trim(),grade].filter(Boolean).join(' | ');
          kids.push(new D.Paragraph({spacing:{before:0,after:0},children:[new D.TextRun({text:normDash(line),font,size:base,color:'000000'})]}));
        }
        addBullets(e.bullets);
      });
      continue;
    }
    if(k==='work'){
      d.work.forEach((w,wi)=>{
        if(!(w.role||w.company||w.place||w.start||w.end||w.bullets))return;
        const dates=[w.start,w.end].filter(Boolean).join(' – ');
        const meta=[w.company,w.place,dates].filter(Boolean).join(' | ');
        const ch=[];
        if((w.role||'').trim())ch.push(new D.TextRun({text:normDash(w.role.trim()),font,size:base,bold:true,color:'000000'}));
        if(meta){if(ch.length)ch.push(new D.TextRun({text:' | ',font,size:base,color:'000000'}));ch.push(new D.TextRun({text:normDash(meta),font,size:base,color:'000000'}))}
        if(ch.length)kids.push(new D.Paragraph({spacing:{before:wi?60:0,after:20},children:ch}));
        addBullets(w.bullets);
      });
      continue;
    }
    for(const raw of val(d,k).split('\n')){
      const t=raw.trim();if(!t)continue;
      if(/^[-•]\s*/.test(t))kids.push(new D.Paragraph({numbering:{reference:'b',level:0},spacing:{before:0,after:10},children:parseRuns(t.replace(/^[-•]\s*/,''))}));
      else kids.push(new D.Paragraph({spacing:{before:0,after:0},children:parseRuns(t.startsWith('## ')?t.slice(3):t,t.startsWith('## ')?{bold:true}:{})}));
    }
  }
  return new D.Document({creator:d.name,title:d.name+' - Resume',
    styles:{default:{document:{run:{font,size:base,color:'000000'},paragraph:{spacing:{line:lineSpacing,lineRule:'auto'}}}}},
    numbering:{config:[{reference:'b',levels:[{level:0,format:D.LevelFormat.BULLET,text:'•',alignment:D.AlignmentType.LEFT,style:{paragraph:{indent:{left:260,hanging:150}}}}]}]},
    sections:[{properties:{page:{size:{width:11906,height:16838},margin:{top:mt,bottom:mb,left:mx,right:mx}}},children:kids}]
  });
}

function makeDocx(D,d){if(d.tpl==='navyserif')return makeDocxNavySerif(D,d);
const s=styleOf(d),z=layoutResume(d).z<1?layoutResume(d).z*.96:1,m=Math.round(s.pt*20*z),base=Math.round((s.small?20:21)*s.k*z),c=s.c;let prev='';
const line=(size,space=2)=>({style:'single',size,color:c,space});
const kids=blocks(d).map(([t,raw],n)=>{let [text,date]=raw.split('\t');if(date&&!s.right){text+=' | '+date;date=''}
const o={children:[new D.TextRun({text:t==='h'?headText(text,s):text,bold:t==='b'||t==='h'||t==='name'})]};
if(t==='name'){o.heading=D.HeadingLevel.TITLE;if(s.head==='band')o.shading={type:D.ShadingType.CLEAR,fill:c,color:'auto'};if(s.head==='line')o.border={bottom:line(24,4)}}
if(t==='h'){o.heading=D.HeadingLevel.HEADING_1;if(s.h==='rule'||s.h==='center')o.border={bottom:line(6)};if(s.h==='top')o.border={top:line(12)};if(s.h==='bar')o.border={left:line(36,6)};
if(s.h==='band')o.shading={type:D.ShadingType.CLEAR,fill:'E6E6EE',color:'auto'};if(s.h==='center')o.alignment=D.AlignmentType.CENTER}
if(t==='li')o.numbering={reference:'b',level:0};
if(t==='b'&&prev!=='h')o.spacing={before:100};
if(date){o.tabStops=[{type:'right',position:11906-2*m}];o.children.push(new D.TextRun({text:'\t'+date}))}
if(t==='links')o.children=linkList(d).flatMap((l,i)=>[...(i?[new D.TextRun('   ')]:[]),new D.ExternalHyperlink({link:l.url,children:[l.icon?new D.ImageRun({data:Uint8Array.from(atob(iconPng(l.key).split(',')[1]),x=>x.charCodeAt(0)),transformation:{width:14,height:14},altText:{title:l.name,description:l.name,name:l.name}}):new D.TextRun(linkText(d,l))]})]);
if(s.head==='center'&&n<4)o.alignment=D.AlignmentType.CENTER;prev=t;return new D.Paragraph(o)});
if(STYLE[d.tpl].photo&&d.photo)kids.unshift(new D.Paragraph({alignment:D.AlignmentType.RIGHT,children:[new D.ImageRun({data:Uint8Array.from(atob(d.photo.split(',')[1]),x=>x.charCodeAt(0)),transformation:{width:90,height:90},altText:{title:'Photo',description:'Profile photo',name:'Photo'}})]}));
const run={font:s.serif?'Times New Roman':'Arial'},spacing={line:Math.round(240*s.ln/1.38),lineRule:'auto'};
return new D.Document({creator:d.name,title:d.name+' - Resume',
styles:{default:{document:{run:{...run,size:base,color:'111111'},paragraph:{spacing}},title:{run:{...run,size:Math.round(40*z),bold:true,color:s.head==='band'?'FFFFFF':c},paragraph:{spacing:{before:0,after:60}}},
heading1:{run:{...run,size:Math.round(24*z),bold:true,color:c},paragraph:{spacing:{before:Math.round(200*s.gap*z),after:Math.round(80*z)},keepNext:true}}}},
numbering:{config:[{reference:'b',levels:[{level:0,format:D.LevelFormat.BULLET,text:'•',alignment:D.AlignmentType.LEFT,style:{paragraph:{indent:{left:360,hanging:240}}}}]}]},
sections:[{properties:{page:{size:{width:11906,height:16838},margin:{top:m,bottom:m,left:m,right:m}}},children:kids}]})}
