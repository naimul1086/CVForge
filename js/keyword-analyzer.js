// Local, rule-based keyword matching (not AI). "Name=alias;alias". Unlisted terms are not detected.
const TERMS=`Java|Kotlin|Python|JavaScript=javascript;JS|TypeScript|C++|C#|PHP|Golang|Swift|SQL|HTML|CSS
Spring Boot|Spring Security|Hibernate=hibernate;JPA|Node.js=node.js;nodejs|Express.js=express.js;expressjs|Django|Flask|FastAPI|Laravel|.NET
React=react;react.js;reactjs|Angular|Vue=vue;vue.js|Next.js|Tailwind CSS=tailwind|Bootstrap
REST APIs=rest api;rest apis;restful|GraphQL|Microservices=microservice;microservices|JWT|OAuth
PostgreSQL=postgresql;postgres|MySQL|MongoDB|Redis|Oracle|SQLite|Firebase|Kafka|RabbitMQ|Elasticsearch
Android SDK|Jetpack Compose|MVVM|Retrofit|Coroutines|Hilt|Flutter
AWS=aws;amazon web services|Azure|Google Cloud=google cloud;gcp|Docker|Kubernetes=kubernetes;k8s|Terraform|Jenkins|GitHub Actions|CI/CD|Linux|Git
JUnit|Unit Testing=unit testing;unit tests|Selenium|Postman|Jest|Agile|Scrum
Machine Learning|TensorFlow|PyTorch|Pandas|Spark|Airflow`.split(/[|\n]/).map(t=>{const [name,al]=t.split('=');return{name,al:al?al.split(';'):[name]}});
const FAMILIES=[['SQL','PostgreSQL','MySQL','Oracle','SQLite'],['AWS','Azure','Google Cloud'],['Unit Testing','JUnit','Jest'],['CI/CD','Jenkins','GitHub Actions'],['Spring Boot','Spring Security'],['Agile','Scrum']];
const found=(text,t)=>t.al.some(a=>new RegExp('(?<![A-Za-z0-9+#.])'+a.replace(/[.+*?^${}()|[\]\\]/g,'\\$&')+'(?![A-Za-z0-9+#])','i').test(text));
function matchJob(jd,d){
const get=k=>d.hide.includes(k)?'':val(d,k);
const resume=[d.title,...d.order.map(get)].join('\n'),proof=get('work')+'\n'+get('projects');
let pref=false;const req=[],nice=[],facts=[];
for(const line of jd.split('\n')){const s=line.trim();if(!s)continue;
const head=s.length<50&&!/[.,]/.test(s);
if(head)pref=/preferred|nice|plus|bonus/i.test(s);
else if(/required|must have/i.test(s))pref=false;
(pref||/preferred|nice to have|is a plus|bonus/i.test(s)?nice:req).push(s);
if(/\d+\+?\s*(-\s*\d+\s*)?years?|degree|bachelor|b\.?sc/i.test(s))facts.push(s)}
const items=TERMS.filter(t=>found(jd,t)).map(t=>{const hit=found(resume,t);
const related=FAMILIES.filter(f=>f.includes(t.name)).flat().filter(n=>n!==t.name&&found(resume,TERMS.find(x=>x.name===n)));
return{name:t.name,kind:found(req.join('\n'),t)?'Required':'Preferred',status:hit?'matched':related.length?'partial':'missing',related,weak:hit&&!found(proof,t)}});
const projects=d.hide.includes('projects')?[]:d.projects.filter(p=>TERMS.some(t=>found(jd,t)&&found(p.tech+' '+p.bullets,t))).map(p=>p.name);
return{items,facts,projects,coverage:items.length?Math.round(100*items.filter(x=>x.status==='matched').length/items.length):0}}
