// Course engine: modules (modules.js) rendered in the spec's 20-element lesson structure.
// State lives in s.ac with stable string keys; validated like s.kb so imports cannot smuggle unknown keys.
let acModule='',acLesson='',acSim=-1,acQuiz={},acReview=false,acRevealed=false
const AC_KEY=/^[a-z0-9-]{1,48}(#[0-9]{1,2})?$/
var acMods={};
function homeView(){let st=acState(),all=acLessons(),nx=all.find(({l})=>!st.done[l.k])||all[0],due=acDue().length,done=Object.keys(st.done).length,x=ax(nx.l)
 return '<section>'+art()+'<div><small class=gold>'+t('KÖVETKEZŐ LECKE · ','NEXT LESSON · ')+ax(nx.m).t+'</small><h1>'+x.t+'</h1><p>'+x.intro.split('. ')[0].replace(/\.$/,'')+'.</p>'+btn(t('Lecke indítása →','Start lesson →'),"openLesson('"+nx.l.k+"')",'cta')+'</div></section><div class=row><b>'+done+'/'+all.length+' '+t('lecke teljesítve','lessons completed')+'</b><span style="flex:1"></span>'+btn(t('Napi ismétlés','Daily review')+' · '+due,'acReview=true;acRevealed=false;go(17)',due?'cta':'')+'</div><progress max='+all.length+' value='+done+'></progress><details class=more><summary>'+t('Felfedezés','Explore')+'</summary>'+shortcuts()+btn(t('Mélyolvasás · 8 részletes fejezet →','Deep reading · 8 summaries →'),'openBook(-1)','wide bookshelf')+btn(t('Kurzusok · ','Courses · ')+all.length+t(' teljes lecke →',' full lessons →'),"acLesson='';acReview=false;go(17)",'wide bookshelf')+btn(t('Torzítás-atlasz · ','Bias atlas · ')+biases.length+t(' jelenség →',' phenomena →'),"kbOpen='';kbReview=false;go(15)",'wide bookshelf')+cards()+'</details>'}
function acLessons(){return modules.flatMap(m=>m.lessons.map(l=>({m,l})))}
function acFind(k){return acLessons().find(x=>x.l.k===k)}
function ax(o){return s.en?o.en:o.hu}
function acState(){if(!s.ac||!validAc(s.ac))s.ac={done:{},quiz:{},cards:{},notes:{}};return s.ac}
function validAc(x){if(x===undefined)return true;if(!x||x.constructor!==Object)return false
 const lessons=new Set(acLessons().map(o=>o.l.k)),obj=o=>o&&o.constructor===Object,ts=v=>Number.isSafeInteger(v)&&v>0&&v<8640000000000000
 const cardOk=k=>{let [l,i]=k.split('#'),f=acFind(l);return f&&i!==undefined&&+i<f.l.hu.cards.length}
 const quizOk=k=>{let [l,i]=k.split('#');return lessons.has(l)&&i!==undefined&&+i<3}
 if(!['done','quiz','cards','notes'].every(k=>obj(x[k])))return false
 return Object.entries(x.done).every(([k,v])=>lessons.has(k)&&ts(v))&&Object.entries(x.quiz).every(([k,v])=>AC_KEY.test(k)&&quizOk(k)&&v===1)
  &&Object.entries(x.notes).every(([k,v])=>lessons.has(k)&&typeof v=='string'&&v.length<=8000)
  &&Object.entries(x.cards).every(([k,v])=>AC_KEY.test(k)&&cardOk(k)&&Array.isArray(v)&&v.length===3&&ts(v[0])&&Number.isFinite(v[1])&&v[1]>=0&&v[1]<=3650&&Number.isFinite(v[2])&&v[2]>=1.3&&v[2]<=3)}
{const prev=valid;valid=function(x){return prev(x)&&validAc(x.ac)}}
function acXP(){return s.ac&&validAc(s.ac)?Object.keys(s.ac.done).length*40:0}
function acDue(){let c=acState().cards,now=Date.now();return Object.keys(c).filter(k=>c[k][0]<=now)}
function acSchedule(key,g){let c=acState().cards,[,iv,ease]=c[key]||[0,0,2.5]
 if(g===0){iv=1;ease=Math.max(1.3,ease-.2)}else if(g===1){iv=Math.max(1,Math.round(iv*1.2));ease=Math.max(1.3,ease-.15)}else{iv=iv?Math.round(iv*ease):3;ease=Math.min(3,ease+.05)}
 c[key]=[Date.now()+Math.min(iv,3650)*day,Math.min(iv,3650),Math.round(ease*100)/100];save()}
function openLesson(k){acLesson=k;acSim=-1;acQuiz={};acReview=false;go(17)}
function coursesView(){
 if(acReview)return acReviewView()
 if(acLesson&&acFind(acLesson))return lessonView(acFind(acLesson))
 let st=acState(),due=acDue().length
 let h='<p>'+t('Teljes leckék a 20 elemes szerkezetben: célok, elmélet, mechanizmus, bizonyíték és korlátok, ábra, példák, esettanulmány, döntési szimuláció, tévhitek, etika, feladat, kvíz, kártyák és források. Minden technikánál jelöljük azt is, mennyire igazolt a hatása.','Full lessons in the 20-element structure: goals, theory, mechanism, evidence and limits, a visual, examples, a case study, a decision simulation, myths, ethics, a task, a quiz, cards and sources. For each technique we also state how well its effect is supported.')+'</p>'
 h+='<div class=row><b>'+Object.keys(st.done).length+'/'+acLessons().length+' '+t('lecke teljesítve','lessons completed')+'</b><span style="flex:1"></span>'+btn(t('Ismétlés','Review')+' · '+due,'acReview=true;acRevealed=false;go(17)',due?'cta':'')+'</div>'
 let nm=(acLessons().find(({l})=>!st.done[l.k])||{m:modules[0]}).m.k
 return h+modules.map(m=>{let d=m.lessons.filter(l=>st.done[l.k]).length,op=acMods[m.k]??(m.k===nm);return '<details class=module'+(op?' open':'')+' ontoggle="acMods[\''+m.k+'\']=this.open"><summary><small>'+t('MODUL','MODULE')+' · '+d+'/'+m.lessons.length+'</small><h2>'+ax(m).t+'</h2><progress max='+m.lessons.length+' value='+d+'></progress></summary><p>'+ax(m).d+'</p><div class="grid kb">'+m.lessons.map((l,i)=>btn('<small><span class="lvl lvl'+l.l+'">'+l.l+'</span> '+String(i+1).padStart(2,'0')+(st.done[l.k]?' ✓':'')+'</small><b>'+ax(l).t+'</b><p>'+ax(l).intro.split('. ')[0].replace(/\.$/,'')+'.</p>',"openLesson('"+l.k+"')",'tile')).join('')+'</div></details>'}).join('')}
function lessonView({m,l}){let x=ax(l),st=acState(),idx=m.lessons.indexOf(l),sec=[]
 const S=(id,hu,en,body)=>sec.push([id,t(hu,en),body])
 S('celok','Tanulási célok','Learning goals','<ul>'+x.goals.map(g=>'<li>'+g+'</li>').join('')+'</ul>')
 S('bevezetes','Bevezetés','Introduction','<p class=lead>'+x.intro+'</p>')
 S('elmelet','Elméleti háttér','Theory','<p>'+x.theory+'</p>')
 S('mechanizmus','Pszichológiai mechanizmus','Mechanism','<p>'+x.mech+'</p>')
 S('bizonyitek','Tudományos bizonyíték','Evidence','<p class=lvlline><span class="lvl lvl'+l.l+'">'+l.l+'</span> '+lvlText(l.l).slice(4)+'</p><p>'+x.ev+'</p>')
 S('korlatok','Kutatási korlátok','Limitations','<p>'+x.lim+'</p>')
 S('abra','Ábra','Visual',lessonFigure(l))
 S('hetkoznapi','Hétköznapi példa','Everyday example','<p>'+x.ex+'</p>')
 S('munkahelyi','Munkahelyi példa','Workplace example','<p>'+x.work+'</p>')
 if(x.sales)S('ertekesites','Értékesítési alkalmazás','Sales application','<p>'+x.sales+'</p>')
 S('eset','Esettanulmány','Case study','<h3>'+x.case.t+'</h3><p>'+x.case.x+'</p>')
 S('szimulacio','Döntési szimuláció','Decision simulation','<p><b>'+x.sim.q+'</b></p>'+(acSim<0?x.sim.o.map((o,i)=>btn(o.t,'acSim='+i+';go(17);document.getElementById(\'szimulacio\').scrollIntoView()','wide')).join(''):'<p class=mine>'+x.sim.o[acSim].t+'</p><p><b class=gold>'+(x.sim.o[acSim].ok?t('Következmény: jó irány','Outcome: good direction'):t('Következmény','Outcome'))+'</b></p><p>'+x.sim.o[acSim].r+'</p>'+btn(t('Másik döntés kipróbálása','Try another choice'),'acSim=-1;go(17);document.getElementById(\'szimulacio\').scrollIntoView()')))
 S('tevhitek','Gyakori tévhitek','Common myths','<ul>'+x.myths.map(v=>'<li>'+v+'</li>').join('')+'</ul>')
 S('etika','Etikai szempontok','Ethics','<p>'+x.ethics+'</p>')
 S('feladat','Gyakorlati feladat','Practice task','<p>'+x.task+'</p><textarea id=acnote maxlength=8000 aria-label="'+t('Jegyzet','Notes')+'" oninput="acState().notes[\''+l.k+'\']=this.value;save()" placeholder="'+t('Saját megoldás…','Your answer…')+'"></textarea>')
 S('kviz','Tudásellenőrzés','Knowledge check',x.quiz.map((q,i)=>{let a=acQuiz[i],order=[0,1,2].map(j=>(j+i+l.k.length)%3);return '<div class=quizq><p><b>'+(i+1)+'. '+q.q+'</b>'+(st.quiz[l.k+'#'+i]?' ✓':'')+'</p>'+(a===undefined?order.map(j=>btn(q.a[j],'acAnswer('+i+','+j+')','wide')).join(''):'<p class=mine>'+q.a[a]+'</p><b class=gold>'+(a===0?t('Helyes','Correct'):t('Nem ez a legjobb válasz','Not the best answer'))+'</b><p>'+q.w+'</p>'+(a===0?'':btn(t('Újra','Retry'),'delete acQuiz['+i+'];go(17);document.getElementById(\'kviz\').scrollIntoView()')))+'</div>'}).join(''))
 S('kapcsolodo','Kapcsolódó fogalmak','Related concepts','<div class=row>'+l.rel.map(k=>biasByKey(k)).filter(Boolean).map(b=>btn(bi(b).n,"openBias('"+b.k+"')")).join('')+'</div>')
 S('forrasok','Tudományos források','Sources','<ul class=src>'+l.s.map(([c,u])=>'<li><a target="_blank" rel="noopener noreferrer" href="'+u+'">'+c+' ↗</a></li>').join('')+'</ul>')
 S('kartyak','Ismétlőkártyák','Review cards','<div class=grid>'+x.cards.map(c=>'<details class=flash><summary>'+c.f+'</summary><p>'+c.b+'</p></details>').join('')+'</div><p><small>'+(st.done[l.k]?t('A kártyák bekerültek az ismétlésbe.','Cards are in your review queue.'):t('A kártyák a kvíz teljesítése után kerülnek az ismétlésbe.','Cards enter review after you complete the quiz.'))+'</small></p>')
 let next=m.lessons[idx+1],prev=m.lessons[idx-1],B={};sec.forEach(([id,n,b])=>B[id]=[n,b])
 const P=(id,cls)=>'<div class="part '+cls+'" id='+id+'><h3>'+B[id][0]+'</h3>'+B[id][1]+'</div>'
 const D=(id,title,ids,extra)=>'<details class=fold id='+id+'><summary>'+title+(extra||'')+'</summary>'+ids.map(i=>'<div class=sub id='+i+'><h4>'+B[i][0]+'</h4>'+B[i][1]+'</div>').join('')+'</details>'
 let method='<div class="part method" id=modszer><small>'+t('MÓDSZER · mit csinálnak az elemzők, kérdezők','METHOD · what analysts and interviewers do')+'</small><h3>'+t('A technika lényege','The technique at its core')+'</h3><p>'+x.theory+'</p>'+(x.steps?'<ol class=steps>'+x.steps.map(q=>'<li>'+q+'</li>').join('')+'</ol>':'')+'<p class=mech><b>'+t('Miért működik: ','Why it works: ')+'</b>'+x.mech+'</p><p class=lvlrow><span class="lvl lvl'+l.l+'">'+l.l+'</span> '+lvlText(l.l).slice(4)+'</p></div>'
 let use='<div class="part usenow" id=hasznald><small>'+t('HASZNÁLD MOST','USE IT NOW')+'</small><p>'+x.work+'</p>'+(x.sales?'<p>'+x.sales+'</p>':'')+'</div>'
 let body='<div class="part hero" id=bevezetes><p class=lead>'+x.intro+'</p></div>'+method+B.abra[1].replace(/^/,'<div class="part figwrap" id=abra>')+'</div>'+use+P('szimulacio','prime')+P('kviz','prime')+P('feladat','prime')
  +'<div class=folds>'+D('f1',t('Bizonyíték és korlátok','Evidence and limits'),['bizonyitek','korlatok'],' <span class="lvl lvl'+l.l+'">'+l.l+'</span>')+D('f2',t('Példák és esettanulmány','Examples and case study'),['hetkoznapi','eset'])+D('f3',t('Tévhitek és etika','Myths and ethics'),['tevhitek','etika'])+D('f4',t('Célok, források, kártyák','Goals, sources, cards'),['celok','kapcsolodo','forrasok','kartyak'])+'</div>'
 return btn('← '+ax(m).t,"acLesson='';go(17)")+'<article class=lesson><small>'+ax(m).t+' / '+String(idx+1).padStart(2,'0')+(st.done[l.k]?' · ✓ '+new Date(st.done[l.k]).toLocaleDateString():'')+'</small><h2>'+x.t+'</h2>'+body+'<div class=row>'+(prev?btn('← '+ax(prev).t,"openLesson('"+prev.k+"')"):'')+'<span style="flex:1"></span>'+(next?btn(ax(next).t+' →',"openLesson('"+next.k+"')",'cta'):'')+'</div></article>'}
function acAnswer(i,j){let l=acFind(acLesson).l,st=acState();acQuiz[i]=j;if(j===0)st.quiz[l.k+'#'+i]=1
 if([0,1,2].every(q=>st.quiz[l.k+'#'+q])&&!st.done[l.k]){st.done[l.k]=Date.now();l.hu.cards.forEach((_,c)=>{if(!st.cards[l.k+'#'+c])st.cards[l.k+'#'+c]=[Date.now()+day,1,2.5]})}
 save();go(17);let q=document.querySelectorAll('.quizq')[i];if(q)q.scrollIntoView({block:'center'})}
function acReviewView(){let due=acDue(),back=btn(t('← Kurzusok','← Courses'),"acReview=false;go(17)")
 if(!due.length)return back+'<article><h3>'+t('Nincs esedékes kártya','Nothing due')+'</h3><p>'+t('A teljesített leckék kártyái kerülnek ide.','Cards from completed lessons appear here.')+'</p></article>'
 let [lk,ci]=due[0].split('#'),f=acFind(lk),c=ax(f.l).cards[+ci]
 let h=back+'<article><small>'+t('Ismétlés','Review')+' · '+due.length+' · '+ax(f.l).t+'</small><h2>'+c.f+'</h2>'
 if(!acRevealed)return h+btn(t('Válasz','Reveal'),'acRevealed=true;go(17)','cta')+'</article>'
 return h+'<p>'+c.b+'</p><div class=row>'+t(['Nem ment','Nehéz','Könnyű'],['Missed','Hard','Easy']).map((v,g)=>btn(v,"acSchedule('"+due[0]+"',"+g+");acRevealed=false;go(17)")).join('')+'</div></article>'}
// Lesson visuals: each type draws the structure the lesson is about, with labels from the lesson data.
function lessonFigure(l){let f=l.fig,d=s.en?f.en:f.hu,W=640,svg=(h,body,label)=>'<figure class="lfig'+(W<640?' narrow':'')+'"><svg viewBox="0 0 '+W+' '+h+'" role=img aria-label="'+label+'">'+body+'</svg></figure>'
 const esc=v=>String(v).replace(/&/g,'&amp;').replace(/</g,'&lt;')
 if(f.type==='cycle'){let n=d.length,b='<defs><marker id=fa viewBox="0 0 8 8" refX=6 refY=4 markerWidth=7 markerHeight=7 orient=auto><path d="M0 0L8 4L0 8Z" class=fill-mint /></marker></defs><circle cx=320 cy=170 r=118 class=ring />'
  d.forEach((v,i)=>{let a=-Math.PI/2+i*2*Math.PI/n,x=320+150*Math.cos(a),y=170+132*Math.sin(a);b+='<g class="node n'+i+'"><rect x="'+(x-70)+'" y="'+(y-17)+'" width=140 height=34 rx=17 /><text x="'+x+'" y="'+(y+5)+'" text-anchor=middle>'+(i+1)+'. '+esc(v)+'</text></g>'})
  b+='<text x=320 y=165 text-anchor=middle class=muted>'+t('A valóságban a lépések','In reality steps')+'</text><text x=320 y=185 text-anchor=middle class=muted>'+t('átfedik egymást','overlap')+'</text>';return svg(340,b,t('Hírszerzési ciklus','Intelligence cycle'))}
 if(f.type==='checklist'){let cls={0:'ok',1:'warn',2:'bad'},b='';d.forEach(([a,st],i)=>{let y=20+i*52;b+='<rect x=10 y='+y+' width=620 height=40 rx=10 class=row-bg /><text x=26 y='+(y+25)+'>'+esc(a)+'</text><rect x=470 y='+(y+8)+' width=146 height=24 rx=12 class="pill '+cls[i]+'" /><text x=543 y='+(y+25)+' text-anchor=middle class=pilltext>'+esc(st)+'</text>'});return svg(20+d.length*52,b,t('Kulcsfeltevések besorolása','Key assumptions classified'))}
 if(f.type==='matrix'){let b='',cw=130,x0=250;d.h.forEach((h,i)=>b+='<text x='+(x0+i*cw+cw/2)+' y=24 text-anchor=middle class=strong>'+esc(h)+'</text>')
  let inc=d.h.map((_,j)=>d.e.filter(r=>/^[I]$/.test(r[1][j])).length),best=inc.indexOf(Math.min(...inc))
  b+='<rect x='+(x0+best*cw+4)+' y=34 width='+(cw-8)+' height='+(d.e.length*46+46)+' rx=10 class=best />'
  d.e.forEach(([e,cells],r)=>{let y=40+r*46;b+='<text x=8 y='+(y+27)+' class=small>'+esc(e)+'</text>';cells.forEach((c,j)=>b+='<rect x='+(x0+j*cw+20)+' y='+(y+6)+' width='+(cw-40)+' height=32 rx=8 class="cell c'+c+'" /><text x='+(x0+j*cw+cw/2)+' y='+(y+28)+' text-anchor=middle class=strong>'+c+'</text>')})
  let y=40+d.e.length*46;b+='<text x=8 y='+(y+26)+' class=small>'+t('Inkonzisztens összesen','Inconsistent total')+'</text>'+inc.map((v,j)=>'<text x='+(x0+j*cw+cw/2)+' y='+(y+26)+' text-anchor=middle class=strong>'+v+'</text>').join('')+'<text x=8 y='+(y+58)+' class=muted>'+esc(d.key)+'</text>';return svg(y+70,b,t('ACH-mátrix','ACH matrix'))}
 if(f.type==='versus'){let b='',n=d.length,cols=innerWidth<640?1:2;W=cols===1?320:640;d.forEach(([a,b1,c],i)=>{let x=10+(i%cols)*320,y=10+Math.floor(i/cols)*160;b+='<rect x='+x+' y='+y+' width=300 height=150 rx=16 class="vs v'+(i%2)+'" /><text x='+(x+20)+' y='+(y+34)+' class=strong>'+esc(a)+'</text><text x='+(x+20)+' y='+(y+62)+' class=muted>'+esc(b1)+'</text>'+wrapText(c,x+20,y+94,34)});return svg(10+Math.ceil(n/cols)*160,b,t('Összehasonlítás','Comparison'))}
 if(f.type==='timeline'){let n=d.length,st=n>1?480/(n-1):0,mx=Math.max(14,Math.min(22,Math.floor(st/7))),b='<line x1=80 y1=90 x2=560 y2=90 class=axis />',ln=1;d.forEach((v,i)=>{let x=80+i*st;b+='<circle cx='+x+' cy=90 r=9 class="dot'+(f.arc?' d'+i:'')+'" />'+wrapText(v,x,124,mx,'middle');ln=Math.max(ln,String(v).split(' ').reduce((r,w)=>{if((r[r.length-1]+' '+w).trim().length>mx)r.push(w);else r[r.length-1]=(r[r.length-1]+' '+w).trim();return r},['']).length)});if(f.arc)b+='<path d="M400 66 Q320 20 240 66" class=arc-back /><text x=320 y=32 text-anchor=middle class=muted>'+t('okok visszafelé','reasons, backwards')+'</text>';return svg(Math.max(180,124+ln*18+16),b,f.arc?t('Premortem idővonal','Premortem timeline'):t('Idővonal','Timeline'))}
 if(f.type==='scale'){let b='',X=p=>20+p*6;b+='<line x1=20 y1=60 x2=620 y2=60 class=axis />';[0,25,50,75,100].forEach(p=>b+='<text x='+X(p)+' y=84 text-anchor=middle class=muted>'+p+'%</text>');d.forEach(([n,a,z],i)=>{b+='<rect x='+X(a)+' y='+(i%2?40:28)+' width='+Math.max(4,X(z)-X(a))+' height=14 rx=4 class="band b'+i+'" />';b+='<text x=20 y='+(112+i*20)+' class=small><tspan class="sw b'+i+'">■</tspan> '+esc(n)+': '+a+'–'+z+'%</text>'});return svg(112+d.length*20,b,t('Valószínűségi skála (ICD 203)','Probability scale (ICD 203)'))}
 if(f.type==='signal'){let b='',pts=[['',d.prior],...d.steps],X=i=>60+i*170,Y=p=>200-p*1.7;b+='<line x1=50 y1=200 x2=620 y2=200 class=axis /><line x1=50 y1=30 x2=50 y2=200 class=axis />';[0,50,100].forEach(p=>b+='<text x=42 y='+(Y(p)+4)+' text-anchor=end class=muted>'+p+'%</text>');b+='<polyline points="'+pts.map((p,i)=>X(i)+','+Y(p[1])).join(' ')+'" class=line />';pts.forEach((p,i)=>{b+='<circle cx='+X(i)+' cy='+Y(p[1])+' r=7 class=dot /><text x='+X(i)+' y='+(Y(p[1])-14)+' text-anchor=middle class=strong>'+p[1]+'%</text>'+(i?wrapText(p[0],X(i),222,22,'middle'):'<text x='+X(0)+' y=222 text-anchor=middle class=small>'+t('Előzetes','Prior')+'</text>')});b+='<text x=60 y=18 class=muted>'+esc(d.label)+'</text>';return svg(270,b,esc(d.label))}
 return ''}
function wrapText(str,x,y,max,anchor){let words=String(str).split(' '),lines=[''];words.forEach(w=>{if((lines[lines.length-1]+' '+w).trim().length>max)lines.push(w);else lines[lines.length-1]=(lines[lines.length-1]+' '+w).trim()});return lines.map((ln,i)=>'<text x='+x+' y='+(y+i*18)+(anchor?' text-anchor='+anchor:'')+' class=small>'+ln.replace(/&/g,'&amp;').replace(/</g,'&lt;')+'</text>').join('')}
