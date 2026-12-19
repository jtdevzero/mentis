let person=-1,historyLog=[],hard=false,aim=0,mode=0,exam=[],marks=[],pool=[],pos=0,shuffled=false,labChoice=-1
function people(){return profiles.filter((_,i)=>i%2===+s.en)}
function themes(){return '<h3>'+t('Megjelenés','Appearance')+'</h3><div class=row>'+['Jewel','Intelligence','Neural','Academy','Classified'].map((v,i)=>btn(v,"s.theme='"+v+"';s.light="+(i===0||i===3)+";go(6)",s.theme===v?'on':'')).join('')+'</div>'}
function shortcuts(){return '<div class="grid quick">'+[8,9,11].map((p,i)=>btn('<small>'+['01 / ATLAS','02 / LIVE','03 / COACH'][i]+' ↗</small><b>'+t(['Viselkedési minták','Próbabeszélgetés','Mit mondjak?'],['Patterns','Practice talk','What can I say?'])[i]+'</b>','person=-1;go('+p+')','tile')).join('')+'</div>'}
function pick(i,p){person=i;historyLog=[];go(p)}
function list(p,q=''){return people().map((r,i)=>fold(r.join(' ')+' '+L[r[0]][0]).includes(fold(q))?btn('<small>'+L[r[0]][0]+'</small><b>'+r[1]+'</b><p>„'+r[2]+'”</p>','pick('+i+','+p+')','tile'):'').join('')||t('Nincs találat','No results')}
function extra(p){
if(p===15)return atlasView()
if(p===16)return biasSim()
if(p===17)return coursesView()
if(p===18)return calView()
if(p===19)return tplView()
if(p===20)return srchView()
if(p===21)return qcView()
if(p===22)return prfView()
if(p===23)return dfView()
if(p===24)return srView()
if(p===25)return skView()
if(p===26)return dcView()
if(p===27)return scnView()
if(p===10)return lab()
if(p===12)return quiz()
if(p===13)return mapView()
let r=people()[person],h='<p>'+t('A helyzetet vizsgáld. Egy mondatból nem állapítható meg a másik személyisége vagy szándéka.','Explore the situation. One sentence cannot establish personality or intent.')+'</p>'
if(!r)return h+'<input type=search placeholder="'+t('Keresés helyzet vagy mondat alapján','Find a situation or phrase')+'" oninput="document.getElementById(\'people\').innerHTML=list(page,this.value)"><div id=people class=grid>'+list(p)+'</div>'
h+=btn(t('← Másik helyzet','← Change case'),'pick(-1,page)')+'<article><small>'+L[r[0]][0]+'</small><h2>'+r[1]+'</h2><blockquote>„'+r[2]+'”</blockquote>'
if(p===9)return h+talk(r)+'</article>'
if(p===11)h+='<h3>'+t('Mi a célod?','Your aim?')+'</h3><div class=row>'+t(['Megérteni','Megoldást találni','Határt húzni'],['Understand','Resolve','Set a limit']).map((v,i)=>btn(v,'aim='+i+';go(11)',aim===i?'on':'')).join('')+'</div><blockquote>'+r[[4,6,7][aim]]+'</blockquote><p>'+r[3]+'</p>'
else h+='<small>'+t('LEHETSÉGES HÁTTÉR','POSSIBLE CONTEXT')+'</small><p>'+r[3]+'</p>'+t(['Nyitás','Lehetséges válasz','Következő lépés','Határ vagy alternatíva','Kerüld'],['Opening','Possible reply','Next step','Limit or alternative','Avoid']).map((v,i)=>'<details><summary>'+v+'</summary><p>'+r[4+i]+'</p></details>').join('')
return h+'<div class=row>'+btn(t('Párbeszéd gyakorlása','Practice talk'),'pick(person,9)','cta')+btn(L[r[0]][1],'start('+r[0]+')')+'</div><p>'+source(r[0])+'</p>'+related(person,'role')+'</article>'}
function talk(r){
let a=historyLog,b=a.length,bad=a.includes(0),stress=hard||bad
let options=[[r[8],r[4],r[7]],[t('Ezt csak beképzeled.','You are imagining this.'),r[6],r[7]],[t('A hallgatásodat beleegyezésnek tekintem.','Silence means consent.'),t('Mit értettünk most egyformán, és mi maradt nyitva?','Where do we agree and what remains open?'),t('Most megállok. Csak közös beleegyezéssel folytassuk.','I will pause. Let us resume only by mutual agreement.')]]
let reactions=[r[2],a[0]===0?t('Ez így rosszul esett.','That hurt.'):a[0]===2?t('Miért pont ez a határ?','Why this limit?'):r[5],a[1]===0?t('Nem érzem, hogy meghallgatsz.','I do not feel heard.'):a[1]===2?t('Szünetre van szükségem.','I need a break.'):stress?t('Még mindig nem biztos, hogy egyetértek.','I still might disagree.'):t('Ez már konkrétabb.','That is more specific.')]
let h=b?'':'<div class=row>'+[t('Gyakorlás','Guided'),t('Ellenvetéssel','Challenge')].map((v,i)=>btn(v,'hard='+!!i+';go(9)',hard===!!i?'on':'')).join('')+'</div>'
for(let i=0;i<b;i++)h+='<p class=mine>'+options[i][a[i]]+'</p>'+(i<2?'<blockquote>'+reactions[i+1]+'</blockquote>':'')
if(b===3){let score=a.filter(x=>x>0).length;return h+'<h3>'+score+'/3 · '+t('Építő válasz','Constructive responses')+'</h3>'+a.map((v,i)=>'<p>'+ (i+1)+' · '+(v===0?t('A mondat lezárja a választ vagy feltételez valamit. Próbáld így: ','The line closes discussion or assumes something. Try ')+options[i][1]:v===2?t('Határt vagy alternatívát jeleztél. Ellenőrizd, hogy valóban vállalható-e.','You set a limit or alternative. Check feasibility.'):t('Konkrétumra terelted a beszélgetést. Hagyj időt a pontosításra.','You made the discussion specific. Allow time for corrections.'))+'</p>').join('')+btn(t('Másik út kipróbálása','Replay'),'pick(person,9)')+btn(t('Kapcsolódó lecke','Related lesson'),'start('+r[0]+')')}
if(b===1&&stress)h+='<p class=gold>'+t('A másik sürget. „Most rögtön választ kérek.”','They press for an immediate reply.')+'</p>'
return h+'<small>'+ (b+1)+'/3</small>'+[0,1,2].map(n=>(n+person+b+1)%3).map(i=>btn(options[b][i],'historyLog.push('+i+');go(9)','wide')).join('')}
function mapView(){let paths=[[1,14,0,9],[12,6,7,11],[3,13,2,15,16,18],[5,4,10,17],[8,19,20]];return '<p>'+t('A kiemelt csomópontok teljesített leckék. Minden útvonal szabadon bejárható.','Highlighted nodes are completed. All paths are open.')+'</p>'+paths.map((ids,i)=>'<article><small>'+t(['MEGFIGYELÉS','KAPCSOLAT','TÁRGYALÁS','DÖNTÉS','HATÁROK ÉS BIZALOM'],['OBSERVATION','RELATIONSHIPS','NEGOTIATION','DECISIONS','BOUNDARIES AND TRUST'])[i]+'</small><div class=row>'+ids.map(j=>btn((s.done[j]?'✓ ':'')+L[j][0],'start('+j+')',s.done[j]?'on':'')).join(' → ')+'</div></article>').join('')}
function beginExam(retry=false){pool=retry?exam.filter((_,i)=>!marks[i]):L.map((_,i)=>i).sort((a,b)=>(s.done[a]?1:0)-(s.done[b]?1:0)||(s.due[a]||0)-(s.due[b]||0));exam=pool.slice();marks=[];pos=0;shuffled=Math.random()<.5;go(12)}
function quiz(){if(!exam.length)return '<p>'+t(L.length+' kérdés. A még nyitott leckék kerülnek előre, utána a korábban esedékes témák. A végén újrapróbálhatod a hibákat.',L.length+' questions. Open lessons come first, then earlier reviews. Retry missed questions afterwards.')+'</p>'+btn(t('Vizsga indítása','Begin exam'),'beginExam()','cta')
if(pos>=exam.length)return '<article><h2>'+marks.filter(Boolean).length+' / '+exam.length+'</h2>'+(marks.includes(false)?btn(t('Hibák ismétlése','Retry mistakes'),'beginExam(true)','cta'):'')+btn(t('Új vizsga','New exam'),'beginExam()')+exam.map((j,i)=>'<h3>'+(marks[i]?'✓ ':'× ')+L[j][10]+'</h3><b>'+L[j][11]+'</b><p>'+L[j][8]+'</p>').join('')+'</article>'
let r=L[exam[pos]];return '<article><small>'+(pos+1)+' / '+exam.length+'</small><h2>'+r[10]+'</h2>'+(shuffled?[11,12]:[12,11]).map(i=>btn(r[i],'marks.push('+(i===11)+');pos++;shuffled=Math.random()<.5;go(12)','wide')).join('')+'</article>'}

