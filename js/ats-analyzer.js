// Rule-based checks. Each rule: [category, points, passed, severity, section, problem, fix]
function analyze(d){
const has=k=>val(d,k).trim()&&!d.hide.includes(k);
const bullets=['work','projects','education'].filter(has).flatMap(k=>d[k].flatMap(e=>e.bullets.split('\n').map(b=>b.trim().replace(/^[-•]\s*/,'')).filter(Boolean)));
const words=s=>s.split(/\s+/).filter(Boolean).length;
const all=[d.name,d.title,d.contact,...d.order.filter(has).map(k=>val(d,k))].join(' ');
const dates=has('work')?d.work.flatMap(e=>[e.start,e.end]).filter(Boolean):[];
const skills=has('skills')?d.skills.split('\n').flatMap(l=>l.replace(/^[^:]*:/,'').split(',')).filter(s=>s.trim()):[];
const title=d.title.toLowerCase().split(/\W+/).filter(w=>w.length>3),body=((has('summary')?d.summary:'')+' '+(has('skills')?d.skills:'')).toLowerCase();
const n=words(has('summary')?d.summary:'');
return [
['Formatting',12,!!all.trim()&&d.tpl!=='visual','High','template',all.trim()?'A two-column layout is selected.':'Your resume is empty.','Choose a single-column template and add your details.'],
['Formatting',10,!!all.trim()&&dates.every(x=>/^(present|(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]* \d{4})$/i.test(x.trim())),'Medium','work','Some job dates are not in month and year form.','Write dates like Jan 2025, or Present.'],
['Formatting',8,!!all.trim()&&!/\p{Extended_Pictographic}|[★☆●■◆▶✓✔]/u.test(all+' '+linkList(d).map(l=>l.url).join(' ')),'Medium','summary','Emoji or decorative symbols are used.','Replace them with plain text.'],
['Completeness',3,!!d.name.trim(),'High','personal','Your name is missing.','Add your full name.'],
['Completeness',4,/\S+@\S+\.\S+/.test(d.contact),'High','personal','No email address was found.','Add an email to the contact line.'],
['Completeness',3,/\+?\d[\d X()-]{6,}/i.test(d.contact),'High','personal','No phone number was found.','Add a phone number to the contact line.'],
['Completeness',4,!!has('summary'),'Medium','summary','The professional summary is empty or hidden.','Add two or three factual sentences.'],
['Completeness',4,!!has('skills'),'High','skills','Technical skills are empty or hidden.','List skills you really have, grouped by type.'],
['Completeness',4,!!(has('work')||has('projects')),'High','projects','There is no work experience or project.','Add a job, internship or project.'],
['Completeness',3,!!has('education'),'Medium','education','Education is empty or hidden.','Add your degree or training.'],
['Technical relevance',7,skills.length>=6,'Medium','skills','Fewer than 6 skills are listed.','Add only skills you can discuss in an interview.'],
['Technical relevance',5,has('projects')&&d.projects.every(e=>e.tech.trim()),'Medium','projects','Projects are missing, or a project has no technologies.','Name the technologies used in each project.'],
['Technical relevance',4,/github|gitlab|bitbucket|portfolio/i.test(all),'Low','personal','No repository or portfolio link was found.','Add one if you have public work.'],
['Technical relevance',4,bullets.some(b=>/\d/.test(b)),'Low','work','No bullet contains a number.','Add a real measure if you have one. Do not invent it.'],
['Technical relevance',5,title.some(w=>body.includes(w)),'Medium','summary','Your job title is not reflected in the summary or skills.','Mention your target role where it is accurate.'],
['Readability',6,bullets.length>0&&!bullets.some(b=>/^(responsible for|worked on|helped|assisted|involved in)/i.test(b)),'Medium','work','Bullets are missing or start with weak phrases.','Start with what you did: Built, Designed, Tested.'],
['Readability',5,bullets.length>0&&bullets.every(b=>words(b)<=30),'Low','work','Bullets are missing or longer than 30 words.','Keep each bullet to one idea.'],
['Readability',4,bullets.length>0&&new Set(bullets.map(b=>b.toLowerCase())).size===bullets.length,'Medium','work','Bullets are missing or repeated.','Make each bullet say something different.'],
['Readability',5,n>=15&&n<=60,'Low','summary',`The summary has ${n} words.`,'Aim for 15 to 60 words.']];
}
function report(d){const r=analyze(d),sum=a=>a.reduce((t,x)=>t+(x[2]?x[1]:0),0);
const cats=[...new Set(r.map(x=>x[0]))].map(c=>{const a=r.filter(x=>x[0]===c);return{name:c,got:sum(a),max:a.reduce((t,x)=>t+x[1],0)}});
return{score:sum(r),cats,issues:r.filter(x=>!x[2])}}
