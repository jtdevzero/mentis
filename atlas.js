// Bias atlas, spaced repetition and bias simulator. Content lives in biases.js under stable string keys (k);
// progress is stored in s.kb so the legacy numeric lesson contract stays untouched.
let kbGrp={},kbOpen='',kbLevel='',kbCat='',kbQuery='',kbReview=false,kbRevealed=false,kbPick=-1,kbOrder=[0,1,2]
let simLevel=1,simRound=null
const KB_KEY=/^[a-z0-9-]{1,48}$/,LEVELS=['A','B','C','D','E']
const CATS={judgment:['Ítélet és valószínűség','Judgment & probability'],decision:['Döntés és kockázat','Decisions & risk'],self:['Önértékelés','Self-assessment'],social:['Társas észlelés','Social perception'],memory:['Emlékezet és figyelem','Memory & attention'],belief:['Hiedelem és információ','Belief & information']}
function lvlText(l){return t({A:'A · erős bizonyíték (metaelemzés, sok független replikáció)',B:'B · megfelelő empirikus támogatás',C:'C · korlátozott vagy vegyes bizonyíték',D:'D · vitatott: a hatás mérete vagy léte kérdéses',E:'E · nagy replikációk nem igazolták / közkeletű tévhit'}[l],{A:'A · strong evidence (meta-analyses, many independent replications)',B:'B · adequate empirical support',C:'C · limited or mixed evidence',D:'D · contested: size or existence of the effect is in question',E:'E · large replications failed / popular myth'}[l])}
function kbState(){if(!s.kb||!validKb(s.kb))s.kb={done:{},cards:{},notes:{},sim:{}};return s.kb}
function biasByKey(k){return biases.find(b=>b.k===k)}
function validKb(x){if(x===undefined)return true;if(!x||x.constructor!==Object)return false
 let keys=new Set(biases.map(b=>b.k)),obj=o=>o&&o.constructor===Object,ts=v=>Number.isSafeInteger(v)&&v>0&&v<8640000000000000
 if(!['done','cards','notes','sim'].every(k=>obj(x[k])))return false
 if(!Object.entries(x.done).every(([k,v])=>KB_KEY.test(k)&&keys.has(k)&&ts(v)))return false
 if(!Object.entries(x.notes).every(([k,v])=>KB_KEY.test(k)&&keys.has(k)&&typeof v=='string'&&v.length<=8000))return false
 if(!Object.entries(x.cards).every(([k,v])=>KB_KEY.test(k)&&keys.has(k)&&Array.isArray(v)&&v.length===3&&ts(v[0])&&Number.isFinite(v[1])&&v[1]>=0&&v[1]<=3650&&Number.isFinite(v[2])&&v[2]>=1.3&&v[2]<=3))return false
 return Object.entries(x.sim).every(([k,v])=>/^[123]$/.test(k)&&Number.isSafeInteger(v)&&v>=0&&v<=100)}
{const legacyValid=valid;valid=function(x){return legacyValid(x)&&validKb(x.kb)}}
function kbXP(){let k=s.kb&&validKb(s.kb)?s.kb:null;if(!k)return 0;return Object.keys(k.done).length*20+Object.values(k.sim).reduce((a,v)=>a+v,0)}
function bi(b){return s.en?b.en:b.hu}
function kbDue(){let k=kbState(),now=Date.now();return biases.filter(b=>k.cards[b.k]&&k.cards[b.k][0]<=now)}
function schedule(key,grade){let k=kbState(),c=k.cards[key]||[Date.now(),0,2.5],[,iv,ease]=c
 if(grade===0){iv=1;ease=Math.max(1.3,ease-.2)}else if(grade===1){iv=Math.max(1,Math.round(iv*1.2));ease=Math.max(1.3,ease-.15)}else{iv=iv?Math.round(iv*ease):3;ease=Math.min(3,ease+.05)}
 iv=Math.min(iv,3650);k.cards[key]=[Date.now()+iv*day,iv,Math.round(ease*100)/100];save()}
