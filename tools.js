/* Eszközök: kalibrációs edző, ACH-mátrix és sablonok, keresés, gyorskártyák */
glyphs[18]='M3 20H21M6 20V12M11 20V6M16 20V14M21 20V9';glyphs[19]='M4 4H20V20H4ZM4 10H20M10 4V20';glyphs[20]='M11 4A7 7 0 1 0 11.01 4M16 16L21 21';glyphs[21]='M5 5H19V15H5ZM8 19H16M9 9H15';
const CAL=[
['A víz forráspontja normál légnyomáson 100 °C.','Water boils at 100 °C at normal air pressure.',1],
['A Nap egy bolygó.','The Sun is a planet.',0],
['Az emberi test legnagyobb szerve a bőr.','The skin is the largest organ of the human body.',1],
['Budapest a Duna mindkét partján fekszik.','Budapest lies on both banks of the Danube.',1],
['Az Egyesült Államok fővárosa New York.','The capital of the United States is New York.',0],
['A fény gyorsabban terjed, mint a hang.','Light travels faster than sound.',1],
['A pókok rovarok.','Spiders are insects.',0],
['A Föld a Nap körül kering.','The Earth orbits the Sun.',1],
['A hidrogén a periódusos rendszer első eleme.','Hydrogen is the first element of the periodic table.',1],
['A Marsnak két holdja van.','Mars has two moons.',1],
['A delfinek emlősök.','Dolphins are mammals.',1],
['A cápák emlősök.','Sharks are mammals.',0],
['Az arany vegyjele Au.','The chemical symbol of gold is Au.',1],
['A vas vegyjele Fe.','The chemical symbol of iron is Fe.',1],
['Az emberi szívnek négy üregei vannak.','The human heart has four chambers.',1],
['A kenguruk Ausztráliában őshonosak.','Kangaroos are native to Australia.',1],
['A Mount Everest a tengerszint feletti legmagasabb hegycsúcs.','Mount Everest is the highest mountain above sea level.',1],
['Az Amazonas folyó Afrikában található.','The Amazon River is in Africa.',0],
['A pingvinek vadon az Északi-sarkon élnek.','Penguins live in the wild at the North Pole.',0],
['A 2 a legkisebb prímszám.','2 is the smallest prime number.',1],
['A 91 prímszám.','91 is a prime number.',0],
['A tengeri csillag halfaj.','The starfish is a species of fish.',0],
['A növények fotoszintézis közben oxigént termelnek.','Plants produce oxygen during photosynthesis.',1],
['A Szahara a világ legnagyobb hideg sivataga.','The Sahara is the largest cold desert in the world.',0]];
function tools(){if(!s.tools||s.tools.constructor!==Object)s.tools={};let o=s.tools;if(!Array.isArray(o.cal))o.cal=[];if(!o.ach||o.ach.constructor!==Object)o.ach={h:['','',''],e:[],m:{}};if(!o.tpl||o.tpl.constructor!==Object)o.tpl={};return o}
function validTools(x){if(x===undefined)return true;if(!x||x.constructor!==Object)return false
 if(x.cal!==undefined&&!(Array.isArray(x.cal)&&x.cal.length<=1000&&x.cal.every(r=>Array.isArray(r)&&r.length===3&&[50,60,70,80,90,100].includes(r[0])&&(r[1]===0||r[1]===1)&&Number.isSafeInteger(r[2]))))return false
 if(x.ach!==undefined){let a=x.ach;if(!a||a.constructor!==Object||!Array.isArray(a.h)||a.h.length>5||!a.h.every(v=>typeof v=='string'&&v.length<=200)||!Array.isArray(a.e)||a.e.length>10||!a.e.every(v=>typeof v=='string'&&v.length<=300)||!a.m||a.m.constructor!==Object||!Object.entries(a.m).every(([k,v])=>/^[0-9]-[0-9]$/.test(k)&&['C','I','N'].includes(v)))return false}
 if(x.tpl!==undefined){if(!x.tpl||x.tpl.constructor!==Object)return false;if(!Object.entries(x.tpl).every(([k,v])=>TPL.some(p=>p.k===k)&&Array.isArray(v)&&v.length<=8&&v.every(z=>typeof z=='string'&&z.length<=4000)))return false}
 return true}
