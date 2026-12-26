// Content audit for the bias atlas: schema, bilingual parity, stable keys, answer sets, evidence levels,
// duplicate text and accidental self-disclosure of the bias name in the recognition scenario.
// Usage: node tools/validate-content.cjs   (exit 1 on any error)
const fs=require('fs'),vm=require('vm')
const ctx={};vm.runInNewContext(fs.readFileSync(__dirname+'/../biases.js','utf8')+';'+fs.readFileSync(__dirname+'/../modules.js','utf8')+';this.biases=biases;this.modules=modules',ctx)
const B=ctx.biases,errors=[],warn=[],F=['n','d','m','ex','fix','lim','q','a','w'],CATS=['judgment','decision','self','social','memory','belief']
const keys=new Set(),texts=new Map()
for(const b of B){const id=b.k||'?'
 if(!/^[a-z0-9-]{1,48}$/.test(b.k||''))errors.push(id+': invalid key');if(keys.has(b.k))errors.push(id+': duplicate key');keys.add(b.k)
 if(!CATS.includes(b.c))errors.push(id+': unknown category '+b.c);if(!'ABCDE'.includes(b.l)||b.l.length!==1)errors.push(id+': bad level '+b.l)
 if(!Array.isArray(b.s)||!b.s.length)errors.push(id+': no sources');for(const s of b.s||[]){if(!/\(\d{4}\)/.test(s[0]))errors.push(id+': citation without year: '+s[0]);if(!/^https:\/\//.test(s[1]))errors.push(id+': non-https source')}
 for(const L of ['hu','en']){const x=b[L];if(!x){errors.push(id+': missing '+L);continue}
  for(const f of F)if(!x[f]||(f==='a'?!(Array.isArray(x.a)&&x.a.length===3&&x.a.every(v=>typeof v=='string'&&v.trim())):typeof x[f]!=='string'||x[f].trim().length<3))errors.push(id+'.'+L+': empty or malformed '+f)
  if(x.a&&new Set(x.a).size!==3)errors.push(id+'.'+L+': duplicate answers')
  if(/<|>/.test(JSON.stringify(x)))errors.push(id+'.'+L+': angle brackets (HTML) not allowed')
  const name=x.n.split(/[ (–-]/)[0].toLowerCase();if(name.length>4&&x.ex.toLowerCase().includes(name))warn.push(id+'.'+L+': scenario mentions the name ('+name+')')
  for(const f of ['d','m','ex','fix','lim']){const t=x[f].trim();if(texts.has(t))errors.push(id+'.'+L+'.'+f+' duplicates '+texts.get(t));texts.set(t,id+'.'+L+'.'+f)}
  if(['D','E'].includes(b.l)&&x.lim.length<120)errors.push(id+'.'+L+': contested entries need a substantive limits note')}
 const ratio=b.hu&&b.en?b.hu.lim.length/b.en.lim.length:1;if(ratio>2.6||ratio<.6)warn.push(id+': hu/en limits length ratio '+ratio.toFixed(2))}
const by=l=>B.filter(b=>b.l===l).length
console.log(B.length+' entries · A '+by('A')+' · B '+by('B')+' · C '+by('C')+' · D '+by('D')+' · E '+by('E')+' · '+CATS.map(c=>c+' '+B.filter(b=>b.c===c).length).join(' · '))
warn.forEach(w=>console.log('  ! '+w));errors.forEach(e=>console.log('  ✗ '+e))
// Course modules: 20-element structure, parity, answer sets, related keys, sources, figure data
const LF=['t','intro','theory','mech','ev','lim','ex','work','ethics','task'],FIG=['cycle','checklist','matrix','versus','timeline','scale','signal'],mk=new Set()
let lessonCount=0
for(const m of ctx.modules){if(!/^[a-z0-9-]{1,48}$/.test(m.k)||mk.has(m.k))errors.push('module '+m.k+': bad or duplicate key');mk.add(m.k)
 for(const L of ['hu','en'])if(!m[L]||!m[L].t||!m[L].d)errors.push('module '+m.k+'.'+L+': missing title/description')
 for(const l of m.lessons){lessonCount++;const id=l.k||'?'
  if(!/^[a-z0-9-]{1,48}$/.test(l.k||'')||mk.has(l.k))errors.push(id+': bad or duplicate lesson key');mk.add(l.k)
  if(!'ABCDE'.includes(l.l)||l.l.length!==1)errors.push(id+': bad level')
  if(!l.s?.length)errors.push(id+': no sources');for(const s of l.s||[]){if(!/\(\d{4}\)/.test(s[0]))errors.push(id+': citation without year');if(!/^https:\/\//.test(s[1]))errors.push(id+': non-https source')}
  for(const k of l.rel||[])if(!keys.has(k))errors.push(id+': related bias key not found: '+k)
  if(!FIG.includes(l.fig?.type)||!l.fig.hu||!l.fig.en)errors.push(id+': figure missing or unknown type')
  else if(JSON.stringify(l.fig.hu).length<20||Array.isArray(l.fig.hu)&&l.fig.hu.length!==l.fig.en.length)errors.push(id+': figure hu/en mismatch')
  else for(const L of ['hu','en']){const d=l.fig[L],T=l.fig.type,rows=(n,len)=>Array.isArray(d)&&d.length>=1&&d.length<=n&&d.every(r=>Array.isArray(r)&&r.length===len&&r.every(c=>typeof c==='string'&&c))
   const ok=T==='versus'?rows(99,3):T==='checklist'?rows(99,2):T==='timeline'?Array.isArray(d)&&d.length>=2&&d.every(c=>typeof c==='string'&&c):T==='scale'?Array.isArray(d)&&d.length>=1&&d.every(r=>Array.isArray(r)&&r.length===3&&typeof r[0]==='string'&&Number.isFinite(r[1])&&Number.isFinite(r[2])):T==='matrix'?!!(d&&Array.isArray(d.h)&&Array.isArray(d.e)&&d.key):T==='signal'?!!(d&&d.label&&Array.isArray(d.steps)):T==='cycle'?Array.isArray(d)&&d.length>=3&&d.every(c=>typeof c==='string'):true
   if(!ok)errors.push(id+'.'+L+': figure data has the wrong shape for type '+T)}
  for(const L of ['hu','en']){const x=l[L];if(!x){errors.push(id+': missing '+L);continue}
   for(const f of LF)if(typeof x[f]!=='string'||x[f].trim().length<(f==='t'?3:40))errors.push(id+'.'+L+': missing or too short '+f)
   if(!Array.isArray(x.steps)||x.steps.length<3||x.steps.length>5||x.steps.some(q=>typeof q!=='string'||q.length<10))errors.push(id+'.'+L+': needs 3-5 method steps')
   if(!Array.isArray(x.goals)||x.goals.length!==3)errors.push(id+'.'+L+': needs 3 goals')
   if(!x.case?.t||!x.case?.x||x.case.x.length<200)errors.push(id+'.'+L+': case study missing or thin')
   if(!x.sim?.q||x.sim.o?.length!==3||x.sim.o.filter(o=>o.ok).length!==1||x.sim.o.some(o=>!o.t||!o.r))errors.push(id+'.'+L+': simulation needs 3 options with exactly one good outcome')
   if(!Array.isArray(x.myths)||x.myths.length<2)errors.push(id+'.'+L+': needs 2+ myths')
   if(!Array.isArray(x.quiz)||x.quiz.length!==3||x.quiz.some(q=>!q.q||q.a?.length!==3||new Set(q.a).size!==3||!q.w))errors.push(id+'.'+L+': quiz needs 3 questions × 3 distinct answers + explanation')
   if(!Array.isArray(x.cards)||x.cards.length<2||x.cards.some(c=>!c.f||!c.b))errors.push(id+'.'+L+': needs 2+ cards')
   if(/<|>/.test(JSON.stringify(x)))errors.push(id+'.'+L+': angle brackets (HTML) not allowed')
   if(['D','E'].includes(l.l)&&x.lim.length<120)errors.push(id+'.'+L+': contested technique needs a substantive limits note')}
  if(l.hu&&l.en&&(l.hu.cards.length!==l.en.cards.length||(l.hu.steps||[]).length!==(l.en.steps||[]).length||!!l.hu.sales!==!!l.en.sales||l.hu.myths.length!==l.en.myths.length))errors.push(id+': hu/en structure mismatch')}}

/* Forgatókönyvek (scenarios.js): gráf-épség, kétnyelvűség, elérhetőség, körmentesség */
{const sc={};vm.runInNewContext(fs.readFileSync(__dirname+'/../scenarios.js','utf8')+';this.SCN=SCN',sc)
 const lessonKeys=new Set();for(const m of ctx.modules)for(const l of m.lessons||[])lessonKeys.add(l.k)
 const pair=(v,w)=>{if(!Array.isArray(v)||v.length!==2||v.some(x=>typeof x!=='string'||x.trim().length<3))errors.push(w+': needs [hu,en] strings');else if(/[<>]/.test(v.join('')))errors.push(w+': angle brackets not allowed')}
 const seen=new Set()
 for(const d of sc.SCN){const id='scenario '+d.k
  if(!/^sc-[a-z0-9-]{1,40}$/.test(d.k||''))errors.push(id+': invalid key');if(seen.has(d.k))errors.push(id+': duplicate key');seen.add(d.k)
  pair(d.n,id+'.n');pair(d.sum,id+'.sum')
  if(!Array.isArray(d.lessons)||!d.lessons.length||d.lessons.some(k=>!lessonKeys.has(k)))errors.push(id+': lessons must be existing lesson keys')
  const vars=d.vars||{};if(!Object.keys(vars).length)errors.push(id+': no variables')
  for(const [n,x] of Object.entries(vars)){pair(x.n,id+'.vars.'+n);if(!Number.isInteger(x.max)||x.max<1||!Number.isInteger(x.v)||x.v<0||x.v>x.max||!['up','down'].includes(x.good))errors.push(id+'.vars.'+n+': bad v/max/good')}
  const N=d.nodes||{};if(!N[d.start])errors.push(id+': start node missing')
  const targets=(to)=>typeof to==='string'?[to]:Array.isArray(to)?to.map(e=>typeof e==='string'?e:Array.isArray(e)&&e.length===4&&typeof e[0]==='string'&&vars[e[0]]&&['>=','<='].includes(e[1])&&Number.isInteger(e[2])?e[3]:null):[null]
  const edges={},ends=[]
  for(const [nid,nd] of Object.entries(N)){const w=id+'.'+nid;pair(nd.t,w+'.t')
   if(nd.end){if(!['good','mid','bad'].includes(nd.end))errors.push(w+': bad end kind');pair(nd.learn,w+'.learn');if(nd.o)errors.push(w+': end node must not have options');ends.push(nid);continue}
   if(!Array.isArray(nd.o)||nd.o.length<2||nd.o.length>4)errors.push(w+': needs 2-4 options');if(nd.hint)pair(nd.hint,w+'.hint');if(nd.press)pair(nd.press,w+'.press')
   if(!(nd.o||[]).some(o=>o.best))errors.push(w+': needs at least one best option')
   edges[nid]=[];for(const [i,o] of (nd.o||[]).entries()){const ww=w+'.o'+i;pair(o.t,ww+'.t');pair(o.note,ww+'.note')
    for(const n of Object.keys(o.fx||{}))if(!vars[n]||!Number.isInteger(o.fx[n]))errors.push(ww+': bad fx '+n)
    const tg=targets(o.to);if(tg.some(x=>x===null||!N[x]))errors.push(ww+': bad target');else edges[nid].push(...tg)
    if(Array.isArray(o.to)&&typeof o.to[o.to.length-1]!=='string')errors.push(ww+': conditional target needs a default')}}
  /* elérhetőség a startról, körmentesség, minden úton van vég */
  const reach=new Set(),stack=[d.start];while(stack.length){const x=stack.pop();if(reach.has(x)||!N[x])continue;reach.add(x);(edges[x]||[]).forEach(y=>stack.push(y))}
  for(const nid of Object.keys(N))if(!reach.has(nid))errors.push(id+'.'+nid+': unreachable')
  const col={};const cyc=x=>{if(col[x]===1)return true;if(col[x]===2)return false;col[x]=1;for(const y of edges[x]||[])if(cyc(y))return true;col[x]=2;return false}
  if(N[d.start]&&cyc(d.start))errors.push(id+': cycle in graph')
  for(const k of ['good','bad'])if(!ends.some(e=>N[e].end===k&&reach.has(e)))errors.push(id+': no reachable '+k+' end')
  /* a legjobb lépések útja jó véghez vezessen */
  let x=d.start,guard=0,v0={};for(const n in vars)v0[n]=vars[n].v
  const resolve=(to,v)=>{if(typeof to==='string')return to;for(const e of to){if(typeof e==='string')return e;if(e[1]==='>='?v[e[0]]>=e[2]:v[e[0]]<=e[2])return e[3]}}
  while(N[x]&&!N[x].end&&guard++<30){const o=N[x].o.find(o=>o.best);for(const n in o.fx||{})v0[n]=Math.max(0,Math.min(vars[n].max,v0[n]+o.fx[n]));x=resolve(o.to,v0)}
  if(!N[x]||N[x].end!=='good')errors.push(id+': following the best options must reach a good end (reached '+x+')')}
 console.log(sc.SCN.length+' scenarios')}
console.log(ctx.modules.length+' modules · '+lessonCount+' lessons')
// A kvízkérdésben megnevezett bizonyítékszint egyezzen a lecke szintjével (pl. „Miért B szintű a lecke?” egy C szintű leckénél hiba).
for(const m of ctx.modules)for(const l of m.lessons)for(const [L,re] of [['hu',/\b([A-E])[ -]szint/g],['en',/\blevel ([A-E])\b/g]])for(const q of l[L].quiz||[])for(const r of q.q.matchAll(re))if(r[1]!==l.l)errors.push(l.k+'.'+L+': quiz names level '+r[1]+' but the lesson is level '+l.l)
errors.forEach(e=>console.log('  ✗ '+e));warn.forEach(w=>console.log('  ! '+w));console.log(errors.length+' errors, '+warn.length+' warnings');if(errors.length)process.exitCode=1
