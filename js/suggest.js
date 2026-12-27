// Ready-made summaries and tech stacks, shown inside the Summary and Skills sections
const STACKS={'Android Developer':'Languages:Kotlin,Java;Android:Android SDK,Jetpack Compose,XML,MVVM;Libraries:Room,Retrofit,Coroutines,Hilt;Tools:Android Studio,Git,Firebase;Testing:JUnit,Espresso',
'Backend Developer':'Languages:Java,SQL;Backend:Spring Boot,REST APIs,Spring Security,JWT;Databases:PostgreSQL,MySQL,Redis;DevOps:Docker,CI/CD;Tools:Git,Postman,JUnit',
'Frontend Developer':'Languages:JavaScript,TypeScript,HTML,CSS;Frameworks:React,Next.js,Tailwind CSS;State and data:Redux,REST APIs;Tools:Git,Vite,Figma;Testing:Jest,Playwright',
'Full Stack Developer':'Languages:JavaScript,TypeScript,SQL;Frontend:React,HTML,CSS;Backend:Node.js,Express.js,REST APIs;Databases:PostgreSQL,MongoDB;Tools:Git,Docker,Postman',
'Java Developer':'Languages:Java,SQL;Frameworks:Spring Boot,Hibernate / JPA;Databases:MySQL,PostgreSQL;Tools:Maven,Git,JUnit','Spring Boot Developer':'Languages:Java,SQL;Spring:Spring Boot,Spring Security,Spring Data JPA;APIs:REST APIs,JWT,Swagger;Databases:PostgreSQL,MySQL;Tools:Docker,Git,JUnit,Mockito',
'Kotlin Developer':'Languages:Kotlin,Java;Frameworks:Ktor,Spring Boot,Coroutines;Tools:Gradle,Git,JUnit','React Developer':'Languages:JavaScript,TypeScript;React:React,Next.js,Redux,React Router;Styling:Tailwind CSS,CSS;Tools:Git,Vite,Jest',
'Python Developer':'Languages:Python,SQL;Frameworks:Django,FastAPI,Flask;Databases:PostgreSQL,Redis;Tools:Git,Docker,pytest','DevOps Engineer':'Systems:Linux,Bash,Nginx;Containers:Docker,Kubernetes;CI/CD:GitHub Actions,Jenkins;Cloud:AWS,Terraform;Monitoring:Prometheus,Grafana',
'QA Engineer':'Testing:Test Planning,Manual Testing,API Testing,Regression Testing;Automation:Selenium,Playwright;Tools:Postman,JIRA,Git','Software Tester':'Testing:Manual Testing,Test Case Design,Bug Reporting,Regression Testing;Tools:JIRA,Postman,Excel',
'Mobile Application Developer':'Languages:Dart,Kotlin,Swift;Frameworks:Flutter,Android SDK;Backend:Firebase,REST APIs;Tools:Git,Android Studio,Xcode','Data Engineer':'Languages:Python,SQL;Processing:Spark,Airflow,Kafka;Storage:PostgreSQL,BigQuery,S3;Tools:Docker,Git',
'Machine Learning Engineer':'Languages:Python,SQL;Libraries:PyTorch,TensorFlow,scikit-learn,Pandas;MLOps:Docker,MLflow;Tools:Jupyter,Git','Software Engineer':'Languages:Java,Python,SQL;Concepts:Data Structures,Algorithms,OOP,System Design;Tools:Git,Docker,Postman;Testing:Unit Testing'};
const stackOf=name=>(STACKS[name]||(JOBS[name].tech?'Skills:':'Key skills:')+JOBS[name].skills.join(',')).split(';').map(g=>{const [cat,list]=g.split(':');return[cat,list.split(',')]});
const ALIASES={'Android Developer':/android/i,'Backend Developer':/back[- ]?end/i,'Frontend Developer':/front[- ]?end/i,'Full Stack Developer':/full[- ]?stack/i,'Java Developer':/\bjava\b/i,'Spring Boot Developer':/spring/i,'React Developer':/\breact\b/i,'Python Developer':/python/i,'DevOps Engineer':/devops/i,'QA Engineer':/\bqa\b|quality assurance/i,'Data Engineer':/data engineer/i,'Machine Learning Engineer':/machine learning|\bml\b/i,
'Registered Nurse':/nurs|নার্স/i,'Doctor':/doctor|medical officer|physician|ডাক্তার/i,'Teacher':/teacher|lecturer|শিক্ষক/i,'Facebook / Content Moderator':/moderator/i,'Trainee / Intern':/trainee|intern\b/i};
function rolesFor(){if(picked.size)return[...picked];const t=d.title||'';const found=Object.keys(JOBS).filter(n=>ALIASES[n]?.test(t)||t.toLowerCase().includes(n.toLowerCase()));if(/android/i.test(t)&&/web/i.test(t)&&!found.includes('Backend Developer'))found.push('Backend Developer');return found}
function readySummaries(names){const tech=names.every(n=>JOBS[n].tech),who=names.join(' and '),focus=names.map(n=>JOBS[n].focus).join(', as well as ');
const top=andList([...new Set(names.flatMap(n=>stackOf(n).flatMap(g=>g[1].slice(0,1)).slice(0,names.length>1?3:6)))]);
return tech?[`${who} focused on ${focus}. Works with ${top}. Writes clear, maintainable code and cares about reliability and user experience.`,
`Early-career ${who} with a strong interest in ${focus}. Familiar with ${top}. Learns quickly, works well in a team and enjoys solving practical problems.`,
`${who} who builds ${focus} from idea to release using ${top}. Comfortable with version control, testing and code review.`]
:[`Dedicated ${who} with a focus on ${focus}. Skilled in ${top}. Reliable, careful and committed to good service.`,
`Motivated and hardworking candidate seeking a ${who} position. Familiar with ${top}. Eager to learn and take responsibility.`,
`${who} with practical interest in ${focus} and strengths in ${top}. Communicates clearly and works well under pressure.`]}
function addStack(names,only){const rows=d.skills.split('\n').filter(l=>l.trim()).map(l=>{const i=l.indexOf(':');return i<0?['',l.split(',')]:[l.slice(0,i),l.slice(i+1).split(',')]}).map(([c,v])=>[c,v.map(x=>x.trim()).filter(Boolean)]);
const have=new Set(rows.flatMap(r=>r[1]).map(x=>x.toLowerCase()));
for(const name of names)for(const [cat,list] of stackOf(name)){if(only&&cat!==only)continue;const fresh=list.filter(x=>!have.has(x.toLowerCase()));if(!fresh.length)continue;fresh.forEach(x=>have.add(x.toLowerCase()));let row=rows.find(r=>r[0].toLowerCase()===cat.toLowerCase());if(!row)rows.push(row=[cat,[]]);row[1].push(...fresh)}
d.skills=rows.map(([c,v])=>(c?c+': ':'')+v.join(', ')).join('\n')}
const readyOpen=new Set();
function quick(){
  const names=rolesFor(),key=names.join('|');
  for(const id of ['summary','skills']){
    const sect=form.querySelector(`details[data-id=${id}]`);if(!sect)continue;
    let box=sect.querySelector('.ready');
    const isOpen=readyOpen.has(id);
    if(box?.dataset.key===key&&box.dataset.open===String(isOpen))continue;
    box?.remove();
    box=document.createElement('div');box.className='ready';box.dataset.key=key;box.dataset.open=String(isOpen);
    const tipIcon=typeof ICON!=='undefined'&&ICON.tip?ICON.tip:'';
    const roleTag=names.length?`<span class="sug-role">${esc(names.join(' + '))}</span>`:'';
    const toggle=`<button type="button" class="sug-toggle" data-sug-toggle="${id}" aria-expanded="${isOpen}">${tipIcon}<span>${isOpen?'Hide suggestions':'Show suggestions'}</span>${roleTag}</button>`;
    const pick=`<label>Ready-made for job<select data-ready-role aria-label="Job for suggestions"><option value="">${names.length?esc(names.join(' + ')):'Choose a job'}</option>${Object.keys(JOBS).map(n=>`<option>${n}</option>`).join('')}</select></label>`;
    const body=pick+(!names.length?'<p class="hint">Pick a job above to see ready-made suggestions.</p>':id==='summary'?readySummaries(names).map((s,i)=>`<p class="idea">${esc(s)}</p><button type="button" data-ready="summary" data-i="${i}">Use summary ${i+1}</button>`).join('')+'<p class="hint">Edit it so every word is true for you.</p>'
      :names.map(n=>stackOf(n).map(([c,l])=>`<p class="idea"><b>${esc(c)}:</b> ${esc(l.join(', '))}</p>`).join('')).join('')+'<div class="row"><button type="button" class="on" data-ready="stack">Add this whole stack</button></div><p class="hint">Then remove anything you do not know.</p>');
    box.innerHTML=toggle+(isOpen?`<div class="sug-body">${body}</div>`:'');
    sect.querySelector('summary').after(box);
  }
}
new MutationObserver(quick).observe(form,{childList:true});quick();
form.addEventListener('input',e=>{if(e.target.matches('[data-ready-role]')){e.stopPropagation();if(!e.target.value)return;picked.clear();picked.add(e.target.value);readyOpen.add('summary');readyOpen.add('skills');build(['summary','skills'].filter(x=>form.querySelector(`[data-id=${x}]`)?.open));render()}else if(e.target.dataset.k==='title'){picked.clear();setTimeout(quick,0)}},true);
form.addEventListener('click',e=>{
  const tg=e.target.closest('[data-sug-toggle]');
  if(tg){const id=tg.dataset.sugToggle;readyOpen.has(id)?readyOpen.delete(id):readyOpen.add(id);quick();return}
  const t=e.target.closest('[data-ready]');if(!t)return;
  const names=rolesFor();
  if(t.dataset.ready==='stack')addStack(names);else d.summary=readySummaries(names)[+t.dataset.i];
  redraw();say('Added. Edit it so it matches your real experience.');
});
