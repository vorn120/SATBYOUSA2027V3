const $=s=>document.querySelector(s),esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0'),ymd=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const pd=s=>{const a=s.split('-').map(Number);return new Date(a[0],a[1]-1,a[2])};
const fd=(s,o)=>pd(s).toLocaleDateString('en-US',o||{weekday:'short',month:'short',day:'numeric'});
const W=[["Lines, angles, parallel and perpendicular lines, triangles","Vocabulary foundations and transition words","Graphs, axes, units, and trends"],
["Triangle properties, Pythagorean theorem, special right triangles","Main ideas, central claims, reading comprehension","Tables, charts, and data patterns"],
["Trigonometry: sine, cosine, tangent, right triangles","Inference and evidence-based questions","Comparing scientific data"],
["Circles: arcs, chords, secants, tangents, circle equations","Transitions, vocabulary in context, text structure","Experimental variables, controls, and results"],
["Surface area and volume: prisms, cylinders, cones, pyramids","Difficult vocabulary and word meaning in context","Data interpretation and comparing representations"],
["Statistics: mean, median, range, standard deviation, distributions","Inference, supporting evidence, conclusions","Trends, outliers, and relationships in data"],
["Ratios, percentages, rates, proportions, unit conversions","Transition words and logical relationships","Experiments, variables, and evaluating claims"],
["Scatterplots, lines of best fit, regression, probability","Reading comprehension and text-based reasoning","Scientific arguments and evidence-based conclusions"],
["Mixed geometry, trigonometry, and data analysis","Mixed vocabulary, transitions, and inference","Multi-step graph and evidence questions"],
["Advanced Math, algebra, and mixed problem-solving","Timed reading and reasoning practice","Interpreting unfamiliar scientific information"],
["Mixed SAT Math modules and difficult questions","Mixed SAT Reading and Writing modules","Mixed data interpretation and scientific reasoning"],
["Full-topic revision and timed practice","Full-topic revision and timed practice","Graphs, experiments, evidence, and conclusions"],
["Frequently missed Math topics","Frequently missed question types","Short mixed practice sessions"]];
const LE=['','Vocabulary','Transitions','Reading comprehension','Inference and evidence','Mixed English questions','Weekly English test'];
const LS=['','Graphs','Data tables','Experiments','Evidence','Data interpretation','Science review'];
const KIND=['','new','practice','new','practice','mixed','test'];
const BL=[['Math','SAT Math','8:30–9:30 PM',0],['English','Reading and Writing','9:30–10:20 PM',1],['Science','Science Practices and Foundations','10:20–10:45 PM',2],['Review','Mistake review','10:45–11:00 PM',3]];
const STEP={new:['Video lesson: watch a Khan Academy / Bluebook video on','Worked examples: study 3–4 solved examples of','Practice questions: 10–15 questions on','Review: write 3 takeaways from'],
practice:['Video lesson: re-watch the key part of','Worked examples: redo 3 examples without notes on','Practice questions: 15–20 timed questions on','Review: check answers and log errors from'],
mixed:['Video lesson: short refresher on your weakest topic in','Worked examples: examples mixed across','Practice questions: mixed set covering','Review: check answers and log errors from'],
test:['Video lesson: quick refresher before the test on','Worked examples: re-read solved examples from','Practice questions: weekly timed test on','Review: score the test and list weak spots in']};
const D0=new Date(2026,11,7);const DAYS=[{d:'2026-12-05',w:0,dow:1}];
for(let w=0;w<13;w++)for(let k=0;k<6;k++){const x=new Date(D0);x.setDate(7*w+k+7);DAYS.push({d:ymd(x),w,dow:k+1})}
DAYS[1].d=ymd(D0);
const TASKS=[];
DAYS.forEach(({d,w,dow})=>{const kd=STEP[KIND[dow]],f=[W[w][0],LE[dow]+' ('+W[w][1]+')',LS[dow]+' ('+W[w][2]+')'];let i=0;
 for(let b=0;b<3;b++)kd.forEach(s=>TASKS.push({id:d+'|'+i,d,w,b,t:s+' '+f[b]+'.',i:i++}));
 TASKS.push({id:d+'|'+i,d,w,b:3,t:'Log new mistakes in the Mistake Notebook and redo older ones.',i:i++});
 if(w==11&&dow==6||w==12&&dow==1)TASKS.push({id:d+'|'+i,d,w,b:0,t:'Complete a full Bluebook practice test and review every mistake ('+(w==11?'Week 12':'final practice test')+').',i:i++});});