/* Kalibráció */
let calQ=-1,calPick=-1
function calNext(){let used=tools().cal.length;calQ=(used*7+Math.floor(Date.now()/86400000))%CAL.length;calPick=-1}
function calStats(){let r=tools().cal,n=r.length;if(!n)return '';let acc=r.reduce((a,x)=>a+x[1],0)/n,conf=r.reduce((a,x)=>a+x[0],0)/n/100,brier=r.reduce((a,x)=>a+Math.pow(x[0]/100-x[1],2),0)/n
 let rows=[50,60,70,80,90,100].map(b=>{let g=r.filter(x=>x[0]===b);return g.length?'<tr><td>'+b+'%</td><td>'+g.length+'</td><td>'+Math.round(g.reduce((a,x)=>a+x[1],0)/g.length*100)+'%</td></tr>':''}).join('')
 let gap=Math.round((conf-acc)*100),msg=n<10?t('Legalább 10 válasz után értelmezhető.','Interpretable after at least 10 answers.'):gap>5?t('Átlagosan túlbiztos vagy ('+gap+' százalékpont).','On average you are overconfident ('+gap+' points).'):gap<-5?t('Átlagosan óvatosabb vagy, mint kellene ('+(-gap)+' pont).','On average you are more cautious than needed ('+(-gap)+' points).'):t('Az átlagos biztonságod közel áll a találati arányhoz.','Your average confidence is close to your hit rate.')
 return '<article><h3>'+t('Eredményeid','Your results')+'</h3><p>'+n+' '+t('válasz · találati arány','answers · hit rate')+' '+Math.round(acc*100)+'% · '+t('átlagos biztonság','average confidence')+' '+Math.round(conf*100)+'% · Brier '+brier.toFixed(3)+'</p><p><b>'+msg+'</b></p><table><tr><th>'+t('Biztonság','Confidence')+'</th><th>'+t('Db','n')+'</th><th>'+t('Találat','Hits')+'</th></tr>'+rows+'</table><p><small>'+t('Jól kalibrált, ha a 70%-os válaszaid kb. 70%-ban helyesek. A Brier-pontszám 0 és 1 között van, a kisebb jobb. Kevés válasznál zajos.','Well calibrated means your 70% answers are right about 70% of the time. The Brier score ranges 0 to 1, lower is better. Noisy with few answers.')+'</small></p>'+btn(t('Eredmények törlése','Reset results'),'tools().cal=[];calQ=-1;go(18)')+'</article>'}
function calView(){if(calQ<0)calNext();let q=CAL[calQ],h='<p>'+t('Döntsd el, igaz-e az állítás, majd add meg, mennyire vagy biztos. A cél nem a találat, hanem hogy a biztonságod megfeleljen a tényleges pontosságodnak. Kapcsolódó lecke: Az overconfidence három arca.','Decide whether the statement is true, then state how sure you are. The goal is not hits but making your confidence match your real accuracy. Related lesson: The three faces of overconfidence.')+'</p>'
 h+='<article><h3>'+(s.en?q[1]:q[0])+'</h3>'
 if(calPick<0)h+='<div class=row>'+btn(t('Igaz','True'),'calPick=1;go(18)')+btn(t('Hamis','False'),'calPick=0;go(18)')+'</div>'
 else{h+='<p class=mine>'+(calPick?t('Igaz','True'):t('Hamis','False'))+'</p><p><b>'+t('Mennyire vagy biztos?','How sure are you?')+'</b></p><div class=row>'+[50,60,70,80,90,100].map(c=>btn(c+'%','calAnswer('+c+')')).join('')+'</div><p><small>'+t('50% = tipp, 100% = biztos.','50% = a guess, 100% = certain.')+'</small></p>'}
 return h+'</article>'+calStats()}
