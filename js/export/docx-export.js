function makeDocx(D,d){const s=styleOf(d),z=layoutResume(d).z<1?layoutResume(d).z*.96:1,m=Math.round(s.pt*20*z),base=Math.round((s.small?20:21)*s.k*z),c=s.c;let prev='';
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