const SUBJ=['Math','English','Science'];
const MATH=[['Algebra',['Linear equations and inequalities','Systems of equations','Linear functions']],['Advanced Math',['Quadratics and polynomials','Exponents and radicals','Nonlinear functions','Mixed algebra problem-solving']],['Problem Solving and Data Analysis',['Ratios, rates, proportions','Percentages and unit conversions','Statistics: mean, median, SD','Scatterplots, best fit, probability']],['Geometry and Trigonometry',['Lines, angles, triangles','Pythagorean theorem, special right triangles','Trigonometry (sin, cos, tan)','Circles: arcs, chords, equations','Area, surface area, volume']]];
const RW=[['',['Vocabulary','Transitions','Reading comprehension','Inference','Information and Ideas','Craft and Structure','Standard English Conventions','Expression of Ideas']]];
const SC=[['',['Scientific graphs','Data interpretation','Tables and charts','Experimental variables','Scientific evidence','Claims and conclusions','Comparing data']]];
const ST=['Not started','Learning','Practicing','Mastered'];
const def=()=>({exam:'2027-03-13',cur:1050,tgt:'1400–1490',st:{},mv:{},ed:{},trk:{},mist:[],tests:[],res:[]});
let S=def(),view='dashboard',sel=ymd(new Date()),rs=0,ref=null;
try{const j=localStorage.getItem('satcc');if(j)S=Object.assign(def(),JSON.parse(j))}catch(e){}
let svT;function save(){try{localStorage.setItem('satcc',JSON.stringify(S))}catch(e){}clearTimeout(svT);svT=setTimeout(()=>{if(ref)ref.set({json:JSON.stringify(S)}).catch(()=>{})},600)}
(async()=>{try{const c=window.claude;if(!c)return;const u=await c.use('user'),db=await c.use('db');if(!u||!db)return;const id=await u.id();if(!id)return;const r=db.collection('data/users/'+id).doc('sat');const s=await r.get();ref=r;if(s.exists&&s.data().json){S=Object.assign(def(),JSON.parse(s.data().json));try{localStorage.setItem('satcc',JSON.stringify(S))}catch(e){}render()}else save()}catch(e){}})();
const today=()=>ymd(new Date()),ed=t=>S.mv[t.id]||t.d,tx=t=>S.ed[t.id]||t.t,done=t=>S.st[t.id]==='done';
const stat=t=>done(t)?'done':ed(t)<today()?'missed':'pending';
const pct=(a,b)=>b?Math.round(100*a/b):0,bar=p=>'<div class="bar"><i style="width:'+p+'%"></i></div>';
function taskList(ts){let h='';BL.forEach((b,bi)=>{const l=ts.filter(t=>t.b==bi);if(!l.length)return;h+='<div class="bh">'+b[1]+' <span>'+b[2]+'</span></div>';
 l.forEach(t=>{const s=stat(t);h+='<div class="t'+(s=='done'?' dn':'')+'"><input type="checkbox" data-a="chk" data-id="'+t.id+'"'+(s=='done'?' checked':'')+'><span class="x" contenteditable="true" data-a="ed" data-id="'+t.id+'">'+esc(tx(t))+'</span><span class="p '+s+'">'+s+'</span><input type="date" title="Move to another date" data-a="mv" data-id="'+t.id+'" value="'+ed(t)+'"></div>'})});return h}