function calAnswer(c){let q=CAL[calQ],ok=calPick===q[2]?1:0,o=tools();o.cal.push([c,ok,Date.now()]);if(o.cal.length>1000)o.cal.shift();save();let msg=ok?t('Helyes.','Correct.'):t('Nem helyes, a válasz: ','Incorrect, the answer is: ')+(q[2]?t('igaz.','true.'):t('hamis.','false.'));calNext();go(18);$('output').textContent=msg}
/* Sablonok */
const TPL=[
{k:'ach',hu:'ACH: versengő hipotézisek mátrixa',en:'ACH: competing hypotheses matrix',f:'ach'},
{k:'ka',hu:'Kulcsfeltevések ellenőrzése',en:'Key assumptions check',q:[['Mi a megállapításod egy mondatban?','What is your judgment in one sentence?'],['Mit tekintesz adottnak, amit nem ellenőriztél? Sorold fel a feltevéseket.','What do you take for granted without checking? List the assumptions.'],['Melyik feltevés a legkevésbé alátámasztott, és mi támasztaná alá vagy döntené meg?','Which assumption is least supported, and what would support or overturn it?'],['Ha a legfontosabb feltevés téves, mi változik a következtetésben?','If the key assumption is wrong, what changes in the conclusion?']]},
{k:'pm',hu:'Premortem: a kudarc elképzelése előre',en:'Premortem: imagining failure in advance',q:[['Mi a terv vagy a döntés?','What is the plan or decision?'],['Képzeld el, hogy egy év múlva totálisan megbukott. Mi történt? Írd le legalább három okot.','Imagine it failed completely a year from now. What happened? Write at least three causes.'],['Melyik ok a legvalószínűbb, és mi lenne az első jele?','Which cause is most likely, and what would be its first sign?'],['Mit változtatsz a terven már most?','What will you change in the plan now?']]},
{k:'peace',hu:'PEACE interjú-terv',en:'PEACE interview plan',q:[['Planning: mit akarsz megtudni, és mit tudsz már?','Planning: what do you want to learn and what do you already know?'],['Engage: hogyan kezded, hogyan magyarázod el a célt?','Engage: how do you open and explain the purpose?'],['Account: milyen nyitott kérdésekkel kérsz szabad beszámolót?','Account: which open questions invite a free account?'],['Closure: hogyan összegzel és zársz?','Closure: how do you summarise and close?'],['Evaluation: mit ellenőrzöl utólag más forrással?','Evaluation: what will you check afterwards against other sources?']]}];
let tplOpen=''
function achView(){let a=tools().ach,H=a.h.length,E=a.e.length,mk=(r,c)=>a.m[r+'-'+c]||''
 let h='<p>'+t('Írd be a hipotéziseket és a bizonyítékokat, majd jelöld minden bizonyítéknál, hogy összeegyeztethető (C), ellentmond (I) vagy semleges (N). A rangsor az ellentmondások száma szerint készül: az ACH a cáfolatot keresi, nem a megerősítést.','Enter hypotheses and evidence, then mark each evidence item as consistent (C), inconsistent (I) or neutral (N). Ranking is by number of inconsistencies: ACH looks for disconfirmation, not confirmation.')+'</p>'
 h+='<div class=achwrap><table class=ach><tr><th>'+t('Bizonyíték','Evidence')+'</th>'+a.h.map((v,i)=>'<th><input aria-label="H'+(i+1)+'" maxlength=200 value="'+esc(v)+'" placeholder="H'+(i+1)+'" oninput="tools().ach.h['+i+']=this.value;save()"></th>').join('')+'</tr>'
 for(let r=0;r<E;r++)h+='<tr><td><input aria-label="E'+(r+1)+'" maxlength=300 value="'+esc(a.e[r])+'" placeholder="E'+(r+1)+'" oninput="tools().ach.e['+r+']=this.value;save()"></td>'+a.h.map((_,c)=>'<td>'+['C','I','N'].map(v=>'<button class="mk'+(mk(r,c)===v?' on':'')+'" aria-label="E'+(r+1)+' H'+(c+1)+' '+v+'" onclick="achSet('+r+','+c+',\''+v+'\')">'+v+'</button>').join('')+'</td>').join('')+'</tr>'
 let inc=a.h.map((_,c)=>{let n=0;for(let r=0;r<E;r++)if(mk(r,c)==='I')n++;return n})
 h+='<tr><th>'+t('Ellentmondások','Inconsistencies')+'</th>'+inc.map(n=>'<th>'+n+'</th>').join('')+'</tr></table></div>'
 let nd=[];for(let r=0;r<E;r++){let v=a.h.map((_,c)=>mk(r,c));if(v.every(x=>x)&&new Set(v).size===1)nd.push(r+1)}
 h+='<div class=row>'+(E<10?btn(t('+ Bizonyíték','+ Evidence'),'achAdd(1)'):'')+(H<5?btn(t('+ Hipotézis','+ Hypothesis'),'achAdd(0)'):'')+btn(t('Törlés','Clear'),'achClear()')+'</div>'
 let filled=E&&a.h.every(x=>x)&&Object.keys(a.m).length>=E*H
 if(filled){let best=Math.min(...inc);h+='<p><b>'+t('Legkevesebb ellentmondás: ','Fewest inconsistencies: ')+a.h.filter((_,c)=>inc[c]===best).join(', ')+'</b></p>'+(nd.length?'<p>'+t('Nem diagnosztikus bizonyíték (minden hipotézisnél ugyanaz): ','Non-diagnostic evidence (same for every hypothesis): ')+nd.map(n=>'E'+n).join(', ')+'</p>':'')+'<p><small>'+t('A rangsor nem bizonyítja a nyertest, csak azt mutatja, melyik hipotézist cáfolja a legkevesebb adat. Gondold végig, mi hiányzik.','The ranking does not prove the winner, it shows which hypothesis the fewest data contradict. Think about what is missing.')+'</small></p>'}
 return h}
