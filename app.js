const original='<!doctype html>'+document.documentElement.outerHTML;
function offline(){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([original],{type:'text/html;charset=utf-8'}));a.download='MENTIS.html';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}
const $=q=>document.querySelector(q),M=$('main'),day=86400000,empty=()=>({version:1,notes:{},done:{},due:{},en:false,light:false,still:false})
function valid(x){return x?.version===1&&(!x.theme||['Intelligence','Classified','Neural','Academy'].includes(x.theme))&&['en','light','still'].every(k=>typeof x[k]=='boolean')&&['notes','done','due'].every(k=>x[k]?.constructor===Object&&Object.entries(x[k]).every(([i,v])=>/^(0|[1-9][0-9]*)$/.test(i)&&Number(i)<data.length/2&&(k=='notes'?typeof v=='string'&&v.length<=8000:Number.isSafeInteger(v)&&v>0&&v<8640000000000000)))}
let s=empty(),page=0,id=0,L,step=0,choice=-1,flip=false
try{let x=JSON.parse(localStorage.mentis1);if(valid(x))s=x}catch{}
const t=(a,b)=>s.en?b:a,save=()=>{try{localStorage.mentis1=JSON.stringify(s)}catch{$('output').textContent=t('Mentés sikertelen, exportálj!','Storage unavailable, export now!')}}
function btn(label,fn,c=''){return '<button class="'+c+'" onclick="'+fn+'">'+label+'</button>'}
function start(i,n=0){id=i;step=n;choice=-1;flip=Math.random()<.5;go(7)}
function source(i){return '<a target="_blank" rel="noopener noreferrer" href="'+urls[i]+'">'+authors[i]+' ↗</a> · '+({P:t('Szakmai útmutató','Practice guide'),B:t('B · empirikus háttér','B · empirical support'),A:t('A · metaanalízis','A · meta-analysis')})[L[i][14]]}
function cards(q='',n=0){if(!L.some(r=>fold(r.join(' ')+' '+casesByLanguage[data.indexOf(r)].join(' ')).includes(fold(q))))return t('Nincs találat','No results');return '<div class=grid>'+L.map((r,i)=>fold(r.join(' ')+' '+casesByLanguage[data.indexOf(r)].join(' ')).includes(fold(q))?btn('<small>'+String(i+1).padStart(2,'0')+' / '+r[0]+' '+(s.done[i]?'✓':'')+'</small><b>'+r[1]+'</b>','start('+i+','+n+')','tile'):'').join('')+'</div>'}
function art(){let a='';for(let i=0;i<38;i++)a+='<ellipse cx="200" cy="170" rx="'+(96+22*Math.sin(i/6))+'" ry="139" transform="rotate('+i*4.74+' 200 170)" stroke="'+(i%8?'#62daca':'#ffce87')+'" opacity=".45"/>';return '<svg viewBox="0 0 400 340" fill="none" aria-hidden="true">'+a+'<path d="M37 170H363 M200 8V332" stroke="#77dac8" stroke-dasharray="2 6"/><circle cx="200" cy="170" r="8" fill="#ffcc81"/></svg>'}
function go(p){page=p;save();document.documentElement.dataset.theme=s.theme||'Intelligence';document.body.className=(s.light?'light ':'')+(s.still?'still':'');document.documentElement.lang=t('hu','en');$('#lang').textContent=t('EN','HU');L=data.filter((_,i)=>i%2==+s.en)
let keys=Object.keys(s.done),k=keys.length,next=L.findIndex((_,i)=>!s.done[i]),daily=Math.floor((Date.now()-new Date().getTimezoneOffset()*60000)/day)%L.length;if(next<0)next=daily
$('#xp').textContent=k*50+' XP'
let nav=t(['Kezdőlap','Akadémia','Esetek','Kártyák','Napló','Források','Beállítások'],['Home','Academy','Cases','Cards','Journal','Sources','Settings'])
nav.push('',...t(['Emberismeret','Szimulátor','Labor','Élethelyzetek','Vizsga','Tudástérkép'],['People','Simulator','Lab','Life coach','Exam','Map']));$('nav').innerHTML=[0,1,8,9,10,11,12,13,2,3,4,5,6].map(i=>[nav[i],i]).map(([v,i])=>btn(v,'go('+i+')',p===i?'on':'')).join('')
let h=p>0&&p!==7?'<h2>'+nav[p]+'</h2>':''
if(!p)h='<section>'+art()+'<div><small class=gold>HUMAN INTELLIGENCE ACADEMY</small><h1>'+L[next][1]+'</h1><p>'+L[next][5]+'</p>'+btn(t('Lecke indítása →','Start lesson →'),'start('+next+')','cta')+'</div></section><div class=row><b>'+t('Tanulási út','Learning path')+' · '+k+'/'+L.length+'</b><span style="flex:1"></span>'+btn(t('Napi eset ↗','Daily case ↗'),'start('+daily+',1)')+'</div><progress max='+L.length+' value='+k+'></progress><h2>'+t('Felfedezés','Explore')+'</h2>'+cards()
if(p===1||p===2)h+='<input type=search aria-label="Search" placeholder="'+t('Keresés a tananyagban…','Search course…')+'" oninput="document.getElementById(\'results\').innerHTML=cards(this.value,'+(p-1)+')"><div id=results>'+cards('',p-1)+'</div>'
if(p===3)h+=L.map((r,i)=>[r,i]).sort((a,b)=>(s.due[a[1]]||0)-(s.due[b[1]]||0)).map(([r,i])=>'<article><small>'+r[0]+' · '+(s.due[i]>Date.now()?new Date(s.due[i]).toLocaleDateString():t('Esedékes','Due'))+'</small><h3>'+r[10]+'</h3><details><summary>'+t('Válasz','Reveal')+'</summary><b>'+r[11]+'</b><p>'+r[8]+'</p>'+[1,3,7].map(d=>btn('+'+d+t(' nap',' days'),'s.due['+i+']=Date.now()+'+d+'*day;go(3)')).join(' ')+'</details></article>').join('')
if(p===4)h+='<h3>'+['Explorer','Observer','Analyst','Practitioner','Strategist','Advanced Practitioner','Master'][Math.min(6,Math.floor(k*6/L.length))]+' · '+k+'/'+L.length+'</h3>'+L.map((r,i)=>'<h3>'+r[1]+'</h3><small>'+(s.done[i]?new Date(s.done[i]).toLocaleString():t('Nyitott','Open'))+'</small>'+note(i)).join('')
if(p===5)h+=L.map((r,i)=>'<h3>'+r[1]+'</h3>'+source(i)).join('')
if(p===6)h+='<p>'+t('Az adatok ebben a böngészőben maradnak. Az export tartalmazza a jegyzeteidet.','Data stays in this browser. Exports include notes.')+'</p><div class=row>'+btn(t('Mozgás csökkentése','Reduce motion')+(s.still?' ✓':''),'s.still=!s.still;go(6)')+btn(t('HTML letöltése','Download HTML'),'offline()')+btn('JSON ↓','download()')+'<label>JSON ↑ <input type=file accept=".json" onchange="restore(this.files[0])"></label></div>'
if(p===7)h=lesson(L[id])+practiceLink(id);if(p>=8)h+=extra(p);if(p===6)h+=themes();if(!p)h=h.replace('<h2>',shortcuts()+'<h2>')
M.innerHTML=h;renderDesign(p);document.querySelectorAll('textarea').forEach(el=>el.value=s.notes[el.dataset.i]||'');scrollTo(0,0)}
function note(i){return '<textarea maxlength=8000 data-i="'+i+'" placeholder="'+t('Saját jegyzet…','Your notes…')+'" oninput="s.notes[this.dataset.i]=this.value;save()"></textarea>'}
function lesson(r){let h='<article><small>'+r[0]+' / 0'+(step+1)+'</small><h2>'+r[1]+'</h2>'
if(!step)h+='<p>'+r[8]+'</p>'+reading(id)+'<div class=flow>'+r.slice(2,5).map((v,i)=>btn(v,'document.getElementById(\'detail\').textContent=L[id]['+[5,8,6][i]+']')).join(' → ')+'</div><p id=detail>'+r[5]+'</p>'+btn(t('Eset megoldása →','Solve case →'),'start(currentLesson(),1)','cta')
else if(step<3){let j=step===1?5:10;h+='<h3>'+r[j]+'</h3>';if(choice<0)h+=(flip?[2,1]:[1,2]).map(a=>btn(r[j+a],'answer('+a+')','wide')).join('')
else h+='<b class=gold>'+t(choice===1?'Helyes döntés':'Érdemes újragondolni',choice===1?'Good choice':'Reconsider')+'</b><p>'+r[j+choice]+'</p><p>'+((choice===2&&step===1)?r[9]:r[8])+'</p>'+btn(choice===2?t('Újra','Retry'):t('Tovább →','Continue →'),'start(currentLesson(),'+(choice===2?step:step+1)+')','cta')}
else h+='<h3>'+t('Gyakorlati feladat','Field exercise')+'</h3>'+r[13]+note(id)+btn(t('Vissza az akadémiára','Academy'),'go(1)','cta')
return h+'<p>'+source(id)+'</p></article>'}
function answer(a){choice=a;if(step===2&&a===1&&!s.done[id]){s.done[id]=Date.now();s.due[id]=Date.now()+day}go(7)}
function download(){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(s)],{type:'application/json'}));a.download='mentis.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}
async function restore(f){try{if(!f||f.size>data.length*50000)throw Error();let x=JSON.parse(await f.text());if(!valid(x))throw Error();if(confirm(t('Felülírod a helyi haladást és jegyzeteket?','Replace local progress and notes?'))){s=x;go(4)}}catch{alert(t('Hibás mentés','Invalid backup'))}}


function practiceLink(i){let a=people().map((r,k)=>+r[0]===i?btn(r[1],'pick('+k+',9)'):'').join('');let m=[1,3,2,7,1,4,5,7,7,0,6,7,0,5,6,7,2,6,2,7,7][i];return '<article><h3>'+t('Gyakorlás','Practice')+'</h3><div class=row>'+a+btn(t('Kapcsolódó labor','Related lab'),'mode='+m+';turn=0;matches=[];labChoice=-1;go(10)')+'</div></article>'}
function currentLesson(){return id}