const onDay=d=>TASKS.filter(t=>ed(t)==d);
function curWeek(){const t=today();if(t<DAYS[0].d)return 0;let w=0;DAYS.forEach(x=>{if(x.d<=t)w=x.w});return w}
function line(pts,lab){if(pts.length<1)return'<p class="mu">No data yet.</p>';const W=600,H=200,p=30,mn=400,mx=1600;const X=i=>p+(pts.length>1?i*(W-2*p)/(pts.length-1):(W-2*p)/2),Y=v=>H-p-(v-mn)*(H-2*p)/(mx-mn);
 return'<svg viewBox="0 0 '+W+' '+H+'" style="width:100%"><g stroke="#1c2b4f" font-size="10" fill="#8b9abb">'+[400,800,1200,1600].map(v=>'<line x1="'+p+'" x2="'+(W-p)+'" y1="'+Y(v)+'" y2="'+Y(v)+'"/><text x="0" y="'+(Y(v)+3)+'" stroke="none">'+v+'</text>').join('')+'</g><polyline fill="none" stroke="#fff" stroke-width="2.5" points="'+pts.map((q,i)=>X(i)+','+Y(q.v)).join(' ')+'"/>'+pts.map((q,i)=>'<circle cx="'+X(i)+'" cy="'+Y(q.v)+'" r="4" fill="#fff"/><text x="'+X(i)+'" y="'+(Y(q.v)-8)+'" font-size="10" fill="#e8eefb" text-anchor="middle">'+q.v+'</text><text x="'+X(i)+'" y="'+(H-8)+'" font-size="9" fill="#8b9abb" text-anchor="middle">'+q.l+'</text>').join('')+'</svg>'}
const V={};
V.dashboard=()=>{const d0=pd(S.exam),days=Math.ceil((d0-pd(today()))/864e5),cw=curWeek(),wt=TASKS.filter(t=>t.w==cw),all=TASKS.filter(t=>!done(t)).length,td=onDay(today());
 const sp=SUBJ.map((n,i)=>{const l=TASKS.filter(t=>t.b==i);return[n,pct(l.filter(done).length,l.length)]});
 let nx='';if(!td.length){const n=TASKS.filter(t=>ed(t)>today()).sort((a,b)=>ed(a)<ed(b)?-1:1)[0];nx=pd(today()).getDay()==0?'<p class="mu">Sunday is your rest day. Recharge!</p>':'<p class="mu">No tasks scheduled today.</p>';if(n)nx+='<h3>Next up: '+fd(ed(n))+'</h3>'+taskList(onDay(ed(n)))}
 return'<h2>Dashboard</h2><div class="g"><div class="c"><h3>SAT countdown</h3><div class="big">'+(days>=0?days+' days':'Exam day passed')+'</div><div class="mu">'+fd(S.exam,{weekday:'long',month:'long',day:'numeric',year:'numeric'})+'</div></div>'+
 '<div class="c"><h3>Score goal</h3><div class="big">'+esc(S.cur)+' → '+esc(S.tgt)+'</div><div class="mu">Current (approx.) → target</div></div>'+
 '<div class="c"><h3>Week '+(cw+1)+' completion</h3><div class="big">'+pct(wt.filter(done).length,wt.length)+'%</div>'+bar(pct(wt.filter(done).length,wt.length))+'</div>'+
 '<div class="c"><h3>Remaining tasks</h3><div class="big">'+all+'</div><div class="mu">'+td.filter(t=>!done(t)).length+' left today · '+pct(TASKS.length-all,TASKS.length)+'% of plan done</div></div></div>'+
 '<div class="c"><h3>Progress by subject (tasks completed)</h3>'+sp.map(s=>'<div style="margin:10px 0"><div style="display:flex;justify-content:space-between"><span>'+s[0]+'</span><span>'+s[1]+'%</span></div>'+bar(s[1])+'</div>').join('')+'</div>'+
 '<div class="c"><h3>Today · '+fd(today())+'</h3>'+(td.length?taskList(td):'')+nx+'</div>'};
