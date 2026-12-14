const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{let b=await chromium.launch(process.env.MENTIS_BROWSER==='chromium'?{}:{channel:'chrome'});try{
let c=await b.newContext(),p=await c.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.stack));await p.goto('http://127.0.0.1:4330');console.log(await p.title(),errors)
await p.locator('section button').click({timeout:3000});await p.locator('article .cta').click()
await p.evaluate(()=>{for(let en of [false,true]){s=empty();s.en=en;for(let i=0;i<21;i++){start(i);if(!document.querySelector('.recall details'))throw Error('missing depth');for(let n of [1,2]){start(i,n);answer(2);if(s.done[i])throw Error('early award');answer(1)}start(i,3)}if(!valid(s)||Object.keys(s.done).length!==21)throw Error('progress')
for(let i=0;i<36;i++){pick(i,8);go(11);pick(i,9);for(let k=0;k<27;k++){historyLog=[k%3,Math.floor(k/3)%3,Math.floor(k/9)];talk(people()[i])}}
for(let i=0;i<8;i++){mode=i;go(10);openBook(i);respond(1);respond(2);if(!document.querySelector('#outcome p'))throw Error('response');if(!s.en){keepPart(1);if(!valid(s))throw Error('bookmark');resume()}}openBook(-1);if(document.querySelectorAll('#booklist .tile').length!==8)throw Error('booklist');if(valid({...s,bookmark:[9,900]}))throw Error('out of range')
beginExam();if(exam.length!==21)throw Error('exam size');while(pos<exam.length){marks.push(pos!==2);pos++;go(12)}beginExam(true);if(exam.length!==1)throw Error('retry')
if(valid({...s,notes:{99:'x'}}))throw Error('backup')
} s=empty();go(1)})
await p.locator('input').fill('felcsereltem');assert.equal(await p.locator('.tile').count(),1)
await p.evaluate(()=>go(4));await p.locator('textarea').first().fill('<b>árvíz</b>');await p.reload();await p.evaluate(()=>go(4));assert.equal(await p.locator('textarea').first().inputValue(),'<b>árvíz</b>')
await p.evaluate(()=>go(6));let down=p.waitForEvent('download');await p.getByText('JSON ↓').click();let file=await (await down).path();p.on('dialog',d=>d.accept());await p.evaluate(()=>{s=empty();go(6)});await p.locator('input[type=file]').setInputFiles(file);await p.waitForSelector('textarea',{timeout:3000});assert.equal(await p.locator('textarea').first().inputValue(),'<b>árvíz</b>')
for(let width of [360,768,1440]){await p.setViewportSize({width,height:900});for(let i=0;i<15;i++){let w=await p.evaluate(i=>{if(i===14)openBook(7);else go(i);return document.body.scrollWidth},i);assert(w<=width,'overflow '+width+' '+i+' '+w)}}
for(let width of [360,768,1440]){await p.setViewportSize({width,height:900});for(let i of [15,16]){let w=await p.evaluate(i=>{s.kb=undefined;kbOpen='';kbReview=false;simRound=null;go(i);if(i===15)openBias('hot-hand');return document.body.scrollWidth},i);assert(w<=width,'overflow '+width+' '+i+' '+w)}}
console.log('flows, branches, search, backup, journal, responsive widths passed',errors)
await p.setViewportSize({width:1280,height:900})
await p.evaluate(()=>{for(let en of [false,true]){s=empty();s.en=en;kbOpen='';kbReview=false;go(15);if(document.querySelectorAll('#kbgrid .tile').length!==biases.length)throw Error('atlas tiles')
 for(let b of biases){openBias(b.k);if(!document.querySelector('.bias .src a'))throw Error('sources '+b.k);kbAnswer(1);if(s.kb.done[b.k])throw Error('wrong answer awarded '+b.k);kbAnswer(0);if(!s.kb.done[b.k])throw Error('right answer not awarded '+b.k)}
 kbLevel='E';kbOpen='';go(15);if(document.querySelectorAll('#kbgrid .tile').length!==biases.filter(b=>b.l==='E').length)throw Error('level filter');kbLevel=''
 for(let k in s.kb.cards)s.kb.cards[k][0]=Date.now()-1;kbReview=true;kbRevealed=true;go(15);let n=kbDue().length;schedule(kbDue()[0].k,2);if(kbDue().length!==n-1)throw Error('srs')
 for(let lvl of [1,2,3]){newRound(lvl);while(simRound.i<simRound.items.length){let it=simRound.items[simRound.i],b=biasByKey(it.k);simAnswer(lvl===3?b.l:it.k);simRound.i++;go(16)}if(simRound.score!==(lvl===3?16:8))throw Error('sim score '+lvl);if(!document.querySelector('article h3'))throw Error('sim result')}
 if(!valid(s))throw Error('kb state invalid');if(valid({...s,kb:{...s.kb,done:{'not-a-bias':1}}}))throw Error('unknown key accepted');if(valid({...s,kb:{...s.kb,cards:{anchoring:[1,2,9]}}}))throw Error('bad ease accepted')
 if(biases.length<100)throw Error('atlas size');if(kbXP()!==biases.length*20+32)throw Error('xp '+kbXP())}s=empty();go(0)})
await p.reload();await p.evaluate(()=>{openBias('anchoring');kbAnswer(0)});await p.locator('#kbnote').fill('<i>horgony</i>');await p.reload();await p.evaluate(()=>openBias('anchoring'));assert.equal(await p.locator('#kbnote').inputValue(),'<i>horgony</i>')
await p.evaluate(()=>go(6));let down2=p.waitForEvent('download');await p.getByText('JSON ↓').click();let file2=await (await down2).path();await p.evaluate(()=>{s=empty();go(6)});await p.locator('input[type=file]').setInputFiles(file2);await p.waitForFunction(()=>s.kb&&s.kb.notes.anchoring==='<i>horgony</i>'&&s.kb.done.anchoring,{},{timeout:3000})
console.log('bias atlas: '+(await p.evaluate(()=>biases.length))+' entries × 2 languages, self-check, filters, review scheduling, 3 simulator levels, state validation, notes and JSON round-trip passed')
await p.evaluate(()=>navigator.serviceWorker.ready);await c.setOffline(true);await p.reload();assert.equal(await p.locator('section button').count(),1);assert.deepEqual(errors,[]);console.log('offline passed')
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1})