function shuffle3(){kbOrder=[0,1,2].sort(()=>Math.random()-.5)}
function openBias(k){kbOpen=k;kbPick=-1;kbReview=false;shuffle3();go(15)}
function atlasView(){let k=kbState()
 if(kbReview)return reviewView()
 if(kbOpen&&biasByKey(kbOpen))return biasDetail(biasByKey(kbOpen))
 let shown=biases.filter(b=>(!kbLevel||b.l===kbLevel)&&(!kbCat||b.c===kbCat)&&(!kbQuery||fold(JSON.stringify(bi(b))+' '+b.s.map(x=>x[0]).join(' ')).includes(fold(kbQuery))))
 let due=kbDue().length,done=Object.keys(k.done).length
 let h='<p>'+t('Kognitív torzítások és döntési jelenségek. Mindegyiknél külön jelöljük, mennyire erős a mögötte álló bizonyíték, és mit nem igazoltak a replikációk. Egy torzítás ismerete önmagában ritkán véd ellene: a gyakorlati rész a folyamatot változtatja meg.','Cognitive biases and decision phenomena. Each entry states how strong the evidence is and what replications failed to confirm. Knowing a bias rarely protects against it on its own; the practical part changes the process.')+'</p>'
 h+='<div class=row><b>'+done+'/'+biases.length+' '+t('elsajátítva','mastered')+'</b><span style="flex:1"></span>'+btn(t('Ismétlés','Review')+' · '+due,'kbReview=true;kbRevealed=false;go(15)',due?'cta':'')+btn(t('Szimulátor →','Simulator →'),'go(16)')+'</div><progress max='+biases.length+' value='+done+'></progress>'
 h+='<details class=legend><summary>'+t('Bizonyítékszintek','Evidence levels')+'</summary>'+LEVELS.map(l=>'<p><b class="lvl lvl'+l+'">'+l+'</b> '+lvlText(l).slice(4)+'</p>').join('')+'</details>'
 h+='<input type=search aria-label="'+t('Keresés','Search')+'" value="'+kbQuery.replace(/"/g,'&quot;')+'" placeholder="'+t('Keresés név, példa vagy szerző szerint…','Search by name, example or author…')+'" oninput="kbQuery=this.value;document.getElementById(\'kbgrid\').innerHTML=kbTiles()">'
 h+='<div class=row role=group aria-label="'+t('Szint','Level')+'">'+btn(t('Minden szint','All levels'),"kbLevel='';go(15)",kbLevel?'':'on')+LEVELS.map(l=>btn(l+' · '+biases.filter(b=>b.l===l).length,"kbLevel='"+l+"';go(15)",kbLevel===l?'on':'')).join('')+'</div>'
 h+='<div class=row role=group aria-label="'+t('Kategória','Category')+'">'+btn(t('Minden terület','All areas'),"kbCat='';go(15)",kbCat?'':'on')+Object.keys(CATS).map(c=>btn(t(...CATS[c]),"kbCat='"+c+"';go(15)",kbCat===c?'on':'')).join('')+'</div>'
 return h+'<div id=kbgrid>'+kbTiles(shown)+'</div>'}
function kbTiles(list){let k=kbState();list=list||biases.filter(b=>(!kbLevel||b.l===kbLevel)&&(!kbCat||b.c===kbCat)&&(!kbQuery||fold(JSON.stringify(bi(b))+' '+b.s.map(x=>x[0]).join(' ')).includes(fold(kbQuery))))
 if(!list.length)return '<p>'+t('Nincs találat','No results')+'</p>'
 const tile=b=>btn('<small><span class="lvl lvl'+b.l+'">'+b.l+'</span> '+t(...CATS[b.c])+(k.done[b.k]?' ✓':'')+'</small><b>'+bi(b).n+'</b><p>'+bi(b).d.split('. ')[0].replace(/\.$/,'')+'.</p>',"openBias('"+b.k+"')",'tile')
 if(kbCat||kbQuery)return '<div class="grid kb">'+list.map(tile).join('')+'</div>'
 return Object.keys(CATS).map(c=>{let g=list.filter(b=>b.c===c);return g.length?'<details class=fold'+(kbGrp[c]?' open':'')+' ontoggle="kbGrp[\''+c+'\']=this.open"><summary>'+t(...CATS[c])+' · '+g.length+'</summary><div class="grid kb">'+g.map(tile).join('')+'</div></details>':''}).join('')}
function biasDetail(b){let x=bi(b),k=kbState(),opts=kbOrder.map(i=>[i,x.a[i]])
 let h=btn(t('← Atlasz','← Atlas'),"kbOpen='';go(15)")+'<article class=bias><small>'+t(...CATS[b.c])+'</small><h2>'+x.n+'</h2><p class=lvlline><span class="lvl lvl'+b.l+'">'+b.l+'</span> '+lvlText(b.l).slice(4)+'</p>'
 h+='<p class=lead>'+x.d+'</p>'+biasFigure(b)
 h+='<h3>'+t('Mechanizmus','Mechanism')+'</h3><p>'+x.m+'</p><h3>'+t('Példa','Example')+'</h3><p>'+x.ex+'</p><h3>'+t('Mit tehetsz?','What helps')+'</h3><p>'+x.fix+'</p>'
 h+='<h3>'+t('Bizonyítékok és korlátok','Evidence and limits')+'</h3><p>'+x.lim+'</p><ul class=src>'+b.s.map(([c,u])=>'<li><a target="_blank" rel="noopener noreferrer" href="'+u+'">'+c+' ↗</a></li>').join('')+'</ul>'
 h+='<h3>'+t('Önellenőrzés','Self-check')+'</h3><p><b>'+x.q+'</b></p>'
 if(kbPick<0)h+=opts.map(([i,v])=>btn(v,'kbAnswer('+i+')','wide')).join('')
 else h+='<b class=gold>'+(kbPick===0?t('Helyes','Correct'):t('Nem ez a legjobb válasz','Not the best answer'))+'</b><p>'+x.w+'</p>'+(kbPick===0?'':btn(t('Újra','Retry'),'kbPick=-1;shuffle3();go(15)'))
 let rel=biases.filter(o=>o.c===b.c&&o.k!==b.k).slice(0,4)
 h+='<h3>'+t('Saját jegyzet','Notes')+'</h3><textarea maxlength=8000 aria-label="'+t('Jegyzet','Notes')+'" oninput="kbState().notes[\''+b.k+'\']=this.value;save()" id=kbnote></textarea>'
 h+='<h3>'+t('Kapcsolódó','Related')+'</h3><div class=row>'+rel.map(o=>btn(bi(o).n,"openBias('"+o.k+"')")).join('')+'</div>'
 return h+(k.done[b.k]?'<p><small>✓ '+t('Elsajátítva','Mastered')+' · '+new Date(k.done[b.k]).toLocaleDateString()+'</small></p>':'')+'</article>'}
function kbAnswer(i){kbPick=i;let k=kbState();if(i===0&&!k.done[kbOpen]){k.done[kbOpen]=Date.now();if(!k.cards[kbOpen])k.cards[kbOpen]=[Date.now()+day,1,2.5]}save();go(15)}
function biasFigure(b){// evidence meter: where this entry sits on the A–E scale
 let i=LEVELS.indexOf(b.l),c=['#1f9d74','#2f7fd1','#b07a14','#b4512f','#8b2a4a'],seg=LEVELS.map((l,j)=>'<rect x="'+(4+j*64)+'" y="4" width="58" height="12" rx="6" fill="'+(j===i?c[j]:'none')+'" stroke="'+c[j]+'"/><text x="'+(33+j*64)+'" y="32" text-anchor="middle">'+l+'</text>').join('')
 return '<svg class=biasfig viewBox="0 0 330 38" role=img aria-label="'+t('Bizonyítékszint: ','Evidence level: ')+b.l+'">'+seg+'</svg>'}
function reviewView(){let due=kbDue()
 if(!due.length)return btn(t('← Atlasz','← Atlas'),"kbReview=false;go(15)")+'<article><h3>'+t('Nincs esedékes kártya','Nothing due')+'</h3><p>'+t('Az önellenőrzésen helyesen megoldott torzítások kerülnek az ismétlésbe. A következő kártya ','Biases you solve in the self-check enter review. Next card: ')+nextDueText()+'</p></article>'
 let b=due[0],x=bi(b)
 let h=btn(t('← Atlasz','← Atlas'),"kbReview=false;go(15)")+'<article><small>'+t('Ismétlés','Review')+' · '+due.length+'</small><h2>'+x.n+'</h2><p>'+t('Idézd fel: mi a lényege, és mi csökkenti a hatását?','Recall: what is it, and what reduces it?')+'</p>'
 if(!kbRevealed)return h+btn(t('Válasz','Reveal'),'kbRevealed=true;go(15)','cta')+'</article>'
 return h+'<p>'+x.d+'</p><p><b>'+t('Mit tehetsz: ','What helps: ')+'</b>'+x.fix+'</p><div class=row>'+t(['Nem ment','Nehéz','Könnyű'],['Missed','Hard','Easy']).map((v,g)=>btn(v,"schedule('"+b.k+"',"+g+");kbRevealed=false;go(15)")).join('')+'</div></article>'}
function nextDueText(){let c=Object.values(kbState().cards).map(v=>v[0]).sort((a,b)=>a-b)[0];return c?new Date(c).toLocaleDateString():t('még nincs.','none yet.')}
// Simulator: level 1 recognise, level 2 choose the countermeasure, level 3 calibrate evidence strength.
function newRound(level){let pool=[...biases].sort(()=>Math.random()-.5).slice(0,8)
 simRound={level,i:0,items:pool.map(b=>{let others=biases.filter(o=>o.k!==b.k).sort(()=>Math.random()-.5).slice(0,2);return {k:b.k,opts:[b.k,...others.map(o=>o.k)].sort(()=>Math.random()-.5),pick:null}}),score:0};go(16)}
function biasSim(){let h='<p>'+t('Három szint: felismerés, ellenlépés, bizonyíték-kalibráció. A harmadik szint azt jutalmazza, ha a bizonytalanságot is pontosan becsülöd.','Three levels: recognise, counter, calibrate evidence. Level three rewards estimating uncertainty accurately.')+'</p><div class=row>'+[1,2,3].map(l=>btn(t(['1 · Felismerés','2 · Ellenlépés','3 · Kalibráció'],['1 · Recognise','2 · Counter','3 · Calibrate'])[l-1]+(kbState().sim[l]?' · '+t('legjobb ','best ')+kbState().sim[l]:''),'simLevel='+l+';newRound('+l+')',simLevel===l&&simRound?'on':'')).join('')+'</div>'
 if(!simRound)return h+btn(t('Kör indítása','Start round'),'newRound(simLevel)','cta')
 let r=simRound
 if(r.i>=r.items.length){let max=r.level===3?16:8,best=kbState().sim;if(!best[r.level]||r.score>best[r.level])best[r.level]=r.score;save()
  return h+'<article><h3>'+t('Eredmény','Result')+': '+r.score+'/'+max+'</h3>'+r.items.map(it=>{let b=biasByKey(it.k),ok=r.level===3?it.pick===b.l:it.pick===it.k;return '<p>'+(ok?'✓ ':'✗ ')+'<b>'+bi(b).n+'</b> · '+(r.level===3?t('helyes szint: ','level: ')+b.l+(it.pick!==b.l?' ('+t('te: ','you: ')+it.pick+')':''):'')+'</p>'}).join('')+btn(t('Új kör','New round'),'newRound('+r.level+')','cta')+'</article>'}
 let it=r.items[r.i],b=biasByKey(it.k),x=bi(b),h2='<article><small>'+(r.i+1)+'/'+r.items.length+'</small>'
 if(r.level===1)h2+='<h3>'+t('Melyik jelenség hat ebben a helyzetben?','Which phenomenon is at work?')+'</h3><blockquote>'+x.ex+'</blockquote>'+(it.pick?'':it.opts.map(k=>btn(bi(biasByKey(k)).n,"simAnswer('"+k+"')",'wide')).join(''))
 if(r.level===2)h2+='<h3>'+x.n+'</h3><blockquote>'+x.ex+'</blockquote><p>'+t('Melyik lépés csökkenti leginkább a hatását?','Which step reduces it best?')+'</p>'+(it.pick?'':it.opts.map(k=>btn(bi(biasByKey(k)).fix,"simAnswer('"+k+"')",'wide')).join(''))
 if(r.level===3)h2+='<h3>'+x.n+'</h3><p>'+x.d+'</p><p>'+t('Mennyire erős a bizonyíték?','How strong is the evidence?')+'</p>'+(it.pick?'':'<div class=row>'+LEVELS.map(l=>btn(l,"simAnswer('"+l+"')")).join('')+'</div>')
 if(it.pick){let ok=r.level===3?it.pick===b.l:it.pick===it.k;h2+='<b class=gold>'+(ok?t('Helyes','Correct'):r.level===3&&Math.abs(LEVELS.indexOf(it.pick)-LEVELS.indexOf(b.l))===1?t('Közel: egy szint eltérés','Close: one level off'):t('Nem ez','Not this one'))+'</b><p>'+(r.level===3?lvlText(b.l)+'. '+x.lim:x.w)+'</p>'+btn(t('Tovább →','Next →'),'simRound.i++;go(16)','cta')}
 return h+h2+'</article>'}
function simAnswer(v){let r=simRound,it=r.items[r.i],b=biasByKey(it.k);it.pick=v
 if(r.level===3){let d=Math.abs(LEVELS.indexOf(v)-LEVELS.indexOf(b.l));r.score+=d===0?2:d===1?1:0}else if(v===it.k)r.score++
 go(16)}
function atlasSources(){return '<h2>'+t('Torzítás-atlasz','Bias atlas')+'</h2>'+biases.map(b=>'<h3><span class="lvl lvl'+b.l+'">'+b.l+'</span>'+bi(b).n+'</h3><ul class=src>'+b.s.map(([c,u])=>'<li><a target="_blank" rel="noopener noreferrer" href="'+u+'">'+c+' ↗</a></li>').join('')+'</ul>').join('')}