V.calendar=()=>{let h='<h2>Study Calendar</h2><div class="c"><p class="mu">Click a date. Weeks run Mon–Sat; Sunday is rest. Dashed green = all done, red = has missed tasks.</p>';
 for(let w=0;w<13;w++){const wt=TASKS.filter(t=>t.w==w);h+='<div class="wk"><b>Week '+(w+1)+'</b>';
 DAYS.filter(x=>x.w==w).forEach(x=>{const l=onDay(x.d),m=l.some(t=>stat(t)=='missed'),ok=l.length&&l.every(done);h+='<button class="d'+(ok?' ok':'')+(m?' ms':'')+(x.d==today()?' tod':'')+(x.d==sel?' sel':'')+'" data-a="sel" data-d="'+x.d+'">'+fd(x.d,{weekday:'short',day:'numeric',month:'short'})+'<br><span class="mu">'+l.filter(done).length+'/'+l.length+'</span></button>'});
 h+='<span class="mu">'+pct(wt.filter(done).length,wt.length)+'%</span></div>'}
 h+='</div><div class="c"><h3>'+fd(sel,{weekday:'long',month:'long',day:'numeric',year:'numeric'})+'</h3>'+(onDay(sel).length?taskList(onDay(sel)):'<p class="mu">'+(pd(sel).getDay()==0?'Rest day.':'No tasks on this date.')+'</p>')+'</div>';return h};
function tracker(key,title,groups,note){let all=[],h='<h2>'+title+'</h2>'+(note?'<div class="c"><p class="mu" style="margin:0">'+note+'</p></div>':'');
 groups.forEach(g=>g[1].forEach(n=>all.push(S.trk[n]||{s:0,c:0,t:0})));const ov=Math.round(all.reduce((a,x)=>a+x.s*33.3,0)/all.length);
 h+='<div class="c"><h3>Overall progress: '+Math.min(ov,100)+'%</h3>'+bar(Math.min(ov,100))+'</div>';
 groups.forEach(g=>{h+='<div class="c">'+(g[0]?'<h3>'+g[0]+'</h3>':'')+'<div class="row mu"><span>Topic</span><span>Status</span><span>Correct</span><span>Attempted</span><span>Acc.</span><span>Progress</span></div>';
 g[1].forEach(n=>{const x=S.trk[n]||{s:0,c:0,t:0};h+='<div class="row"><span>'+esc(n)+'</span><select data-a="trk" data-k="'+esc(n)+'" data-f="s">'+ST.map((s,i)=>'<option value="'+i+'"'+(x.s==i?' selected':'')+'>'+s+'</option>').join('')+'</select><input type="number" min="0" data-a="trk" data-k="'+esc(n)+'" data-f="c" value="'+x.c+'"><input type="number" min="0" data-a="trk" data-k="'+esc(n)+'" data-f="t" value="'+x.t+'"><span>'+(x.t?pct(x.c,x.t)+'%':'–')+'</span>'+bar(Math.round(x.s*100/3))+'</div>'});h+='</div>'});return h}
V.math=()=>tracker('m','Math Tracker',MATH);
V.rw=()=>tracker('r','Reading and Writing Tracker',RW);
V.sci=()=>tracker('s','Science Skills Tracker',SC,'<b>Note:</b> these are integrated SAT skills (graphs, data, evidence) that appear inside Math and Reading &amp; Writing questions. The SAT has no separate Science section.');
V.mist=()=>'<h2>Mistake Notebook</h2><div class="c"><div class="f"><input id="m1" placeholder="Question or topic"><select id="m2"><option>Math</option><option>Reading and Writing</option><option>Science skills</option></select><input id="m3" placeholder="What I answered"><input id="m4" placeholder="Correct answer"><input id="m7" type="date" value="'+today()+'"></div><textarea id="m5" placeholder="Why I got it wrong"></textarea><textarea id="m6" placeholder="What I learned"></textarea><p><button class="b" data-a="addm">Add mistake</button></p></div>'+
 (S.mist.length?S.mist.map((m,i)=>'<div class="c"><div class="t" style="border:0"><input type="checkbox" data-a="mrev" data-i="'+i+'"'+(m.rv?' checked':'')+'><b class="x">'+esc(m.q)+'</b><span class="p">'+esc(m.sub)+'</span><span class="mu">'+esc(m.dt)+'</span><button class="b s" data-a="delm" data-i="'+i+'">Delete</button></div><div class="mu">Answered: <span style="color:var(--tx)">'+esc(m.a)+'</span> · Correct: <span style="color:var(--tx)">'+esc(m.c)+'</span></div><div>Why: '+esc(m.w)+'</div><div>Learned: '+esc(m.l)+'</div><div class="mu">'+(m.rv?'Reviewed ✓':'Not reviewed yet')+'</div></div>').join(''):'<p class="mu">No mistakes recorded yet.</p>');