function esc(v){return String(v).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;')}
function achAdd(e){let a=tools().ach;(e?a.e:a.h).push('');save();go(19)}
function achClear(){tools().ach={h:['','',''],e:[],m:{}};save();go(19)}
function achSet(r,c,v){let a=tools().ach;a.m[r+'-'+c]=v;save();go(19)}
function tplView(){let o=tools(),h='<p>'+t('Kitölthető munkalapok a tanult módszerekhez. A válaszaid ebben a böngészőben maradnak, és bekerülnek a JSON-exportba.','Fillable worksheets for the methods you learn. Your answers stay in this browser and are included in the JSON export.')+'</p>'
 return h+TPL.map(p=>{let open=tplOpen===p.k;return '<details class=fold'+(open?' open':'')+' ontoggle="if(this.open)tplOpen=\''+p.k+'\'"><summary>'+t(p.hu,p.en)+'</summary>'+(p.f==='ach'?achView():p.q.map((q,i)=>'<div class=sub><h4>'+(i+1)+'. '+t(q[0],q[1])+'</h4><textarea maxlength=4000 aria-label="'+(i+1)+'" oninput="tplSet(\''+p.k+'\','+i+',this.value)">'+esc((o.tpl[p.k]||[])[i]||'')+'</textarea></div>').join(''))+'</details>'}).join('')}
function tplSet(k,i,v){let o=tools();if(!o.tpl[k])o.tpl[k]=[];while(o.tpl[k].length<i)o.tpl[k].push('');o.tpl[k][i]=v;save()}
/* Keresés és gyorskártyák */
let srchQ=''
function srchView(){return '<input type=search id=srch aria-label="'+t('Keresés','Search')+'" placeholder="'+t('Keresés a leckékben és a torzítás-atlaszban…','Search lessons and the bias atlas…')+'" value="'+esc(srchQ)+'" oninput="srchQ=this.value;document.getElementById(\'srchres\').innerHTML=srchRes()"><div id=srchres>'+srchRes()+'</div>'}
function srchRes(){let q=fold(srchQ.trim());if(q.length<2)return '<p>'+t('Írj legalább két betűt.','Type at least two letters.')+'</p>'
 let hits=acLessons().filter(({l})=>{let x=ax(l);return fold([x.t,x.intro,x.theory,x.mech,x.work,x.ex,x.task].join(' ')).includes(q)}).slice(0,30)
 let bh=biases.filter(b=>fold(bi(b).n+' '+b.k).includes(q)).slice(0,20)
 return '<h3>'+t('Leckék','Lessons')+' · '+hits.length+'</h3><div class=grid>'+(hits.map(({m,l})=>btn('<small><span class="lvl lvl'+l.l+'">'+l.l+'</span> '+ax(m).t+'</small><b>'+ax(l).t+'</b>',"openLesson('"+l.k+"')",'tile')).join('')||'<p>'+t('Nincs találat','No results')+'</p>')+'</div><h3>'+t('Torzítások','Biases')+' · '+bh.length+'</h3><div class=row>'+bh.map(b=>btn(bi(b).n,"openBias('"+b.k+"')")).join('')+'</div>'}
function qcView(){return '<p>'+t('Az összes lecke ismétlőkártyája modulonként. Kattints a kérdésre a válaszhoz.','Review cards of all lessons by module. Tap a question for the answer.')+'</p>'+modules.map(m=>'<details class=module><summary><small>'+ax(m).t+'</small><h2>'+m.lessons.reduce((n,l)=>n+ax(l).cards.length,0)+' '+t('kártya','cards')+'</h2></summary><div class=grid>'+m.lessons.flatMap(l=>ax(l).cards.map(c=>'<details class=flash><summary>'+c.f+'</summary><p>'+c.b+'</p><small>'+ax(l).t+'</small></details>')).join('')+'</div></details>').join('')}
