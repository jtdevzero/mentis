// Content audit for the bias atlas: schema, bilingual parity, stable keys, answer sets, evidence levels,
// duplicate text and accidental self-disclosure of the bias name in the recognition scenario.
// Usage: node tools/validate-content.cjs   (exit 1 on any error)
const fs=require('fs'),vm=require('vm')
const ctx={};vm.runInNewContext(fs.readFileSync(__dirname+'/../biases.js','utf8')+';this.biases=biases',ctx)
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
console.log(errors.length+' errors, '+warn.length+' warnings');if(errors.length)process.exitCode=1
