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
console.log(ctx.modules.length+' modules · '+lessonCount+' lessons')
errors.forEach(e=>console.log('  ✗ '+e));warn.forEach(w=>console.log('  ! '+w));console.log(errors.length+' errors, '+warn.length+' warnings');if(errors.length)process.exitCode=1
