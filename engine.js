/* Forgatókönyv-motor: állapotgép, változók, feltételes következmények, utólagos értékelés, adaptív nehézség.
   Az adat a scenarios.js-ben van (SCN). A folyamatban lévő futás nem kerül mentésre, csak az eredmény:
   tools().sc[kulcs]=[szint 1-3, legjobb találati arány 0-100, futások száma]. */
glyphs[27]='M4 4H10V9H4ZM14 15H20V20H14ZM10 6.5H17V15M7 9V17.5H14';
let scn=null
const SCN_LV=[['Vezetett: jelzések és mérők','Guided: hints and meters'],['Önálló: mérők, jelzés nélkül','Independent: meters, no hints'],['Éles: nyomással, mérők nélkül','Live: with pressure, no meters']]
const SCN_KIND={good:['Jó kimenet','Good outcome'],mid:['Vegyes kimenet','Mixed outcome'],bad:['Rossz kimenet','Bad outcome']}
function scnDef(k){return SCN.find(d=>d.k===k)}
function scnRec(k){let r=tools().sc[k];return r?{lvl:r[0],best:r[1],runs:r[2]}:{lvl:1,best:0,runs:0}}
/* Feltétel: [változó, '>=' vagy '<=', érték, cél]. Az első teljesülő cél, különben az utolsó (szöveges) elem. */
function scnTarget(to,v){if(typeof to==='string')return to;for(let e of to){if(typeof e==='string')return e;let [n,op,x,dest]=e;if(op==='>='?v[n]>=x:op==='<='?v[n]<=x:false)return dest}}
function scnStart(k){let d=scnDef(k),v={};for(let n in d.vars)v[n]=d.vars[n].v;scn={k,node:d.start,vars:v,path:[],lvl:scnRec(k).lvl,end:null};go(27)}
function scnScore(){let d=scnDef(scn.k);let good=scn.path.filter(([n,i])=>d.nodes[n].o[i].best).length;return scn.path.length?Math.round(good/scn.path.length*100):0}
function scnPick(i){if(!scn||scn.end)return;let d=scnDef(scn.k),nd=d.nodes[scn.node],o=nd.o[i];if(!o)return
 for(let n in o.fx||{})scn.vars[n]=Math.max(0,Math.min(d.vars[n].max,scn.vars[n]+o.fx[n]))
 scn.path.push([scn.node,i]);let next=scnTarget(o.to,scn.vars);scn.node=next
 if(d.nodes[next].end){scn.end=next;scnFinish(d)}
 go(27)}
/* Adaptív nehézség: jó kimenet és legalább 80% találat emel, rossz kimenet vagy 50% alatti találat csökkent */
function scnFinish(d){let pct=scnScore(),kind=d.nodes[scn.end].end,r=scnRec(scn.k),lvl=r.lvl
 if(kind==='good'&&pct>=80)lvl=Math.min(3,lvl+1);else if(kind==='bad'||pct<50)lvl=Math.max(1,lvl-1)
 scn.pct=pct;scn.from=r.lvl;scn.to=lvl;tools().sc[scn.k]=[lvl,Math.max(r.best,pct),Math.min(9999,r.runs+1)];save()}
function scnMeters(d,v){return Object.entries(d.vars).map(([n,x])=>'<p><label>'+t(x.n[0],x.n[1])+' <progress max='+x.max+' value='+v[n]+'></progress> '+v[n]+' / '+x.max+'</label></p>').join('')}
function scnLessons(d){return '<div class=row>'+d.lessons.map(k=>btn(t('Lecke: ','Lesson: ')+k,"openLesson('"+k+"')")).join('')+'</div>'}
function scnReview(d){let nd=d.nodes[scn.end],h='<article><h3>'+t(...SCN_KIND[nd.end])+'</h3><p>'+t(nd.t[0],nd.t[1])+'</p><p><b>'+t(nd.learn[0],nd.learn[1])+'</b></p>'
 h+='<p>'+t('Találati arány: ','Best-move rate: ')+scn.pct+'% · '+t('szint: ','level: ')+t(SCN_LV[scn.to-1][0],SCN_LV[scn.to-1][1])+(scn.to>scn.from?t(' (emelkedett)',' (raised)'):scn.to<scn.from?t(' (csökkent)',' (lowered)'):'')+'</p>'
 h+='<h3>'+t('Állapotváltozók a végén','Final state variables')+'</h3>'+scnMeters(d,scn.vars)+'<h3>'+t('Az utad','Your path')+'</h3>'
 h+=scn.path.map(([n,i],k)=>{let o=d.nodes[n].o[i],b=d.nodes[n].o.find(x=>x.best);return '<p><b>'+(k+1)+'.</b> '+t(o.t[0],o.t[1])+'<br><small>'+(o.best?'✓ ':'✗ ')+t(o.note[0],o.note[1])+'</small>'+(o.best?'':'<br><small>'+t('Jobb lépés: ','Better move: ')+t(b.t[0],b.t[1])+'</small>')+'</p>'}).join('')
 return h+scnLessons(d)+'<div class=row>'+btn(t('Újra','Again'),"scnStart('"+d.k+"')")+btn(t('Forgatókönyvek','Scenarios'),'scn=null;go(27)')+'</div></article>'}
function scnView(){let h
 if(!scn){h='<p>'+t('Kitalált helyzetek elágazásokkal: a döntéseid következményei átvihetők a következő lépésre, a végén utólagos értékelést kapsz. A cél a minták felismerése és a védekezés, nem mások befolyásolása. A nehézség a korábbi eredményeid szerint igazodik.','Fictional situations with branching: the consequences of your choices carry into the next step and you get an after-action review. The aim is recognising patterns and defending yourself, not influencing others. Difficulty adapts to your previous results.')+'</p>'
  return h+SCN.map(d=>{let r=scnRec(d.k);return '<article><h3>'+t(d.n[0],d.n[1])+'</h3><p>'+t(d.sum[0],d.sum[1])+'</p><p><small>'+t('Szint: ','Level: ')+t(SCN_LV[r.lvl-1][0],SCN_LV[r.lvl-1][1])+' · '+(r.runs?t('legjobb találati arány ','best rate ')+r.best+'% · '+r.runs+t(' futás',' runs'):t('még nem játszottad','not played yet'))+'</small></p>'+btn(t('Indítás','Start'),"scnStart('"+d.k+"')",'cta')+'</article>'}).join('')}
 let d=scnDef(scn.k);if(scn.end)return scnReview(d)
 let nd=d.nodes[scn.node];h='<article><small>'+t(d.n[0],d.n[1])+' · '+(scn.path.length+1)+'. '+t('lépés','step')+' · '+t(SCN_LV[scn.lvl-1][0].split(':')[0],SCN_LV[scn.lvl-1][1].split(':')[0])+'</small>'
 if(scn.lvl<3)h+=scnMeters(d,scn.vars)
 h+='<h3>'+t(nd.t[0],nd.t[1])+'</h3>'
 if(scn.lvl===3&&nd.press)h+='<p><b>'+t(nd.press[0],nd.press[1])+'</b></p>'
 if(scn.lvl===1&&nd.hint)h+='<p><small>'+t(nd.hint[0],nd.hint[1])+'</small></p>'
 return h+nd.o.map((o,i)=>btn(t(o.t[0],o.t[1]),'scnPick('+i+')','wide')).join('')+btn(t('Kilépés','Quit'),'scn=null;go(27)')+'</article>'}
