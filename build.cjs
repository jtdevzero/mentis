const fs=require('fs'),crypto=require('crypto'),read=f=>fs.readFileSync(f,'utf8')
fs.mkdirSync('dist',{recursive:true})
// A leckék és a torzítás-atlasz teljes szövege a lessons.js-be kerül; az index.html csak egy kivonatot kap
// (kulcsok, címek, kártyaszám), hogy a kezdőlap és a mentett állapot ellenőrzése a teljes szöveg nélkül is működjön.
const {biases,modules}=new Function(read('biases.js')+';\n'+read('modules.js')+';return {biases,modules}')()
const first=x=>x.split('. ')[0].replace(/\.$/,'')
const lite=l=>({t:l.t,intro:first(l.intro),cards:l.cards.map(()=>0)})
const index={modules:modules.map(m=>({k:m.k,hu:{t:m.hu.t},en:{t:m.en.t},lessons:m.lessons.map(l=>({k:l.k,l:l.l,hu:lite(l.hu),en:lite(l.en)}))})),biases:biases.map(b=>({k:b.k,l:b.l,c:b.c}))}
const data='mentisData('+JSON.stringify({modules,biases})+')\n'
const hash=crypto.createHash('sha1').update(data).digest('hex').slice(0,10)
const stub='var dataReady=false;const biases='+JSON.stringify(index.biases)+',modules='+JSON.stringify(index.modules)+';\n'+
 'function mentisData(d){modules.splice(0,modules.length,...d.modules);biases.splice(0,biases.length,...d.biases);dataReady=true;go(page)}\n'+
 'function dataError(){const b=document.querySelector("main");b.insertAdjacentHTML("afterbegin","<p role=alert>"+t("A leckeszövegek nem töltődtek be. ","The lesson texts did not load. ")+"<button onclick=location.reload()>"+t("Újratöltés","Reload")+"</button></p>")}'
const files=['content.js','depth.js','chapters.js','reader.js','app.js','learning.js','labs.js','matching.js','atlas.js','academy.js','design.js','tools.js','scenarios.js','engine.js']
const js=stub+';\n'+files.map(read).join(';\n')+';loadState();go(0);if(location.protocol!=="file:"&&navigator.serviceWorker)navigator.serviceWorker.register("./sw.js").catch(()=>{});'
new Function(js)
const tag='<script src="lessons.js?v='+hash+'" onerror="dataError()" defer></script>'
const html=read('shell.html').replace('/*STYLE*/',()=>read('style.css')+read('design.css')).replace('<!--DATA-->',()=>tag).replace('/*JS*/',()=>js)
for(const dir of ['','dist/']){fs.writeFileSync(dir+'index.html',html);fs.writeFileSync(dir+'lessons.js',data)}
console.log('index.html',html.length,'lessons.js',data.length)
for (const name of ['mark.svg','manifest.webmanifest','sw.js']) fs.copyFileSync(name,'dist/'+name)
