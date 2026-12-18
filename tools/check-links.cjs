// Source audit. 1) every URL in biases.js and SCIENTIFIC_SOURCES.md must resolve;
// 2) every DOI in biases.js must match its citation's first author surname and year in Crossref metadata, and must not be retracted, withdrawn or carry an expression of concern.
// Publisher pages that block bots (401/403/429) or are unreachable from the runner (timeouts) are reported as unverified, not failed;
// 404 and other HTTP errors fail.
// Usage: node tools/check-links.cjs   (exit 1 on a failed link or a metadata mismatch)
const fs=require('fs'),vm=require('vm')
const ctx={};vm.runInNewContext(fs.readFileSync(__dirname+'/../biases.js','utf8')+';'+fs.readFileSync(__dirname+'/../modules.js','utf8')+';this.biases=biases;this.modules=modules',ctx)
const seen=new Set(),cites=[...ctx.biases.flatMap(b=>b.s),...ctx.modules.flatMap(m=>m.lessons.flatMap(l=>l.s))].filter(c=>!seen.has(c[1])&&seen.add(c[1])),urls=new Set(cites.map(x=>x[1]))
for(const m of fs.readFileSync(__dirname+'/../SCIENTIFIC_SOURCES.md','utf8').matchAll(/https?:\/\/[^\s)]+/g))urls.add(m[0])
const fold=v=>v.normalize('NFD').replace(/[\u0300-\u036f\u2019']/g,'').toLowerCase()
async function check(u){for(const method of ['HEAD','GET']){try{const r=await fetch(u,{method,redirect:'manual',headers:{'user-agent':'Mozilla/5.0 MENTIS link check'},signal:AbortSignal.timeout(20000)});if(r.status<400)return ['ok',r.status];if(method==='GET')return [[401,403,429].includes(r.status)?'blocked':'fail',r.status]}catch(e){const code=e.cause?.code||e.name;if(method==='GET')return [/TIMEOUT|ECONNRESET|EAI_AGAIN|TimeoutError/.test(code)?'blocked':'fail',code]}}}
const sleep=ms=>new Promise(r=>setTimeout(r,ms))
async function crossref(doi){for(let n=0;n<4;n++){const r=await fetch('https://api.crossref.org/works/'+encodeURIComponent(doi),{headers:{'user-agent':'MENTIS source audit (mailto:noreply@example.com)'},signal:AbortSignal.timeout(20000)});if(r.status!==429&&r.status<500)return r;await sleep(1500*(n+1))}return {ok:false,status:429}}
async function meta([cite,u]){const doi=decodeURIComponent(u.replace('https://doi.org/',''));try{const r=await crossref(doi);if(r.status===404)return 'not in Crossref (other registrar?)';if(!r.ok)return null;const m=(await r.json()).message
 const year=String((m.issued||m.published||{})['date-parts']?.[0]?.[0]||''),fam=(m.author||m.editor||[]).map(a=>fold(a.family||a.name||'')),want=fold(cite.split(/[ ,(&]/)[0]),cy=(cite.match(/\((\d{4})\)/)||[])[1]
 let p=[];if(!fam.some(f=>f.includes(want)||want.includes(f)))p.push('author '+want+' ∉ '+fam.slice(0,3).join('/'));if(cy&&year&&Math.abs(+cy-+year)>1)p.push('year '+cy+'≠'+year);/* visszavonás: a cím vagy az updated-by/update-to bejegyzés alapján (a helyesbítés nem hiba) */const ti=(m.title||[''])[0],bad=[...(m['updated-by']||[]),...(m['update-to']||[])].filter(u=>['retraction','withdrawal','removal','expression_of_concern'].includes(u.type));if(/^(RETRACTED|RETRACTION|WITHDRAWN)\b/i.test(ti)||bad.length)p.push('RETRACTED/WITHDRAWN/concern per Crossref'+(bad.length?' ('+bad.map(u=>u.type).join(',')+')':''));return p.length?p.join('; ')+' · "'+(m.title||[''])[0].slice(0,70)+'"':''}catch{return null}}
;(async()=>{let bad=[],blocked=[],list=[...urls]
 for(let i=0;i<list.length;i+=8){const part=list.slice(i,i+8),res=await Promise.all(part.map(check));part.forEach((u,j)=>{if(res[j][0]==='fail')bad.push(u+' → '+res[j][1]);if(res[j][0]==='blocked')blocked.push(u+' → '+res[j][1])})}
 const dois=cites.filter(c=>c[1].startsWith('https://doi.org/')),mism=[],unl=[];let unchecked=0
 for(let i=0;i<dois.length;i+=2){const part=dois.slice(i,i+2),res=await Promise.all(part.map(meta));await sleep(250);part.forEach((c,j)=>{if(res[j]===null){unchecked++;unl.push(c[1])}else if(res[j])mism.push(c[0]+' → '+res[j])})}
 console.log(list.length+' links: '+bad.length+' failed, '+blocked.length+' unverified (bot block or timeout)');bad.forEach(x=>console.log('  ✗ '+x));blocked.forEach(x=>console.log('  ? '+x))
 console.log(dois.length+' DOIs vs Crossref: '+mism.length+' mismatched, '+unchecked+' not checkable');unl.forEach(x=>console.log('  ? '+x));mism.forEach(x=>console.log('  ≠ '+x))
 if(bad.length||mism.length)process.exitCode=1})()
