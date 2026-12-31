const names={summary:'Professional Summary',skills:'Technical Skills',work:'Work Experience',projects:'Projects',education:'Education',extra:'Certifications'};
const shape={work:[['role','Job title'],['company','Company'],['place','Location'],['start','Start (e.g. Jan 2025)'],['end','End (or Present)']],
projects:[['name','Project name'],['tech','Technologies'],['link','Repository or demo link']],
education:[['degree','Degree and major'],['school','Institution'],['year','Graduation year'],['gpaType','Grade label (GPA / CGPA)'],['gpa','GPA / CGPA with scale (optional)']]};
const blank=k=>Object.fromEntries([...shape[k],['bullets']].map(f=>[f[0],f[0]==='gpaType'?'GPA':'']));
const sample=()=>({tpl:'classic',field:'',design:{},photo:'',titles:{},linkStyle:'address',links:{github:'github.com/sample',linkedin:'',codeforces:'',leetcode:'',portfolio:''},order:Object.keys(names),hide:[],
name:'Sample Candidate',title:'Backend Developer',contact:'Dhaka, Bangladesh | sample@example.com | +880 1XXX-XXXXXX',
summary:'Backend developer focused on Java and Spring Boot, with project experience building REST APIs backed by PostgreSQL.',
skills:'Languages: Java, SQL\nBackend: Spring Boot, Hibernate, REST APIs\nDatabases: PostgreSQL, MySQL\nTools: Git, Docker',
work:[{role:'Junior Developer',company:'Example Company',place:'',start:'Jan 2025',end:'Present',bullets:'Developed REST endpoints for an internal inventory tool\nWrote unit tests for service-layer logic'}],
projects:[{name:'Library Management API',tech:'Java, Spring Boot',link:'',bullets:'Implemented JWT authentication and role-based access\nDesigned a relational schema for books and loans'}],
education:[{degree:'BSc in Computer Science',school:'Example University',year:'2024',gpaType:'CGPA',gpa:'',bullets:''}],extra:''});
// Turns v0.1 text sections into entries without dropping any line
function fromText(k,text){const out=[];let e;for(const l of text.split('\n')){const s=l.trim();if(!s)continue;
if(/^[-•]/.test(s)){if(!e)out.push(e=blank(k));e.bullets+=(e.bullets?'\n':'')+s.replace(/^[-•]\s*/,'')}
else{out.push(e=blank(k));const p=s.split('|').map(x=>x.trim()),f=shape[k].filter(x=>x[0]!=='gpaType');if(k==='work'&&p.length>1&&/\d{4}|present/i.test(p.at(-1)))[e.start,e.end='']=p.pop().split(/\s*[–—]\s*|\s+-\s+/);p.forEach((v,i)=>{if(k==='education'&&/^(c?gpa)\s*:/i.test(v)){e.gpaType=/^cgpa/i.test(v)?'CGPA':'GPA';e.gpa=v.replace(/^c?gpa\s*:\s*/i,'');return}const key=f[Math.min(i,f.length-1)][0];e[key]+=(e[key]?' | ':'')+v})}}return out}
// Validates stored or imported data and returns a safe copy
function clean(x){const s=sample(),str=v=>{if(typeof v!=='string')throw Error('invalid');return v};
const d={tpl:typeof x.tpl==='string'&&Object.hasOwn(STYLE,x.tpl)?x.tpl:'classic'};
for(const k of ['name','title','contact','summary','skills','extra'])d[k]=str(x[k]);
for(const k in shape){const v=typeof x[k]==='string'?fromText(k,x[k]):x[k];if(!Array.isArray(v))throw Error('invalid');d[k]=v.map(e=>{const out=Object.fromEntries(Object.keys(blank(k)).map(f=>{if(f==='gpaType'){const raw=typeof e[f]==='string'?e[f].toUpperCase():'';if(raw==='CGPA'||raw==='GPA')return[f,raw];return[f,typeof e.gpa==='string'&&/^cgpa\b/i.test(e.gpa.trim())?'CGPA':'GPA']}return[f,str(e[f])]}));return out})}
d.linkStyle=x.linkStyle==='icon'?'icon':'address';d.links=Object.fromEntries(Object.keys(s.links).map(k=>[k,str(x.links?.[k]??'')]));
d.photo=/^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(x.photo)?x.photo:'';
d.design={};for(const [k,ok] of Object.entries({font:/^(sans|serif)$/,size:/^(small|large)$/,line:/^(tight|relaxed)$/,margin:/^(narrow|wide)$/,color:/^[0-9a-f]{6}$/,onepage:/^(on|force)$/}))if(ok.test(x.design?.[k]))d.design[k]=x.design[k];
d.field=x.field==='general'?'general':'';d.titles={};for(const k of ['summary','skills','extra'])if(typeof x.titles?.[k]==='string')d.titles[k]=x.titles[k];for(const k of Array.isArray(x.order)?x.order:[])if(/^c_[a-z0-9]+$/.test(k)){d.titles[k]=str(x.titles[k]);d[k]=str(x[k])}
const known=a=>[...new Set(Array.isArray(a)?a:[])].filter(k=>Object.hasOwn(names,k)||Object.hasOwn(d.titles,k));
d.order=[...new Set([...known(x.order),...s.order])];d.hide=known(x.hide);return d}