V.tests=()=>{const t=[...S.tests].sort((a,b)=>a.d<b.d?-1:1);
 return'<h2>Practice Tests</h2><div class="c"><div class="f"><input id="t1" type="date" value="'+today()+'"><input id="t2" type="number" placeholder="Total (400–1600)"><input id="t3" type="number" placeholder="Math (200–800)"><input id="t4" type="number" placeholder="Reading and Writing"><input id="t5" placeholder="Weakest topics"></div><button class="b" data-a="addt">Add test</button></div><div class="c"><h3>Score history</h3>'+line(t.map(x=>({v:x.tot,l:fd(x.d,{month:'short',day:'numeric'})})))+'</div>'+
 (t.length?'<div class="c">'+t.map((x,i)=>'<div class="t"><b>'+fd(x.d)+'</b><span>Total '+x.tot+'</span><span class="mu">M '+esc(x.m||'–')+' · RW '+esc(x.r||'–')+'</span><span class="p">'+(i?((x.tot-t[i-1].tot>=0?'+':'')+(x.tot-t[i-1].tot)):'first test')+'</span><span class="x mu">Weak: '+esc(x.wk||'–')+'</span><button class="b s" data-a="delt" data-i="'+S.tests.indexOf(x)+'">Delete</button></div>').join('')+'</div>':'')};
