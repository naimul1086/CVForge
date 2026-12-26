function drawResume(doc,d,pw,ph){const s=styleOf(d),m=s.pt,base=(s.small?10:10.5)*s.k,font=s.serif?'times':'helvetica',W=pw-2*m,H=ph-m;let y=m,prev='';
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