V.res=()=>'<h2>Videos and Resources</h2><div class="c"><div class="f"><input id="r1" placeholder="Topic"><select id="r2"><option>Video</option><option>Khan Academy</option><option>Practice</option><option>Other</option></select><input id="r3" placeholder="https:// link"></div><textarea id="r4" placeholder="Notes"></textarea><p><button class="b" data-a="addr">Add resource</button></p></div>'+
 (S.res.length?S.res.map((r,i)=>'<div class="c"><div class="t" style="border:0"><b class="x">'+esc(r.t)+'</b><span class="p">'+esc(r.k)+'</span><button class="b s" data-a="delr" data-i="'+i+'">Delete</button></div>'+(/^https:\/\//.test(r.u)?'<a style="color:var(--ac);word-break:break-all" target="_blank" rel="noopener" href="'+esc(r.u)+'">'+esc(r.u)+'</a>':'<span class="mu">'+esc(r.u)+'</span>')+'<div>'+esc(r.n)+'</div></div>').join(''):'<p class="mu">No resources saved yet. Try Khan Academy, Bluebook or Desmos links.</p>');
const TD=[3600,3000,1500,900],TN=['Math · 60 min','English · 50 min','Science · 25 min','Mistake review · 15 min'];let T={b:0,l:3600,run:0,iv:null};
const mmss=s=>pad(Math.floor(s/60))+':'+pad(s%60);
V.timer=()=>'<h2>Study Timer</h2><div class="c"><div class="bt">'+TN.map((n,i)=>'<button class="b'+(T.b==i?'':' s')+'" data-a="blk" data-i="'+i+'">'+n+'</button>').join('')+'</div><div class="tm" id="tm">'+mmss(T.l)+'</div><div class="bt"><button class="b" data-a="tgo">'+(T.run?'Pause':'Start')+'</button><button class="b s" data-a="trs">Reset</button></div></div>';
V.settings=()=>'<h2>Settings</h2><div class="c"><h3>Exam and scores</h3><div class="f"><label class="mu">SAT exam date<br><input type="date" data-a="set" data-f="exam" value="'+S.exam+'"></label><label class="mu">Current score<br><input type="number" data-a="set" data-f="cur" value="'+esc(S.cur)+'"></label><label class="mu">Target score<br><input data-a="set" data-f="tgt" value="'+esc(S.tgt)+'"></label></div><p class="mu">Default exam date is March 13, 2027 — confirm on the College Board site and edit if needed.</p></div><div class="c"><h3>Reset</h3>'+(rs?'<p>Erase all progress, edits, notes and scores?</p><button class="b d" data-a="rs2">Yes, erase everything</button> <button class="b s" data-a="rs0">Cancel</button>':'<button class="b d" data-a="rs1">Reset all data</button>')+'</div>';
const NAV=[['dashboard','Dashboard'],['ai','✦ Claude Tutor'],['calendar','Calendar'],['math','Math'],['rw','Reading &amp; Writing'],['sci','Science Skills'],['mist','Mistakes'],['tests','Practice Tests'],['res','Resources'],['timer','Timer'],['settings','Settings']];
function render(){$('#nav').innerHTML='<h1>SAT COMMAND CENTER</h1>'+NAV.map(n=>'<button data-a="nav" data-v="'+n[0]+'" class="'+(n[0]==view?'on':'')+'">'+n[1]+'</button>').join('');$('#main').innerHTML=V[view]()}
const val=id=>$('#'+id).value.trim();
const QP=['Explain today’s Math topic simply','Quiz me on my weakest topic','Give me a study tip for Reading and Writing','Help me understand a mistake'];let chat=[],busy=0;
V.ai=()=>'<h2>Claude AI Tutor</h2><div class="c"><p class="mu" style="margin:0">Ask Claude to explain a topic, quiz you, or walk through a mistake. It can see today’s tasks, your tracker progress, recent mistakes and test scores.</p><p><a class="b" style="display:inline-block;text-decoration:none" href="https://claude.ai/login" target="_blank" rel="noopener">Sign in to Claude ↗</a></p><p class="mu">This opens Claude’s official sign-in page. It does not sign this dashboard in or share your Claude session with this website.</p><div class="bt" style="justify-content:flex-start;margin-top:10px">'+QP.map((q,i)=>'<button class="b s" data-a="qp" data-i="'+i+'">'+q+'</button>').join('')+'</div></div><div class="c" id="chat">'+(chat.length?chat.map(m=>'<div class="msg '+m.r+'"><b>'+(m.r=='u'?'You':'Claude')+'</b><div class="mt">'+esc(m.t)+'</div></div>').join(''):'<p class="mu">No messages yet. Pick a prompt above or type your own question.</p>')+'</div><div class="c"><textarea id="aq" placeholder="Ask anything about SAT Math, Reading and Writing, or data skills…"></textarea><p><button class="b" data-a="ask">Send</button> <button class="b s" data-a="aclr">Clear chat</button></p></div>'
function ctx(){const td=onDay(today()).filter(t=>!done(t)).slice(0,6).map(tx).join(' | '),tr=Object.keys(S.trk).filter(k=>S.trk[k].s||S.trk[k].t).map(k=>{const x=S.trk[k];return k+': '+ST[x.s]+(x.t?', '+pct(x.c,x.t)+'% accuracy':'')}).join('; '),ms=S.mist.slice(0,4).map(m=>m.q+' (why wrong: '+m.w+')').join('; '),ts=S.tests.map(t=>t.d+' scored '+t.tot).join(', ');
 return 'Days until exam: '+Math.ceil((pd(S.exam)-pd(today()))/864e5)+'\nCurrent week focus: '+W[Math.min(curWeek(),12)].join(' / ')+'\nOpen tasks today: '+(td||'none')+'\nTopic progress: '+(tr||'none yet')+'\nRecent mistakes: '+(ms||'none')+'\nPractice tests: '+(ts||'none')}
async function ask(q){if(busy||!q)return;busy=1;const m={r:'a',t:'Thinking…'};const hist=chat.slice(-8).map(x=>(x.r=='u'?'Student: ':'Tutor: ')+x.t).join('\n');chat.push({r:'u',t:q},m);render();
 try{const response=await fetch('/api/claude',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({question:q,context:ctx(),history:hist})});const data=await response.json();if(!response.ok)throw new Error(data.error||'Request failed');m.t=data.answer||'Claude returned an empty answer.'}catch(e){m.t=e.message==='Failed to fetch'?'Could not reach the server. Start the Node.js server and open http://localhost:3000.':(e.message||'Claude could not answer. Please try again.')}
 busy=0;if(view=='ai'){render();window.scrollTo(0,document.body.scrollHeight)}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a,i=+b.dataset.i;
 if(a=='nav'){view=b.dataset.v;location.hash=view;render()}
 else if(a=='sel'){sel=b.dataset.d;render()}
 else if(a=='addm'){if(!val('m1'))return;S.mist.unshift({q:val('m1'),sub:$('#m2').value,a:val('m3'),c:val('m4'),w:val('m5'),l:val('m6'),dt:val('m7'),rv:0});save();render()}
 else if(a=='delm'){S.mist.splice(i,1);save();render()}
 else if(a=='addt'){const t=+val('t2');if(!t||t<400||t>1600)return;S.tests.push({d:val('t1'),tot:t,m:val('t3'),r:val('t4'),wk:val('t5')});save();render()}
 else if(a=='delt'){S.tests.splice(i,1);save();render()}
 else if(a=='addr'){if(!val('r1'))return;S.res.unshift({t:val('r1'),k:$('#r2').value,u:val('r3'),n:val('r4')});save();render()}
 else if(a=='delr'){S.res.splice(i,1);save();render()}
 else if(a=='blk'){clearInterval(T.iv);T={b:i,l:TD[i],run:0,iv:null};render()}
 else if(a=='tgo'){if(T.run){clearInterval(T.iv);T.run=0}else{T.run=1;T.iv=setInterval(()=>{T.l--;const el=$('#tm');if(el)el.textContent=mmss(Math.max(T.l,0));if(T.l<=0){clearInterval(T.iv);T.run=0;if(el)el.textContent='Done! ✓';render()}},1000)}render()}
 else if(a=='trs'){clearInterval(T.iv);T.l=TD[T.b];T.run=0;render()}
 else if(a=='ask'){ask(val('aq'))}
 else if(a=='qp'){ask(QP[i])}
 else if(a=='aclr'){if(!busy){chat=[];render()}}
 else if(a=='rs1'||a=='rs0'){rs=a=='rs1'?1:0;render()}
 else if(a=='rs2'){S=def();rs=0;save();if(ref)ref.set({json:JSON.stringify(S)}).catch(()=>{});render()}});
document.addEventListener('change',e=>{const t=e.target,a=t.dataset.a;if(!a)return;
 if(a=='chk'){if(t.checked)S.st[t.dataset.id]='done';else delete S.st[t.dataset.id]}
 else if(a=='mv'){const tk=TASKS.find(x=>x.id==t.dataset.id);if(!t.value||t.value==tk.d)delete S.mv[tk.id];else S.mv[tk.id]=t.value}
 else if(a=='trk'){const k=t.dataset.k,x=S.trk[k]=S.trk[k]||{s:0,c:0,t:0};x[t.dataset.f]=Math.max(0,+t.value||0);if(x.c>x.t&&t.dataset.f!='s')x.t=x.c}
 else if(a=='mrev')S.mist[+t.dataset.i].rv=t.checked?1:0;
 else if(a=='set')S[t.dataset.f]=t.dataset.f=='cur'?(+t.value||0):t.value;
 else return;save();render()});
document.addEventListener('focusout',e=>{const t=e.target;if(t.dataset&&t.dataset.a=='ed'){const v=t.textContent.trim(),tk=TASKS.find(x=>x.id==t.dataset.id);if(v&&v!=tk.t)S.ed[tk.id]=v;else delete S.ed[tk.id];save()}});
document.addEventListener('keydown',e=>{if(e.target.dataset&&e.target.dataset.a=='ed'&&e.key=='Enter'){e.preventDefault();e.target.blur()}});
const h0=location.hash.slice(1);if(V[h0])view=h0;
render();

new Chart(document.getElementById("performanceChart"), {
  type: "bar",
  data: {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [{
      label: "Completed Tasks",
      data: [5, 8, 6, 9, 7, 10, 8],
      backgroundColor: [
        "#3478f6",
        "#6558e8",
        "#20b9d5",
        "#16b982",
        "#f5a623",
        "#ec6cae",
        "#8b7cf6"
      ],
      borderRadius: 8
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false
  }
});

new Chart(document.getElementById("taskChart"), {
  type: "doughnut",
  data: {
    labels: ["Completed", "Pending", "Missed"],
    datasets: [{
      data: [65, 25, 10],
      backgroundColor: [
        "#16b982",
        "#3478f6",
        "#f05b72"
      ],
      borderWidth: 0
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false
  }
});
